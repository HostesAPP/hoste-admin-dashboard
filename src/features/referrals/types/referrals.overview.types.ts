// Presentation models for the supplied overview design, not API contracts.
export type ReferralTab =
  | "Overview"
  | "Referral Activity"
  | "Referrers"
  | "Rewards & Approvals"
  | "Payouts"
  | "Referral Earnings";
export type ReferralRange = "30" | "7" | "1";
export type ReferralMetric =
  | "referrals"
  | "registrations"
  | "successful"
  | "rewards";
export type PromoterType =
  | "Student"
  | "Club"
  | "Brand"
  | "Individual"
  | "Partner";

export interface ReferralOverviewSummary {
  periodEnd: string;
  reward: number;
  threshold: number;
  updatedAt: string;
  updatedBy: string;
  attentionCounts: { rewards: number; payouts: number; flagged: number };
  metrics: readonly {
    label: string;
    value: string;
    detail: string;
    footnote: string;
    tone: "default" | "primary" | "success";
  }[];
  journey: readonly {
    label: string;
    value: string;
    rate: string;
    detail: string;
    tone: "default" | "primary" | "success";
  }[];
}

export interface ReferrerOverview {
  id: string;
  name: string;
  code: string;
  type: PromoterType;
  total: number;
  successful: number;
  earned: number;
  paid: number;
}

export interface ReferralActivityOverview {
  id: string;
  referrerId: string;
  referredUser: string;
  status: "Qualified" | "Registered" | "Link Used" | "Rejected" | "Expired";
  rewardStatus: "Approved" | "Pending Review" | "Rejected" | null;
  rewardAmount: number;
  payout: "Pending" | "Paid" | null;
  date: string;
}

export interface ReferralPerformancePoint {
  date: string;
  referrals: number;
  registrations: number;
  successful: number;
  rewards: number;
}

export interface ReferralStatsResponse {
  data: ReferralStats;
  message: string;
}

export interface ReferralStats {
  totalReferrals: number;
  totalReferrers: number;
  registeredCount: number;
  qualifiedCount: number;
  pendingQualificationCount: number;
  paidCount: number;
  pendingPayoutCount: number;
  processingPayoutCount: number;
  failedPayoutCount: number;
  totalRewardsGenerated: string;
  totalEarningsDisbursed: string;
  pendingPayoutAmount: string;
  rewardAmount: string;
  currency: string;
  period: ReferralPeriod;
  previousPeriod: {
    totalReferrals: number;
    totalReferralsChangePercent: number;
  };
  funnel: Funnel;
  requiresAttention: {
    failedPayouts: number;
    processingPayouts: number;
    qualifiedAwaitingPayout: number;
  };
  qualifyingRule: string;
}

export interface Funnel {
  created: number;
  qualified: number;
  paid: number;
  createdToQualifiedRate: number;
  qualifiedToPaidRate: number;
}

export interface ReferralPeriod {
  from: string; // ISO 8601 date-time
  to: string; // ISO 8601 date-time
}
