// View models for the supplied referral payout design, not API contracts.
import { PayoutsFilters } from "../schemas/payouts.filter.schema";
export type ReferralPayoutStatus = "Paid" | "Pending" | "Processing" | "Failed";
export type PayoutStatus =
  | "ALL"
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";
export type Sort = "newest" | "oldest";

// export interface ReferralPayout {
//   id: string;
//   referrerId: string;
//   rewardsIncluded: number;
//   amount: number;
//   currency: string;
//   status: ReferralPayoutStatus;
//   createdAt: string;
//   paidAt: string | null;
//   reference: string | null;
// }

export interface PayoutRewardRecord {
  id: string;
  payoutId: string;
  referralId: string;
  referredUser: string;
  qualification: "Qualified";
  reward: number;
  status: "Approved";
}

export interface PayoutEvent {
  id: string;
  payoutId: string;
  label: string;
  actor: string;
  date: string;
  completed: boolean;
}

export interface ReferralPayoutSummary {
  periodEnd: string;
  totalEarnings: number;
  paidOut: number;
  pending: number;
  successRate: string;
}

export interface PayoutChartPoint {
  date: string;
  paid: number;
  pending: number;
}

export interface PayoutsData {
  rows: ReferralPayout[];
  summary: ReferralPayoutSummary;
  chart: PayoutChartPoint[];
  rewards: PayoutRewardRecord[];
  timeline: PayoutEvent[];
  audit: PayoutEvent[];
}

// export interface PayoutParams {
//   referrerProfileId?: string;
//   payoutStatus?: PayoutStatus;
//   search?: string;
//   sort?: Sort;
//   dateFrom?: string;
//   dateTo?: string;
// }

export type PayoutParams = PayoutsFilters & {
  page: number;
  pageSize: number;
};

export interface PayoutProfile {
  profileId: string;
  displayName: string;
  email: string;
}

export interface PayoutReferredProfile {
  profileId: string;
  displayName: string;
}

export interface PayoutsSummary {
  totalReferralEarnings: string;
  paidOut: string;
  pendingPayouts: string;
  payoutSuccessRate: number;
  currency: string;
}

export interface ReferralPayout {
  referralId: string;
  referrer: PayoutProfile;
  referred: PayoutReferredProfile;
  amount: string;
  currency: string;
  payoutStatus: PayoutStatus;
  transferReference: string;
  processingFee: string | null;
  processedAt: string | null;
  paidAt: string | null;
  createdAt: string;
}

export interface PayoutsResponse {
  summary: PayoutsSummary;
  data: ReferralPayout[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
