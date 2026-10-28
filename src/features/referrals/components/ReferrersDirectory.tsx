"use client";
import { ReferralDateFilters } from "./referral.date.filters";
import { referralInDateRange } from "../referrals.date.utils";

import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download, Filter, Search } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type {
  DirectoryReferrer,
  ReferrerHistoryRecord,
  ReferrersSummary,
} from "../types/referrers.types";
import type { ReferralTab } from "../types/referrals.overview.types";
import {
  referrersFilterSchema,
  REFERRERS_FILTER_DEFAULTS,
  type ReferrersFilters,
} from "../schemas/referrers.filter.schema";
import { downloadReferralCsv } from "../referrals.export";
import { ReferralTabs } from "./ReferralTabs";
import { ReferrerDetails } from "./ReferrerDetails";
import {
  ReferrerStatusBadge,
  ReferrersPagination,
  ReferrersSelect,
} from "./ReferrersControls";
import { useReferrers } from "../hooks/referrals.hook";

const FILTERS = [
  {
    name: "status" as const,
    label: "Referrer status",
    options: [
      { value: "ALL", label: "Status: All Statuses" },
      ...referrersFilterSchema.shape.status.options
        .filter((value) => value !== "ALL")
        .map((value) => ({ value, label: value })),
    ],
  },
  {
    name: "qualification" as const,
    label: "Referrer qualification",
    options: [
      { value: "ALL", label: "Qual: All Qualification" },
      { value: "QUALIFIED", label: "Threshold reached" },
      { value: "PENDING", label: "Below threshold" },
    ],
  },
];

