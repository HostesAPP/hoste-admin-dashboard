import { useQuery } from "@tanstack/react-query";
import { ReferralsApi } from "../referrals.api";
import type { ReferralParams } from "../schemas/referral.filter.schema";
import type { ReferrersParams } from "../schemas/referrers.filter.schema";
import type { PayoutParams } from "../types/payouts.types";
import type { EarningsParams } from "../schemas/earnings.schema";

export function useReferrals(filters: ReferralParams) {
  const params = {
    search: filters.search ? filters.search.trim() : undefined,
    payoutStatus:
      filters.payoutStatus === "ALL" ? undefined : filters.payoutStatus,
    referralStatus:
      filters.referralStatus === "ALL" ? undefined : filters.referralStatus,
    dateFrom: filters.dateFrom
      ? new Date(`${filters.dateFrom}T00:00:00`).toISOString()
      : undefined,
    dateTo: filters.dateTo
      ? new Date(`${filters.dateTo}T00:00:00`).toISOString()
      : undefined,
    page: filters.page,
    pageSize: filters.pageSize,
  };
  return useQuery({
    queryKey: ["referrals", "list", params],
    queryFn: () => ReferralsApi.getReferrals(params),
  });
}

export function useReferralOverview(days?: number) {
  const day = days ?? 30;
  return useQuery({
    queryKey: ["referrals", "overview", day],
    queryFn: () => ReferralsApi.getReferralOverview(day),
  });
}

export function useTopReferrers(limit: number) {
  return useQuery({
    queryKey: ["referrers", "list", limit],
    queryFn: () => ReferralsApi.getTopReferrers(limit),
  });
}

export function useReferrers(filters: ReferrersParams) {
  const params = {
    search: filters.search?.trim() || undefined,
    status: filters.status === "ALL" ? undefined : filters.status,
    dateFrom: filters.dateFrom
      ? new Date(`${filters.dateFrom}T00:00:00`).toISOString()
      : undefined,
    dateTo: filters.dateTo
      ? new Date(`${filters.dateTo}T00:00:00`).toISOString()
      : undefined,
    page: filters.page,
    pageSize: filters.pageSize,
    sort: filters.sort || undefined,
    includeReferred: filters.includeReferred || true,
  };
  return useQuery({
    queryKey: ["referrals", "referrers", params],
    queryFn: () => ReferralsApi.getReferrers(params),
  });
}
export function usePayouts(filters: PayoutParams) {
  const params = {
    referrerProfileId: filters.referrerProfileId || undefined,
    payoutStatus:
      filters.payoutStatus === "ALL" ? undefined : filters.payoutStatus,
    referrerStatus:
      filters.referrerStatus === "All" ? undefined : filters.referrerStatus,
    search: filters.search?.trim() || undefined,
    sort: filters.sort || undefined,
    dateFrom: filters.dateFrom
      ? new Date(`${filters.dateFrom}T00:00:00`).toISOString()
      : undefined,
    dateTo: filters.dateTo
      ? new Date(`${filters.dateTo}T00:00:00`).toISOString()
      : undefined,
    page: filters.page,
    pageSize: filters.pageSize,
  };
  return useQuery({
    queryKey: ["referrals", "payouts", params],
    queryFn: () => ReferralsApi.getPayouts(params),
  });
}
export function useEarnings(filters: EarningsParams) {
  const params = {
    referrerProfileId: filters.referrerProfileId || undefined,
    earningsStatus:
      filters.earningStatus === "ALL" ? undefined : filters.earningStatus,
    search: filters.search?.trim() || undefined,
    sort: filters.sort || undefined,
    dateFrom: filters.dateFrom
      ? new Date(`${filters.dateFrom}T00:00:00`).toISOString()
      : undefined,
    dateTo: filters.dateTo
      ? new Date(`${filters.dateTo}T00:00:00`).toISOString()
      : undefined,
    page: filters.page,
    pageSize: filters.pageSize,
  };
  return useQuery({
    queryKey: ["referrals", "earnings", params],
    queryFn: () => ReferralsApi.getEarnings(params),
  });
}
