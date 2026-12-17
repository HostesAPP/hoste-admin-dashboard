"use client";
import { ReferralDateFilters } from "./referral.date.filters";
import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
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
import type { ReferrerDirectory } from "../types/referrers.types";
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
];

export function ReferrersDirectory({
  data,
  onTabChange,
}: {
  data: ReferrerDirectory;
  onTabChange: (tab: ReferralTab) => void;
}) {
  const { register, setValue, watch, control, reset } =
    useFormContext<ReferrersFilters>();
  const search = watch("search");
  const dateFrom = watch("dateFrom");
  const dateTo = watch("dateTo");
  const [page, setPage] = useState(1);
  // const debouncedSearch = useDebouncedValue(filters.search, 400);
  // const { data, isPending, isError } = useReferrers({
  //   ...filters,
  //   search: debouncedSearch,
  //   page,
  //   pageSize: 20,
  // });
  const rows = data?.data ?? [];
  const summary = data?.summary;
  const totalPages = data?.totalPages ?? 1;
  const total = data?.total ?? 1;
  const pageSize = data?.pageSize ?? 20;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // const key = JSON.stringify(filters);
  // const end = new Date(`${row.}T00:00:00Z`);
  // const filtered = rows.filter((row) => {
  //   return (
  //     `${row.displayName} ${row.email} ${row.profileType}`
  //       .toLowerCase()
  //       .includes(filters.search.trim().toLowerCase()) &&
  //     (filters.status === "ALL" || row.profileStatus === filters.status) &&
  //     (filters.qualification === "ALL" ||
  //       row.threshold.reached === (filters.qualification === "QUALIFIED")) &&
  //     referralInDateRange(row.lastActivityAt, filters.dateFrom, filters.dateTo)
  //   );
  // });
  const selected = rows.find((row) => row.profileId === selectedId);
  const history = selected?.referred ?? [];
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
    if (rows.length === 0) {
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
        ...rows.map((row) => [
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
  const metricsLabel = {
    totalReferrers: "Total Referrers",
    activeReferrers: "Active Referrers",
    successfulReferrals: "Successful Referrals",
    totalRewardsEarned: "Total Rewards",
  };
  const metrics = Object.entries(data?.summary ?? {})
    .filter(([key]) => key !== "currency")
    .map(([key, value]) => ({
      key,
      value,
      label: metricsLabel[key as keyof typeof metricsLabel],
    }));
  return (
    <div className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6 tracking-normal">
      {selected ? (
        <ReferrerDetails
          referrer={selected}
          history={history}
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
                  value={search}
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
                    dateFrom={dateFrom}
                    dateTo={dateTo}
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
                  value={search}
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
                dateFrom={dateFrom}
                dateTo={dateTo}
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
                {rows.map((row) => {
                  const end = new Date();
                  const yesterday = new Date(end);
                  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
                  return (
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
                          {row.referrerCode}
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
                        {row.lastActivityAt === end.toISOString()
                          ? "Today"
                          : row.lastActivityAt === yesterday.toISOString()
                            ? "Yesterday"
                            : new Date(row.lastActivityAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                  timeZone: "UTC",
                                },
                              )}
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
                  );
                })}
                {rows.length === 0 && (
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
              size={pageSize}
              count={total}
              noun="referrers"
              onChange={(next) => setPage(next)}
            />
          </section>
        </>
      )}
    </div>
  );
}