export function ReferrersDirectory({
  history,
  summary,
  onTabChange,
}: {
  history: ReferrerHistoryRecord[];
  summary: ReferrersSummary;
  onTabChange: (tab: ReferralTab) => void;
}) {
  const { control, setValue, reset } = useForm<ReferrersFilters>({
    resolver: zodResolver(referrersFilterSchema),
    defaultValues: REFERRERS_FILTER_DEFAULTS,
  });
  const filters = useWatch({ control }) as ReferrersFilters;
  const [page, setPage] = useState(1);
  const { data, isPending, isError } = useReferrers({
    ...filters,
    page,
    pageSize: 20,
  });
  console.log(data);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const key = JSON.stringify(filters);
  const end = new Date(`${summary.periodEnd}T00:00:00Z`);
  const yesterday = new Date(end);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const rows = data?.details ?? [];
  const filtered = rows.filter((row) => {
    return (
      `${row.displayName} ${row.email} ${row.profileType}`
        .toLowerCase()
        .includes(filters.search.trim().toLowerCase()) &&
      (filters.status === "ALL" || row.profileStatus === filters.status) &&
      (filters.qualification === "ALL" ||
        row.threshold.reached === (filters.qualification === "QUALIFIED")) &&
      referralInDateRange(row.lastActivityAt, filters.dateFrom, filters.dateTo)
    );
  });
  const selected = rows.find((row) => row.profileId === selectedId);
  const filterControls = () =>
    FILTERS.map((filter) => (
      <Controller
        key={filter.name}
        control={control}
        name={filter.name}
        render={({ field }) => (
          <ReferrersSelect
            label={filter.label}
            value={field.value}
            options={filter.options}
            onChange={(value) => {
              field.onChange(value);
              setPage(1);
            }}
          />
        )}
      />
    ));
  const exportRows = () => {
    if (filtered.length === 0) {
      toast.error("No referrers to export.");
      return;
    }
    downloadReferralCsv(
      [
        [
          "Referrer",
          "Email",
          "Code",
          "People Referred",
          "Qualified",
          "Earnings",
          "Status",
          "Last Activity",
        ],
        ...filtered.map((row) => [
          row.displayName,
          row.email,
          row.profileType,
          row.totalReferred,
          row.qualified,
          row.earnings,
          row.profileStatus,
          row.lastActivityAt,
        ]),
      ],
      "hoste-referrers.csv",
    );
    toast.success("Referrers exported.");
  };
  const metrics = Object.entries(data?.summary ?? {})
    .filter(([key]) => key !== "currency")
    .map(([key, value]) => ({
      key,
      value,
      label: key.replace(/([A-Z])/g, " $1").trim(),
    }));
  // const metrics = [
  //   {
  //     label: "TOTAL REFERRERS",
  //     value: summary.total.toLocaleString(),
  //     detail: summary.breakdown,
  //     tone: "text-foreground",
  //   },
  //   {
  //     label: "ACTIVE REFERRERS",
  //     value: String(summary.active),
  //     detail: `${summary.activeRate} of total active promoters`,
  //     tone: "text-foreground",
  //   },
  //   {
  //     label: "SUCCESSFUL REFERRALS",
  //     value: String(summary.successful),
  //     detail: `₦${summary.successfulEarnings.toLocaleString()} earned (₦1,000 / referral)`,
  //     tone: "text-foreground",
  //   },
  //   {
  //     label: "TOTAL REWARDS EARNED",
  //     value: `₦${summary.totalRewards.toLocaleString()}`,
  //     detail: `${summary.rewardReferrals.toLocaleString()} successful referrals total`,
  //     tone: "text-foreground",
  //   },
  // ];
  return (
    <div className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6 tracking-normal">
      {selected ? (
        <ReferrerDetails
          referrer={selected}
          history={history}
          periodEnd={summary.periodEnd}
          onBack={() => setSelectedId(null)}
        />
      ) : (
        <>
          <header className="flex items-center justify-between gap-5">
            <div>
              <p className="text-[10px] text-muted-foreground">
                Referrals / <span className="text-primary">Referrers</span>
              </p>
              <h1 className="text-2xl font-bold">Referrers</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                View referral activity, qualification status and earnings by
                referrer.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-52">
                <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={filters.search}
                  onChange={(event) => {
                    setValue("search", event.target.value, {
                      shouldDirty: true,
                    });
                    setPage(1);
                  }}
                  aria-label="Search referrers"
                  placeholder="Search referrer..."
                  className="h-9 bg-card pl-9 text-xs"
                />
              </div>
              <Popover>
                <PopoverTrigger
                  render={<Button variant="outline" className="text-xs" />}
                >
                  <Filter className="size-4" />
                  Filters
                </PopoverTrigger>
                <PopoverContent align="end" className="w-auto space-y-3">
                  <PopoverTitle>Filter Referrers</PopoverTitle>
                  {filterControls()}
                  <ReferralDateFilters
                    label="Referrer date range"
                    dateFrom={filters.dateFrom}
                    dateTo={filters.dateTo}
                    onChange={(name, value) => {
                      setValue(name, value);
                      setPage(1);
                    }}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      reset({
                        ...REFERRERS_FILTER_DEFAULTS,
                        dateFrom: "",
                        dateTo: "",
                      })
                    }
                  >
                    Clear Filters
                  </Button>
                </PopoverContent>
              </Popover>
              <Button
                variant="outline"
                className="text-xs"
                onClick={exportRows}
              >
                <Download className="size-4" />
                Export
              </Button>
            </div>
          </header>
          <ReferralTabs activeTab="Referrers" onTabChange={onTabChange} />
          <div className="grid grid-cols-4 gap-4">
            {metrics.map((metric, index) => (
              <article
                key={metric.key.toLocaleLowerCase()}
                className="rounded-lg border border-border bg-card p-4"
              >
                <h2 className="text-[10px] font-semibold text-muted-foreground uppercase">
                  {metric.label}
                </h2>
                <p className="mt-1 text-2xl font-bold">{metric.value}</p>
                <p
                  className={`mt-2 text-[10px] ${index === 1 || index === 2 ? "font-semibold text-success" : "text-muted-foreground"}`}
                >
                  {metric.label}
                </p>
              </article>
            ))}
          </div>
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-bold">All Referrers</h2>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Manage and review individual referral performance.
            </p>
            <div className="my-4 flex flex-wrap items-center gap-3">
              <div className="relative min-w-60 flex-1">
                <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={filters.search}
                  onChange={(event) => {
                    setValue("search", event.target.value, {
                      shouldDirty: true,
                    });
                    setPage(1);
                  }}
                  aria-label="Search all referrers"
                  placeholder="Search by name, email or referral code"
                  className="h-9 bg-muted/20 pl-9 text-[11px]"
                />
              </div>
              {filterControls()}
              <ReferralDateFilters
                label="Referrer date range"
                dateFrom={filters.dateFrom}
                dateTo={filters.dateTo}
                onChange={(name, value) => {
                  setValue(name, value);
                  setPage(1);
                }}
              />
            </div>
            <Table className="text-xs">
              <TableHeader className="bg-muted/30">
                <TableRow>
                  {[
                    "Referrer",
                    "Referral Code",
                    "People Referred",
                    "Qualified",
                    "Earnings",
                    "Status",
                    "Last Activity",
                    "",
                  ].map((label, index) => (
                    <TableHead
                      key={index}
                      className="h-9 text-[10px] font-semibold uppercase text-muted-foreground"
                    >
                      {label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.slice((page - 1) * 10, page * 10).map((row) => (
                  <TableRow key={row.profileId} className="h-[60px]">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarFallback
                            className={`text-[10px] font-semibold ${row.profileId === "promoter-chiamaka" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}
                          >
                            {row.displayName
                              .split(" ")
                              .slice(0, 2)
                              .map((part) => part[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{row.displayName}</p>
                          <p className="mt-0.5 text-[10px] text-muted-foreground">
                            {row.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="rounded bg-muted/60 px-2 py-1 text-[10px] font-semibold">
                        {row.profileType}
                      </span>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {row.totalReferred}
                    </TableCell>
                    <TableCell className="font-semibold text-success">
                      {row.qualified}
                    </TableCell>
                    <TableCell className="font-semibold">
                      ₦{row.earnings.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <ReferrerStatusBadge status={row.profileStatus} />
                    </TableCell>
                    <TableCell className="text-[11px] text-muted-foreground">
                      {row.lastActivityAt === summary.periodEnd
                        ? "Today"
                        : row.lastActivityAt ===
                            yesterday.toISOString().slice(0, 10)
                          ? "Yesterday"
                          : new Date(
                              `${row.lastActivityAt}T00:00:00Z`,
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                              timeZone: "UTC",
                            })}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="xs"
                        variant="ghost"
                        className="bg-primary/5 text-primary hover:bg-primary/10"
                        onClick={() => setSelectedId(row.profileId)}
                        aria-label={`View ${row.displayName}`}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className="py-14 text-center text-muted-foreground"
                    >
                      No referrers match your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <ReferrersPagination
              page={page}
              size={10}
              count={filtered.length}
              noun="referrers"
              onChange={(next) => setPagination({ page: next, key })}
            />
          </section>
        </>
      )}
    </div>
  );
}
