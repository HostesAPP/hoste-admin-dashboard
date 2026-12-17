"use client";
import { ReferralDateFilters } from "./referral.date.filters";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { ChevronDown, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { ActivityReferral } from "../types/referrals.activity.types";
import type { ReferralTab } from "../types/referrals.overview.types";
import { ACTIVITY_FILTER_DEFAULTS } from "../schemas/referral.activity.schema";
import { downloadReferralCsv } from "../referrals.export";
import { ReferralTabs } from "./ReferralTabs";
import { ReferralActivityFiltersBar } from "./ReferralActivityFilters";
import {
  ReferralActivityDetails,
  ReferralActivityTable,
} from "./ReferralActivityTable";
import { ReferralFilters } from "../schemas/referral.filter.schema";
import { ReferralRecord, ReferralsResponse } from "../types/referrals.types";
import { ReferrersDetails } from "../types/referrers.types";

export function ReferralActivity({
  data,
  promoters,
  onTabChange,
}: {
  data: ReferralsResponse;
  promoters: ReferrersDetails[];
  onTabChange: (tab: ReferralTab) => void;
}) {
  const { control, register, setValue, reset, watch } =
    useFormContext<ReferralFilters>();
  const dateFrom = watch("dateFrom");
  const dateTo = watch("dateTo");
  const [selected, setSelected] = useState<string[]>([]);
  const [pageState, setPageState] = useState({
    page: 1,
    size: 25,
  });

  const { page, size } = pageState;
  const [details, setDetails] = useState<ReferralRecord | null>(null);
  const rows = data?.data ?? [];
  const summary = data?.summary;
  const total = data?.total ?? 0;
  const pageSize = data?.pageSize;
  // const filterKey = JSON.stringify(filters);
  // const pageSize = pageState.size;
  // const query = filters.search.trim().toLowerCase();
  const selectedRows = rows.filter((row) => selected.includes(row.id));
  const toggle = (id: string) =>
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  const exportRows = (selectionOnly: boolean) => {
    const records = selectionOnly ? selectedRows : rows;
    if (records.length === 0) {
      toast.error("No referrals to export.");
      return;
    }
    downloadReferralCsv(
      [
        [
          "Referral ID",
          "Referrer",
          "Email",
          "Type",
          "Code",
          "Referred User",
          "Qualification",
          "Reward",
          "Payout",
          "Date",
        ],
        ...records.map((row) => {
          const promoter = promoters.find(
            (item) => item.profileId === row.referrer.profileId,
          );
          return [
            row.id,
            promoter?.displayName ?? "",
            promoter?.email ?? "",
            promoter?.profileType ?? "",
            promoter?.referrerCode ?? "",
            row.referrer.displayName,
            row.qualifyingStatus,
            row.reward.amount ?? "",
            row.payout.processingFee ?? "",
            row.createdAt ?? "",
          ];
        }),
      ],
      `hoste-referral-activity${selectionOnly ? "-selected" : ""}.csv`,
    );
    toast.success("Referral activity exported.");
  };

  return (
    <div className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6 tracking-normal">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Referral Activity</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Track every referral from registration to successful conversion and
            reward.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ReferralDateFilters
            label="Activity date range"
            dateFrom={dateFrom}
            dateTo={dateTo}
            onChange={(name, value) => setValue(name, value)}
          />
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-semibold">
              <Download className="size-4" />
              Export
              <ChevronDown className="size-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuItem
                disabled={rows.length === 0}
                onClick={() => exportRows(false)}
              >
                Export filtered referrals
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={selectedRows.length === 0}
                onClick={() => exportRows(true)}
              >
                Export selected ({selectedRows.length})
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <ReferralTabs activeTab="Referral Activity" onTabChange={onTabChange} />
      <div className="grid w-[86%] grid-cols-4 gap-4">
        <article className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-muted-foreground">
              Total Referrals
            </h2>
            <span className="rounded-full border border-border bg-muted/20 px-3 py-0.5 text-[10px] text-muted-foreground">
              All
            </span>
          </div>
          <p className="mt-1 text-2xl font-bold">{total.toLocaleString()}</p>
        </article>
        <article className="rounded-lg border border-border bg-card p-4">
          <h2 className="text-xs font-semibold text-muted-foreground">
            Qualified
          </h2>
          <p className="mt-1 text-2xl font-bold">
            {summary.qualified.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-success">
            {`${((summary.qualified / total) * 100).toFixed(2)}%`} conversion
            rate
          </p>
        </article>
        <article className="rounded-lg border border-border border-t-[3px] border-t-success bg-card p-4">
          <h2 className="text-xs font-semibold text-muted-foreground">
            Successful
          </h2>
          <p className="mt-1 text-2xl font-bold text-success">
            {summary.totalRewards.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-success">
            ₦{summary.totalRewards.toLocaleString()} earned
          </p>
        </article>
        <article className="rounded-lg border border-border bg-card p-4">
          <h2 className="text-xs font-semibold text-muted-foreground">
            Pending Qualification
          </h2>
          <p className="mt-1 text-2xl font-bold text-primary">
            {summary.pending.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Awaiting required action
          </p>
        </article>
      </div>
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="p-5 pb-3">
          <h2 className="text-base font-bold">All Referrals</h2>
          <p className="text-xs text-muted-foreground">
            View and trace referral activity across Hosté ecosystem.
          </p>
        </div>
        <ReferralActivityFiltersBar
          selectedCount={selectedRows.length}
          onClear={() => {
            reset({ ...ACTIVITY_FILTER_DEFAULTS, dateFrom: "", dateTo: "" });
            setSelected([]);
          }}
        />
        <ReferralActivityTable
          rows={rows}
          promoters={promoters}
          selected={selected}
          onToggle={toggle}
          onView={(row) => setDetails(row)}
          onSelectPage={(checked) =>
            setSelected((previous) =>
              checked
                ? [...new Set([...previous, ...rows.map((row) => row.id)])]
                : previous.filter((id) => !rows.some((row) => row.id === id)),
            )
          }
        />
        <footer className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 text-[11px] text-muted-foreground">
          <span>
            Showing{" "}
            <strong className="text-foreground">
              {rows.length ? pageSize + 1 : 0}–
              {Math.min(pageSize + page, rows.length)}
            </strong>{" "}
            of{" "}
            <strong className="text-foreground">
              {total.toLocaleString()}
            </strong>{" "}
            referrals
          </span>
          <div className="flex items-center gap-3">
            <span>Rows per page:</span>
            <Select
              value={String(size)}
              onValueChange={(value) => {
                if (value && [25, 50, 75, 100].includes(Number(value))) {
                  setPageState((prev) => ({
                    ...prev,
                    page: 1,
                    size: Number(value),
                  }));
                }
              }}
            >
              <SelectTrigger aria-label="Activity rows per page">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {[25, 50, 75, 100].map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="text-[11px]"
              disabled={page === 1}
              onClick={() =>
                setPageState((prev) => ({
                  ...prev,
                  page: prev.page - 1,
                }))
              }
            >
              Previous
            </Button>

            {Array.from({ length: total }, (_, index) => index + 1).map(
              (number) => (
                <Button
                  key={number}
                  variant={page === number ? "default" : "outline"}
                  size="icon-sm"
                  aria-label={`Activity page ${number}`}
                  aria-current={page === number ? "page" : undefined}
                  onClick={() =>
                    setPageState((prev) => ({
                      ...prev,
                      page: number,
                    }))
                  }
                >
                  {number}
                </Button>
              ),
            )}

            <Button
              variant="outline"
              size="sm"
              className="text-[11px]"
              disabled={page === total}
              onClick={() =>
                setPageState((prev) => ({
                  ...prev,
                  page: prev.page + 1,
                }))
              }
            >
              Next
            </Button>
          </div>
        </footer>
      </section>
      <ReferralActivityDetails
        referral={details}
        onClose={() => setDetails(null)}
      />
    </div>
  );
}
