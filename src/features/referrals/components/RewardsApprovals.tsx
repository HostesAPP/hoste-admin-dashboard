"use client";
import { ReferralDateFilters } from "./referral.date.filters";
import { useState } from "react";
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
import type { RewardReferrer } from "../types/rewards.types";
import type { ReferralTab } from "../types/referrals.overview.types";
import {
  referralFilterSchema,
  REFERRAL_FILTER_DEFAULTS,
  type ReferralFilters,
} from "../schemas/referral.filter.schema";
import { ReferrersPagination, ReferrersSelect } from "./ReferrersControls";
import { ReferralTabs } from "./ReferralTabs";
import { RewardStatusBadge } from "./RewardStatusBadge";
import { RewardReviewDrawer } from "./RewardReviewDrawer";
import { downloadReferralCsv } from "../referrals.export";
import { ReferralsResponse } from "../types/referrals.types";

const FILTERS = [
  {
    name: "payoutStatus" as const,
    label: "Reward status",
    options: referralFilterSchema.shape.payoutStatus.options.map((value) => ({
      value,
      label: value === "ALL" ? "Reward Status: ALL" : value,
    })),
  },
  {
    name: "referralStatus" as const,
    label: "Reward referrer type",
    options: referralFilterSchema.shape.referralStatus.options.map((value) => ({
      value,
      label: value === "ALL" ? "Referrer Status: ALL" : value,
    })),
  },
];

