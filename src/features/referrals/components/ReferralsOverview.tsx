"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Download, Search } from "lucide-react";
import { toast } from "sonner";
import { ReferralActivity } from "./ReferralActivity";
import { ReferralPayouts } from "./ReferralPayouts";
import { ReferralEarnings } from "./referral.earnings";
import type { ReferrersFilters } from "../schemas/referrers.filter.schema";
import {
  EARNINGS_FILTER_DEFAULTS,
  EarningsFilters,
} from "../schemas/earnings.schema";
import {
  REFERRAL_FILTER_DEFAULTS,
  ReferralFilters,
} from "../schemas/referral.filter.schema";
import {
  ReferralActivityError,
  ReferralActivityLoading,
  ReferrersDirectoryLoading,
  ReferrersDirectoryError,
  ReferralEarningsLoading,
  ReferralEarningsError,
  ReferralOverviewLoading,
} from "./ReferralStates";
import { RewardsApprovals } from "./RewardsApprovals";
import { ReferrersDirectory } from "./ReferrersDirectory";
import type { RewardReferrer, RewardsSnapshot } from "../types/rewards.types";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type {
  ReferrerHistoryRecord,
  ReferrersSummary,
} from "../types/referrers.types";
import { ReferralTabs } from "./ReferralTabs";
import { downloadReferralCsv } from "../referrals.export";
import type {
  ActivityPromoter,
  ActivityReferral,
  ActivitySummary,
} from "../types/referrals.activity.types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { referralInDateRange } from "../referrals.date.utils";
import type {
  ReferralActivityOverview,
  ReferralOverviewSummary,
  ReferralPerformancePoint,
  ReferrerOverview,
  ReferralTab,
} from "../types/referrals.overview.types";
import {
  ReferralAttention,
  ReferralJourney,
  ReferralMetrics,
  ReferralRules,
} from "./ReferralOverviewPanels";
import { ReferralPerformanceChart } from "./ReferralPerformanceChart";
import { RecentReferralsTable, ReferrersTable } from "./ReferralOverviewTables";
import {
  useEarnings,
  useReferrers,
  useReferralOverview,
  useReferrals,
  useTopReferrers,
} from "../hooks/referrals.hook";
import { REFERRERS_FILTER_DEFAULTS } from "../schemas/referrers.filter.schema";
import { earningsFilterSchema } from "../schemas/earnings.schema";
import { referralFilterSchema } from "../schemas/referral.filter.schema";
import { referrersFilterSchema } from "../schemas/referrers.filter.schema";
import { useDebouncedValue } from "@/lib/useDebounce";

interface ReferralsOverviewProps {
  chartData: ReferralPerformancePoint[];
}

