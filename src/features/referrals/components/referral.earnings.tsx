"use client";
import { ReferralDateFilters } from "./referral.date.filters";

import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Download, RefreshCw, Search } from "lucide-react";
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
import { earningInRange } from "../earnings.utils";
import { type EarningsFilters } from "../schemas/earnings.schema";
import type {
  ReferralEarningsResponse,
  ReferralEarning,
} from "../types/earnings.types";
import type { ReferrersDetails } from "../types/referrers.types";
import type { ReferralTab } from "../types/referrals.overview.types";
import { formatPayoutDate } from "../payouts.format";
import { downloadReferralCsv } from "../referrals.export";
import { ReferrersPagination, ReferrersSelect } from "./ReferrersControls";
import { ReferralTabs } from "./ReferralTabs";
import { PayoutStatusBadge } from "./PayoutStatusBadge";
import { EarningsChart } from "./earnings.chart";
// import { ReferralConfiguration } from "./referral.configuration";
import { WeeklySummary } from "./ReferralPayouts";

export function ReferralEarnings({
  initialData,
  referrers,
  refetch,
  isLoading,
  isFetching,
  isError,
  error,
  onTabChange,
}: {
  initialData: ReferralEarningsResponse;
  referrers: ReferrersDetails[];
  refetch: () => void;
  isFetching: boolean;
  isError: boolean;
  error: Error | null;
  isLoading: boolean;
  onTabChange: (tab: ReferralTab) => void;
}) {
  // const filters = useWatch({ control }) as EarningsFilters;
  const { register, control, setValue, watch } =
    useFormContext<EarningsFilters>();
  const dateFrom = watch("dateFrom");
  const dateTo = watch("dateTo");
  const [search, setSearch] = useState("");
  const rows = initialData.data ?? [];
  const summary = initialData.summary;
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);

  const filteredRows = rows.filter((row) => {
    const query = search.trim().toLowerCase();

    return (
      row.referrer.displayName.toLowerCase().includes(query) ||
      row.referred.displayName.toLowerCase().includes(query)
    );
  });

  const currentPage = Math.min(
    page,
    Math.max(1, Math.ceil(filteredRows.length / 10)),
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
    data: ReferralEarning[],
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
        (item) => item.earningStatus === "PENDING",
      );

      const paid = weeklyData.filter((item) => item.earningStatus === "PAID");

      const pendingTotal = pending.reduce(
        (sum, item) => sum + Number(item.amount),
        0,
      );
      const paidTotal = paid.reduce(
        (sum, item) => sum + Number(item.amount),
        0,
      );

      weeks.unshift({
        weekStart: currentStart.toISOString().slice(0, 10),
        weekEnd: currentEnd.toISOString().slice(0, 10),

        pending: pendingTotal,

        paid: paidTotal,

        earned: pendingTotal + paidTotal,

        pendingCount: pending.length,
        paidCount: paid.length,
      });

      currentEnd = new Date(currentStart);
      currentEnd.setDate(currentEnd.getDate() - 1);
    }

    return weeks;
  }

  const chart = groupPayoutsByWeek(rows, dateFrom ?? "", dateTo ?? "");
  const exportRows = () => {
    if (!rows.length) {
      toast.error("No earnings to export.");
      return;
    }
    downloadReferralCsv(
      [
        [
          "Earning ID",
          "Referrer",
          "Referred Person",
          "Qualification Date",
          "Amount",
          "Status",
          "Payout Date",
        ],
        ...rows.map((row) => [
          row.referralId,
          referrers.find(
            (person) => person.profileId === row.referrer.profileId,
          )?.displayName ?? "",
          row.referred.displayName,
          row.createdAt,
          row.amount,
          row.earningStatus,
          row.paidAt ?? "",
        ]),
      ],
      "hoste-referral-earnings.csv",
    );
    toast.success("Earnings exported.");
  };
  const changeDates = (name: "dateFrom" | "dateTo", value: string) => {
    setValue(name, value);
    setPage(1);
  };
  const renderFilter = (
    name: "dateFrom" | "dateTo" | "sort",
    label: string,
    options: { value: string; label: string }[],
  ) => (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <ReferrersSelect
          label={label}
          value={field.value}
          options={options}
          onChange={(value) => {
            field.onChange(value);
            setPage(1);
          }}
        />
      )}
    />
  );
  // if (selected)
  //   return (
  //     <div className="mx-auto min-w-[1024px] max-w-[1600px] px-6 py-6">
  //       <ReferralConfiguration
  //         onBack={() => setSelected(null)}
  //         // onSave={async (settings) => {
  //         //   const configuration = await adapter.saveConfiguration(settings);
  //         //   client.setQueryData<EarningsData>(queryKey, (previous) =>
  //         //     previous ? { ...previous, configuration } : previous,
  //         //   );
  //         //   toast.success(
  //         //     "Referral configuration saved in preview. No payouts or notifications were sent.",
  //         //   );
  //         // }}
  //       />
  //     </div>
  //   );
  const metrics = [
    {
      label: "Total Earnings",
      value: `₦${summary.paid.toLocaleString()}`,
      detail: "Generated from qualifying referrals",
      tone: "border-primary",
      text: "text-foreground",
    },
    {
      label: "Paid",
      value: `₦${summary.paid.toLocaleString()}`,
      detail: "Successfully paid rewards",
      tone: "border-success",
      text: "text-success",
    },
    {
      label: "Pending",
      value: `₦${summary.pending.toLocaleString()}`,
      detail: "Awaiting payout",
      tone: "border-foreground",
      text: "text-foreground",
    },
    {
      label: "Successful Rewards",
      value: summary.successfulRewards.toLocaleString(),
      detail: "Qualifying referral rewards",
      tone: "border-success",
      text: "text-success",
    },
  ];
  return (
    <div className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6 tracking-normal">
      <header className="flex items-center justify-between gap-5">
        <div>
          <h1 className="text-2xl font-bold">Referral Earnings</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Track referral rewards generated, pending and paid across the
            platform.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ReferralDateFilters
            label="Earnings date range"
            dateFrom={dateFrom}
            dateTo={dateTo}
            onChange={changeDates}
          />
          <Button variant="outline" className="text-xs" onClick={exportRows}>
            <Download className="size-4" />
            Export
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Refresh earnings"
            title="Refresh earnings"
            disabled={isLoading}
            onClick={() => refetch()}
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </Button>
        </div>
      </header>
      <ReferralTabs activeTab="Referral Earnings" onTabChange={onTabChange} />
      {isError && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-md border border-destructive/30 bg-destructive/5 p-3 text-xs"
        >
          <p className="text-destructive">
            Unable to refresh earnings. {error?.message}
          </p>
          <Button
            variant="outline"
            size="sm"
            disabled={isFetching}
            onClick={() => refetch()}
          >
            Try Again
          </Button>
        </div>
      )}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
          >
            <span className={`h-10 border-l-[3px] ${metric.tone}`} />
            <div>
              <h2 className="text-[11px] text-muted-foreground">
                {metric.label}
              </h2>
              <p className={`text-2xl font-bold ${metric.text}`}>
                {metric.value}
              </p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                {metric.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
      <EarningsChart
        data={chart.filter((point) =>
          earningInRange(point.weekStart, dateFrom, dateTo),
        )}
      />
      <section className="border-y border-border bg-card py-5">
        <div className="flex justify-between px-5">
          <div>
            <h2 className="text-sm font-bold">Earning Records</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Referral rewards generated from qualifying referral activity.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={exportRows}
          >
            <Download className="size-3.5" />
            Export
          </Button>
        </div>
        <div className="my-4 flex flex-wrap items-center gap-3 px-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search earning records"
              placeholder="Search referrer or referred person..."
              className="h-9 pl-9 text-[11px]"
            />
          </div>
          <ReferralDateFilters
            label="Earning records date range"
            dateFrom={dateFrom}
            dateTo={dateTo}
            onChange={changeDates}
          />
          {renderFilter("sort", "Earning sort order", [
            { value: "newest", label: "Newest First" },
            { value: "oldest", label: "Oldest First" },
          ])}
        </div>
        <div className="min-h-[360px]">
          <Table className="text-xs">
            <TableHeader className="bg-muted/30">
              <TableRow>
                {[
                  "Referrer",
                  "Referred Person",
                  "Qualification Date",
                  "Earning Amount",
                  "Status",
                  "Payout Date",
                  "Action",
                ].map((label) => (
                  <TableHead
                    key={label}
                    className="h-10 px-5 text-[9px] font-semibold uppercase text-muted-foreground"
                  >
                    {label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRows
                .slice((currentPage - 1) * 10, currentPage * 10)
                .map((row) => (
                  <TableRow key={row.referralId} className="h-14">
                    <TableCell className="px-5 font-semibold">
                      {referrers.find(
                        (person) => person.profileId === row.referrer.profileId,
                      )?.displayName ?? "Unknown referrer"}
                    </TableCell>
                    <TableCell className="px-5 font-semibold">
                      {row.referred.displayName}
                    </TableCell>
                    <TableCell className="px-5 text-[11px] text-muted-foreground">
                      {formatPayoutDate(row.createdAt)}
                    </TableCell>
                    <TableCell className="px-5 font-semibold">
                      ₦{row.amount.toLocaleString()}
                    </TableCell>
                    <TableCell className="px-5">
                      <PayoutStatusBadge status={row.earningStatus} />
                    </TableCell>
                    <TableCell className="px-5 text-[11px] text-muted-foreground">
                      {formatPayoutDate(row.paidAt)}
                    </TableCell>
                    <TableCell className="px-5">
                      <Button
                        variant="link"
                        size="xs"
                        aria-label={`View earning ${row.referralId}`}
                        // onClick={() => setSelected(row.referralId)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              {!filteredRows.length && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-16 text-center text-muted-foreground"
                  >
                    {rows.length
                      ? "No earnings match your filters."
                      : "No referral earnings yet."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="px-5">
          <ReferrersPagination
            page={currentPage}
            size={10}
            count={rows.length}
            noun="earning records"
            onChange={setPage}
          />
        </div>
      </section>
    </div>
  );
}
