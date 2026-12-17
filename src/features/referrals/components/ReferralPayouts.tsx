"use client";
import { ReferralDateFilters } from "./referral.date.filters";
import { referralInDateRange } from "../referrals.date.utils";

import { useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ReferrersDetails } from "../types/referrers.types";
import type { ReferralTab } from "../types/referrals.overview.types";
import type { ReferralPayout } from "../types/payouts.types";
import {
  payoutsFilterSchema,
  PAYOUT_FILTER_DEFAULTS,
  type PayoutsFilters,
} from "../schemas/payouts.filter.schema";
import type { ReferrersFilters } from "../schemas/referrers.filter.schema";
import { downloadReferralCsv } from "../referrals.export";
import { formatPayoutDate } from "../payouts.format";
import { ReferralTabs } from "./ReferralTabs";
import { ReferrersPagination, ReferrersSelect } from "./ReferrersControls";
import { PayoutStatusBadge } from "./PayoutStatusBadge";
import { PayoutOverviewChart } from "./PayoutOverviewChart";
import { PayoutDetails } from "./PayoutDetails";
import { usePayouts } from "../hooks/referrals.hook";
import { useDebouncedValue } from "../../../lib/useDebounce";

export interface ReferralPayoutsProps {
  history: ReferrersDetails[];
  onTabChange: (tab: ReferralTab) => void;
}

export type WeeklySummary = {
  weekStart: string;
  weekEnd: string;
  pending: number;
  paid: number;
  earned?: number;
  date?: string;
  pendingCount: number;
  paidCount: number;
};