export function RewardsApprovals({
  referralsSnapshot,
  onTabChange,
  // onReview,
}: {
  referralsSnapshot: ReferralsResponse;
  onTabChange: (tab: ReferralTab) => void;
}) {
  const { register, control, setValue, reset } = useForm<ReferralFilters>({
    resolver: zodResolver(referralFilterSchema),
    defaultValues: REFERRAL_FILTER_DEFAULTS,
  });
  const filters = useWatch({ control }) as ReferralFilters;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // const [pagination, setPagination] = useState({ page: 1, size: 25, key: "" });
  const [page, setPage] = useState(1);
  const resetPage = () => setPage(1);
  const changeDates = (name: "dateFrom" | "dateTo", value: string) => {
    setValue(name, value);
    resetPage();
  };
  const referrals = referralsSnapshot?.data ?? [];
  const key = JSON.stringify(filters);
  const totalPages = referralsSnapshot?.totalPages ?? 1;
  const summary = referralsSnapshot.summary;
  const selected = referrals.find((referral) => referral.id === selectedId);
  const exportRows = () => {
    if (!referrals.length) {
      toast.error("No rewards to export.");
      return;
    }
    downloadReferralCsv(
      [
        [
          "Reward ID",
          "Referrer",
          "Type",
          "Referred User",
          "Referral ID",
          "Qualification",
          "Reward",
          "Status",
          "Date",
        ],
        ...referrals.map((referral) => {
          const referrer = referral.referrer;
          return [
            referral.id,
            referrer?.displayName ?? "",
            referrer?.profileType ?? "",
            referral.referred.displayName ?? "",
            referral.id,
            referral.status,
            referral.reward.amount,
            referral.status,
            referral.createdAt ?? "",
          ];
        }),
      ],
      "hoste-referral-rewards.csv",
    );
    toast.success("Rewards exported.");
  };
  const rangeSelect = (
    <ReferralDateFilters
      label="Rewards date range"
      dateFrom={filters.dateFrom}
      dateTo={filters.dateTo}
      onChange={changeDates}
    />
  );
  const metrics = [
    {
      label: "PENDING REVIEW",
      value: summary.pending,
      detail: `₦${(summary.pending * 1000).toLocaleString()} awaiting approval`,
      tone: "border-l-primary",
      text: "text-primary",
    },
    {
      label: "APPROVED",
      value: summary.qualified,
      detail: `₦${(summary.qualified * 1000).toLocaleString()} approved`,
      tone: "border-l-success",
      text: "text-success",
    },
    {
      label: "REJECTED",
      value: summary.pending,
      detail: `₦${(summary.pending * 1000).toLocaleString()} rejected`,
      tone: "border-l-destructive",
      text: "text-destructive",
    },
    {
      label: "TOTAL REWARDS",
      value: summary.totalRewards,
      detail: `₦${summary.totalRewards.toLocaleString()} generated`,
      tone: "border-l-border",
      text: "text-muted-foreground",
    },
  ];
  return (
    <div className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6 tracking-normal">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Rewards & Approvals</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Review successful referrals and approve rewards before payout.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="text-xs" onClick={exportRows}>
            <Download className="size-4" />
            Export
          </Button>
          {rangeSelect}
        </div>
      </header>
      <ReferralTabs activeTab="Rewards & Approvals" onTabChange={onTabChange} />
      <div className="grid grid-cols-4 gap-5 pt-3">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className={`rounded-lg border border-border border-l-[3px] bg-card p-4 ${metric.tone}`}
          >
            <h2 className="text-[10px] font-semibold text-muted-foreground">
              {metric.label}
            </h2>
            <p className="mt-1 text-2xl font-bold">
              {metric.value.toLocaleString()}
            </p>
            <p className={`mt-2 text-[11px] font-semibold ${metric.text}`}>
              {metric.detail}
            </p>
          </article>
        ))}
      </div>
      <p className="rounded-md border border-primary/40 bg-primary/5 px-4 py-3 text-xs">
        Referral reward:{" "}
        <strong>
          ₦{summary.totalRewards.toLocaleString()} per successful referral.
        </strong>{" "}
        Registration alone does not generate a reward.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            {...register("search", { onChange: resetPage })}
            aria-label="Search rewards"
            placeholder="Search reward ID, referrer, referred user, referral code..."
            className="h-9 bg-card pl-9 text-xs"
          />
        </div>
        {FILTERS.map((filter) => (
          <Controller
            key={filter.name}
            name={filter.name}
            control={control}
            render={({ field }) => (
              <ReferrersSelect
                label={filter.label}
                value={field.value}
                options={filter.options}
                onChange={(value) => {
                  field.onChange(value);
                  resetPage();
                }}
              />
            )}
          />
        ))}
        <ReferralDateFilters
          label="Reward table date filter"
          dateFrom={filters.dateFrom}
          dateTo={filters.dateTo}
          onChange={changeDates}
        />
        <button
          type="button"
          className="shrink-0 text-xs font-semibold text-primary"
          onClick={() => {
            reset({ ...REFERRAL_FILTER_DEFAULTS, dateFrom: "", dateTo: "" });
            resetPage();
          }}
        >
          Clear Filters
        </button>
      </div>
      <section>
        <h2 className="text-sm font-bold">Referral Rewards</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Review rewards generated by successful referrals.
        </p>
        <div className="mt-4 overflow-hidden rounded-lg border border-border bg-card">
          <Table className="table-fixed text-[10px]">
            <TableHeader className="bg-muted/30">
              <TableRow>
                {[
                  ["Reward ID", "w-24"],
                  ["Referrer", "w-[13%]"],
                  ["Type", "w-[12%]"],
                  ["Referred User", "w-[12%]"],
                  ["Referral ID", "w-24"],
                  ["Qualification", "w-[14%]"],
                  ["Reward", "w-16"],
                  ["Status", "w-[12%]"],
                  ["Date", "w-24"],
                  ["Action", "w-16"],
                ].map(([label, width]) => (
                  <TableHead
                    key={label}
                    className={`${width} h-9 text-[9px] font-semibold text-muted-foreground`}
                  >
                    {label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {referrals.map((referral) => {
                const referrer = referral.referrer;
                return (
                  <TableRow key={referral.id} className="h-14">
                    <TableCell className="text-muted-foreground">
                      {referral.id}
                    </TableCell>
                    <TableCell className="font-semibold">
                      {referrer?.displayName ?? "—"}
                    </TableCell>
                    <TableCell>{referrer?.profileType ?? "—"}</TableCell>
                    <TableCell>
                      {referral.referred.displayName ?? "—"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {referral.id}
                    </TableCell>
                    <TableCell>{referral.qualifyingStatus}</TableCell>
                    <TableCell className="font-semibold">
                      ₦{referral.reward.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <RewardStatusBadge status={referral.status} />
                    </TableCell>
                    <TableCell className="text-[9px] text-muted-foreground">
                      {referral.createdAt
                        ? new Date(referral.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              timeZone: "UTC",
                            },
                          )
                        : "—"}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant={
                          referral.payout.status === "FAILED"
                            ? "default"
                            : "outline"
                        }
                        size="xs"
                        className="text-[9px]"
                        onClick={() => setSelectedId(referral.id)}
                        aria-label={`${referral.payout.status === "FAILED" ? "Review" : "View"} ${referral.id}`}
                      >
                        {referral.payout.status === "FAILED"
                          ? "Review"
                          : "View"}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {referrals.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={10}
                    className="py-14 text-center text-xs text-muted-foreground"
                  >
                    No rewards match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-between gap-5">
          <div className="flex-1">
            <ReferrersPagination
              page={page}
              count={referrals.length}
              size={20}
              noun="rewards"
              onChange={(newPage) => setPage(newPage)}
            />
          </div>
          {/* <div className="mt-5 flex items-center gap-2 pt-4 text-[11px] text-muted-foreground">
            <span>Page size:</span>
            <ReferrersSelect
              label="Rewards page size"
              value={String(pagination.size)}
              options={[5, 25, 50, 100].map((size) => ({
                value: String(size),
                label: String(size),
              }))}
              onChange={(value) =>
                setPagination({ page: 1, size: Number(value), key })
              }
            />
          </div> */}
        </div>
      </section>
      {selected && (
        <RewardReviewDrawer
          key={selected.id}
          referral={selected}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