export function ReferralsOverview({ chartData }: ReferralsOverviewProps) {
  const earningsForm = useForm<EarningsFilters>({
    resolver: zodResolver(earningsFilterSchema),
    defaultValues: EARNINGS_FILTER_DEFAULTS,
  });

  const referrersForm = useForm<ReferrersFilters>({
    resolver: zodResolver(referrersFilterSchema),
    defaultValues: REFERRERS_FILTER_DEFAULTS,
  });

  const referralsForm = useForm<ReferralFilters>({
    resolver: zodResolver(referralFilterSchema),
    defaultValues: REFERRAL_FILTER_DEFAULTS,
  });

  // Watch each form's values
  const earningsFilters = useWatch({
    control: earningsForm.control,
  });

  const referrersFilters = useWatch({
    control: referrersForm.control,
  });

  const referralsFilters = useWatch({
    control: referralsForm.control,
  });

  // const [earningsParams, setEarningsParams] = useState<EarningsParams>(
  //   EARNINGS_FILTER_DEFAULTS,
  // );
  // const [referrersParams, setReferrersParams] = useState<ReferrersParams>(
  //   REFERRERS_FILTER_DEFAULTS,
  // );
  // const [referralsParams, setReferralsParams] = useState<ReferralParams>(
  //   REFERRAL_FILTER_DEFAULTS,
  // );
  const [tab, setTab] = useState<ReferralTab>("Overview");
  const [search, setSearch] = useState("");
  const referralDebouncedSearch = useDebouncedValue(
    referralsFilters.search,
    400,
  );
  const referrerDebouncedSearch = useDebouncedValue(
    referrersFilters.search,
    400,
  );
  const {
    data: earningsData,
    refetch,
    isLoading,
    isError,
    isFetching,
    error,
  } = useEarnings(earningsFilters);
  const {
    data: referrersData,
    isLoading: isReferrersLoading,
    isError: isReferrersError,
    refetch: refetchReferrers,
  } = useReferrers({ ...referrersFilters, search: referrerDebouncedSearch });
  const {
    data: referralsData,
    isLoading: isReferralsLoading,
    isError: isReferralsError,
    refetch: refetchReferrals,
  } = useReferrals({ ...referralsFilters, search: referralDebouncedSearch });
  const { data: directoryData, isLoading: isDirectoryLoading } =
    useReferralOverview();
  const { data: topReferrersData, isLoading: isTopReferrersLoading } =
    useTopReferrers(20);
  const earningData = earningsData?.data ?? [];
  const referrals = referralsData?.data ?? [];
  const referrersResponse = referrersData?.data ?? [];
  const topReferrers = topReferrersData?.data ?? [];
  const summary = earningsData?.summary;
  const overviewSummary = directoryData?.data;
  const journey = overviewSummary?.funnel;

  const reward = 1000;
  const inRange = (date: string) =>
    referralInDateRange(
      date,
      earningsFilters.dateFrom ?? "",
      earningsFilters.dateTo ?? "",
    );
  const referrers = topReferrers.filter((row) =>
    `${row.displayName} ${row.email} ${row.profileType}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const performance = chartData.filter((row) => inRange(row.date));
  const tabRows =
    tab === "Rewards & Approvals"
      ? referrals.filter((row) => row.status !== null)
      : tab === "Payouts"
        ? referrals.filter((row) => row.payout !== null)
        : referrals;

  const handleExport = () => {
    const rows: (string | number)[][] =
      tab === "Referrers"
        ? [
            [
              "Referrer",
              "Code",
              "Type",
              "Total Referrals",
              "Successful",
              "Earned",
              "Paid",
            ],
            ...referrers.map((row) => [
              row.displayName,
              row.email,
              row.profileType,
              row.totalReferred,
              row.qualified,
              row.earnings,
              row.paid,
            ]),
          ]
        : [
            [
              "Referral ID",
              "Referrer",
              "Code",
              "Referred User",
              "Status",
              "Reward Status",
              "Reward Amount",
              "Payout",
              "Date",
            ],
            ...tabRows.map((row) => {
              const promoter = referrersResponse.find(
                (item) => item.profileId === row.referred.profileId,
              );
              return [
                row.id,
                promoter?.displayName ?? "",
                promoter?.referrerCode ?? "",
                row.referred?.displayName ?? "",
                row.status ?? "",
                row.status ?? "",
                row.reward.amount ?? "",
                row.payout.processingFee ?? "",
                row.createdAt ?? "",
              ];
            }),
          ];
    if (rows.length === 1) {
      toast.error("No records to export.");
      return;
    }
    downloadReferralCsv(
      rows,
      `hoste-referrals-${tab.toLowerCase().replaceAll(" ", "-")}-${referralsFilters.dateFrom || "start"}-${referralsFilters.dateTo || "end"}.csv`,
    );
    toast.success("Referral report exported.");
  };

  if (tab === "Referral Activity") {
    if (isReferralsLoading) return <ReferralActivityLoading />;

    if (isReferralsError)
      return <ReferralActivityError onRetry={() => void refetchReferrals()} />;

    if (!referralsData) return null;
    return (
      <FormProvider {...referralsForm}>
        <ReferralActivity
          data={referralsData}
          promoters={referrersResponse}
          onTabChange={setTab}
        />
      </FormProvider>
    );
  }

  if (tab === "Referrers") {
    if (isReferrersLoading) return <ReferrersDirectoryLoading />;

    if (isReferrersError)
      return (
        <ReferrersDirectoryError onRetry={() => void refetchReferrers()} />
      );

    if (!referrersData) return null;
    return (
      <FormProvider {...referralsForm}>
        <ReferrersDirectory data={referrersData} onTabChange={setTab} />
      </FormProvider>
    );
  }

  if (tab === "Rewards & Approvals") {
    if (isReferralsLoading) return <ReferralActivityLoading />;

    if (isReferralsError)
      return <ReferralActivityError onRetry={() => void refetchReferrals()} />;

    if (!referralsData) return null;
    return (
      <RewardsApprovals
        referralsSnapshot={referralsData}
        onTabChange={setTab}
      />
    );
  }

  if (tab === "Payouts") {
    return <ReferralPayouts history={referrersResponse} onTabChange={setTab} />;
  }

  if (tab === "Referral Earnings") {
    if (isLoading) return <ReferralEarningsLoading />;

    if (isError)
      return <ReferralEarningsError onRetry={() => void refetch()} />;

    if (!earningsData) return null;

    return (
      <FormProvider {...earningsForm}>
        <ReferralEarnings
          initialData={earningsData}
          referrers={referrersResponse}
          isFetching={isFetching}
          isLoading={isLoading}
          isError={isError}
          error={error}
          refetch={refetch}
          onTabChange={setTab}
        />
      </FormProvider>
    );
  }

  if (
    tab === "Overview" &&
    (isDirectoryLoading || isTopReferrersLoading || isReferralsLoading)
  ) {
    return <ReferralOverviewLoading />;
  }

  return (
    <div className="min-w-[1024px] tracking-normal">
      <header className="flex h-[72px] items-center justify-between gap-8 border-b border-border bg-card px-8">
        <div className="relative w-[440px]">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search referrals"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by Referrer, Referred User, Referral Code, or REF-ID..."
            className="h-9 border-border/60 bg-muted/20 pl-9 text-[11px]"
          />
        </div>
        <div className="flex items-center gap-5">
          <span className="rounded-full bg-success/10 px-2 py-1 text-[9px] font-bold text-success">
            LIVE SYSTEM
          </span>
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="relative rounded-full p-2 hover:bg-muted"
          >
            <Bell className="size-4 text-muted-foreground" />
            <span className="absolute right-2 top-1.5 size-1.5 rounded-full bg-primary" />
          </Link>
          <div className="ml-6 flex items-center gap-3">
            <Avatar className="size-8">
              <AvatarFallback className="bg-muted text-[10px]">
                JA
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xs font-semibold">John Admin</p>
              <p className="text-[10px] text-muted-foreground">Super Admin</p>
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-[1600px] space-y-5 px-8 pb-8 pt-6">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl font-bold">Referral Overview</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Track referral performance, promoter activity, rewards, and
              payouts across Hosté.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* <ReferralDateFilters
              label="Referral date range"
              {...dates}
              onChange={(name, value) =>
                setDates((previous) => ({ ...previous, [name]: value }))
              }
            /> */}
            <Button
              variant="outline"
              className="bg-card text-xs"
              onClick={handleExport}
            >
              <Download className="size-4" />
              Export Report
            </Button>
          </div>
        </div>
        <ReferralTabs activeTab={tab} onTabChange={setTab} />
        {tab === "Overview" ? (
          <>
            <div className="flex items-center justify-between gap-3 rounded-md border border-border border-l-[3px] border-l-success bg-card px-4 py-3 text-[10px]">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-muted-foreground">
                  REFERRAL PROGRAM:{" "}
                  <span className="rounded-full bg-success/10 px-2 py-1 text-success">
                    ● Active
                  </span>
                </span>
                <span className="rounded bg-primary/10 px-3 py-1 font-semibold text-primary">
                  ₦{reward.toLocaleString()} per successful referral
                </span>
                <span className="text-muted-foreground">
                  Promoters earn ₦{reward.toLocaleString()} when a referred user
                  completes the required qualifying action.
                </span>
              </div>
              <Link
                href="/settings"
                className="flex shrink-0 items-center gap-1 font-semibold text-primary"
              >
                Manage Settings <ArrowRight className="size-3" />
              </Link>
            </div>
            <ReferralMetrics summary={overviewSummary} />
            <ReferralJourney summary={journey} />
            <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-5">
              <ReferralPerformanceChart data={performance} />
              <ReferralRules />
            </div>
            <ReferralAttention summary={overviewSummary} onNavigate={setTab} />
            <ReferrersTable
              rows={referrers}
              onViewAll={() => setTab("Referrers")}
            />
            <RecentReferralsTable
              rows={referrals}
              onViewAll={() => setTab("Referral Activity")}
            />
          </>
        ) : (
          <ReferrersTable rows={referrers} />
        )}
      </div>
    </div>
  );
}