export function ReferralPayouts({
  history,
  onTabChange,
}: ReferralPayoutsProps) {
  const { register, control, setValue } = useForm<PayoutsFilters>({
    resolver: zodResolver(payoutsFilterSchema),
    defaultValues: PAYOUT_FILTER_DEFAULTS,
  });
  const filters = useWatch({ control }) as PayoutsFilters;
  const referrerfilters = useWatch({ control }) as ReferrersFilters;
  const payoutDebouncedSearch = useDebouncedValue(filters.search ?? "", 400);
  const [page, setPage] = useState(1);
  const {
    data: PayoutData,
    isPending,
    isError,
  } = usePayouts({
    ...filters,
    search: payoutDebouncedSearch,
    page,
    pageSize: 20,
  });
  const rows = PayoutData?.data ?? [];
  const summaryData = PayoutData?.summary;
  const totalPages = PayoutData?.totalPages ?? 1;
  const total = PayoutData?.total ?? 0;
  const pageSize = PayoutData?.pageSize ?? 20;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const inRange = (date: string) =>
    referralInDateRange(date, filters.dateFrom, filters.dateTo);
  const selected = rows.find((row) => row.referrer.profileId === selectedId);
  const selectedReferrer = history.find(
    (person) => person.profileId === selected?.referrer.profileId,
  );

  function getDateRange(startDate?: string, endDate?: string) {
    const today = new Date();

    const end = endDate ? new Date(endDate) : new Date(today);

    const start = startDate ? new Date(startDate) : new Date(end);

    if (!startDate) {
      start.setDate(start.getDate() - 29);
    }

    return { start, end };
  }

  function groupPayoutsByWeek(
    data: ReferralPayout[],
    startDate: string,
    endDate: string,
  ): WeeklySummary[] {
    const { start, end } = getDateRange(startDate, endDate);

    const weeks: WeeklySummary[] = [];

    let currentEnd = new Date(end);

    while (currentEnd >= start) {
      const currentStart = new Date(currentEnd);
      currentStart.setDate(currentStart.getDate() - 6);

      if (currentStart < start) {
        currentStart.setTime(start.getTime());
      }

      const weeklyData = data.filter((item) => {
        const date = new Date(item.createdAt);

        return (
          date >= currentStart &&
          date < new Date(currentEnd.getTime() + 24 * 60 * 60 * 1000)
        );
      });

      const pending = weeklyData.filter(
        (item) => item.payoutStatus === "PENDING",
      );

      const paid = weeklyData.filter(
        (item) => item.payoutStatus === "COMPLETED",
      );

      weeks.unshift({
        weekStart: currentStart.toISOString().slice(0, 10),
        weekEnd: currentEnd.toISOString().slice(0, 10),

        pending: pending.reduce((sum, item) => sum + Number(item.amount), 0),

        paid: paid.reduce((sum, item) => sum + Number(item.amount), 0),

        pendingCount: pending.length,
        paidCount: paid.length,
      });

      currentEnd = new Date(currentStart);
      currentEnd.setDate(currentEnd.getDate() - 1);
    }

    return weeks;
  }

  const chart = groupPayoutsByWeek(rows, filters.dateFrom, filters.dateTo);

  const filtersToRender = [
    {
      name: "payoutStatus" as const,
      label: "Payout status",
      options: payoutsFilterSchema.shape.payoutStatus.options.map((value) => ({
        value,
        label: value === "ALL" ? "All Statuses" : value,
      })),
    },
    {
      name: "referrerStatus" as const,
      label: "Referrer status",
      options: [
        { value: "ALL", label: "All Referrers" },
        { value: "ACTIVE", label: "Active" },
        { value: "INACTIVE", label: "Inactive" },
        { value: "SUSPENDED", label: "Suspended" },
      ],
    },
    {
      name: "sort" as const,
      label: "Payout sort order",
      options: [
        { value: "newest", label: "Newest First" },
        { value: "oldest", label: "Oldest First" },
      ],
    },
  ];
  const exportRows = () => {
    if (rows.length === 0) {
      toast.error("No payouts to export.");
      return;
    }
    downloadReferralCsv(
      [
        [
          "Payout ID",
          "Referrer",
          "Rewards Included",
          "Amount",
          "Currency",
          "Status",
          "Payout Date",
          "Reference",
        ],
        ...rows.map((row) => [
          row.referralId,
          history.find((person) => person.profileId === row.referrer.profileId)
            ?.displayName ?? "",
          history.find((person) => person.profileId === row.referrer.profileId)
            ?.totalReferred ?? 0,
          row.amount,
          row.currency,
          row.payoutStatus,
          row.paidAt ?? "",
          row.transferReference ?? "",
        ]),
      ],
      "hoste-referral-payouts.csv",
    );
    toast.success("Payouts exported.");
  };
  const metrics = [
    {
      label: "TOTAL REFERRAL EARNINGS",
      value: `₦${summaryData?.totalReferralEarnings?.toLocaleString()}`,
      detail: "Total qualifying rewards generated",
      tone: "text-foreground",
    },
    {
      label: "PAID OUT",
      value: `₦${summaryData?.paidOut?.toLocaleString() ?? "0"}`,
      detail: "Successfully paid rewards",
      tone: "text-success",
    },
    {
      label: "PENDING PAYOUTS",
      value: `₦${summaryData?.pendingPayouts?.toLocaleString() ?? "0"}`,
      detail: "Rewards awaiting payout",
      tone: "text-muted-foreground",
    },
    {
      label: "PAYOUT SUCCESS RATE",
      value: summaryData?.payoutSuccessRate,
      detail: "Successful payout transactions",
      tone: "text-success",
    },
  ];
  const renderFilter = (name: "payoutStatus" | "referrerStatus" | "sort") => {
    const config = filtersToRender.find((filter) => filter.name === name)!;
    return (
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <ReferrersSelect
            label={config.label}
            value={field.value}
            options={config.options}
            onChange={(value) => {
              field.onChange(value);
              setPage(1);
            }}
          />
        )}
      />
    );
  };
  return (
    <div className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6 tracking-normal">
      {selected ? (
        <PayoutDetails
          payout={selected}
          referrer={selectedReferrer}
          onBack={() => {
            setSelectedId(null);
          }}
        />
      ) : (
        <>
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Referral Payouts</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Monitor referral reward payouts and payment status across the
                platform.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ReferralDateFilters
                label="Payout date range"
                dateFrom={filters.dateFrom}
                dateTo={filters.dateTo}
                onChange={(name, value) => {
                  setValue(name, value);
                  setPage(1);
                }}
              />
              <Button
                variant="outline"
                className="text-xs"
                onClick={exportRows}
              >
                <Download className="size-4" />
                Export
              </Button>
              <Link
                href="/settings"
                className="inline-flex h-9 items-center rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-primary/80"
              >
                Payout Settings
              </Link>
            </div>
          </header>
          <ReferralTabs activeTab="Payouts" onTabChange={onTabChange} />
          <div className="grid grid-cols-4 gap-4">
            {metrics.map((metric) => (
              <article
                key={metric.label}
                className="rounded-lg border border-border bg-card p-4"
              >
                <h2
                  className={`text-[10px] font-semibold ${metric.tone === "text-foreground" ? "text-muted-foreground" : metric.tone}`}
                >
                  {metric.label}
                </h2>
                <p className={`mt-1 text-2xl font-bold ${metric.tone}`}>
                  {metric.value}
                </p>
                <p
                  className={`mt-1 text-[11px] ${metric.tone === "text-success" ? "text-success" : "text-muted-foreground"}`}
                >
                  {metric.detail}
                </p>
              </article>
            ))}
          </div>
          <PayoutOverviewChart
            data={chart.filter((point) => inRange(point.weekEnd))}
          />
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-bold">Payout Records</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Track referral rewards from payable status through successful
              payout.
            </p>
            <div className="my-4 flex flex-wrap items-center gap-3">
              <div className="relative min-w-60 flex-1">
                <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  {...register("search", {
                    onChange: () => setPage(1),
                  })}
                  aria-label="Search payouts"
                  placeholder="Search referrer, payout ID or transaction ref..."
                  className="h-9 bg-muted/20 pl-9 text-[11px]"
                />
              </div>
              {renderFilter("payoutStatus")}
              <ReferralDateFilters
                label="Payout table date range"
                dateFrom={filters.dateFrom}
                dateTo={filters.dateTo}
                onChange={(name, value) => {
                  setValue(name, value);
                  setPage(1);
                }}
              />
              {renderFilter("referrerStatus")}
              <div className="ml-auto">{renderFilter("sort")}</div>
            </div>
            <div className="min-h-92.5">
              <Table className="text-xs">
                <TableHeader>
                  <TableRow>
                    {[
                      "Referrer",
                      "Rewards Included",
                      "Payout Amount",
                      "Status",
                      "Payout Date",
                      "Reference",
                      "Action",
                    ].map((label) => (
                      <TableHead
                        key={label}
                        className="h-9 text-[10px] font-semibold uppercase text-muted-foreground"
                      >
                        {label}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.referralId} className="h-12">
                      <TableCell className="font-semibold">
                        {row.referrer.displayName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {history.find(
                          (h) => h.profileId === row.referrer.profileId,
                        )?.totalReferred ?? 0}{" "}
                        rewards
                      </TableCell>
                      <TableCell className="font-semibold">
                        ₦{row.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <PayoutStatusBadge status={row.payoutStatus} />
                      </TableCell>
                      <TableCell className="text-[11px] text-muted-foreground">
                        {formatPayoutDate(row.paidAt)}
                      </TableCell>
                      <TableCell className="text-[11px] text-muted-foreground">
                        {row.transferReference ?? "—"}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="link"
                          size="xs"
                          aria-label={`View payout ${row.referralId}`}
                          onClick={() => setSelectedId(row.referrer.profileId)}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {!isPending && rows.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="py-14 text-center text-muted-foreground"
                      >
                        No payouts match your filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
            <ReferrersPagination
              page={page}
              count={totalPages}
              size={pageSize}
              noun="payout records"
              onChange={setPage}
            />
          </section>
        </>
      )}
    </div>
  );
}
