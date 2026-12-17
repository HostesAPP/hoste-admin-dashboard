// Presentation snapshots for the supplied earnings/configuration designs, not API contracts.
export type EarnStatus = "PENDING" | "PAID";
export type Sort = "Newest" | "Oldest";

export interface ReferralConfiguration {
  rewardAmount: number;
  minimumPayout: number;
  requireAccount: boolean;
  requireQualifyingAction: boolean;
  requireApproval: boolean;
  allowRetry: boolean;
  notifyRewardApproved: boolean;
  notifyPayoutCompleted: boolean;
  notifyPayoutFailed: boolean;
}

export interface EarningsData {
  rows: ReferralEarning[];
  summary: {
    periodEnd: string;
    total: number;
    paid: number;
    pending: number;
    successfulRewards: number;
  };
  chart: { date: string; earned: number; paid: number }[];
  configuration: ReferralConfiguration;
  canManage: boolean;
}
export interface ReferralPerson {
  profileId: string;
  displayName: string;
}

export interface ReferralEarningsSummary {
  totalEarnings: string;
  paid: string;
  pending: string;
  successfulRewards: number;
  currency: string;
}

export interface ReferralEarningsSeriesItem {
  date: string;
  earned: string;
  paid: string;
}

export interface ReferralEarning {
  referralId: string;
  referrer: ReferralPerson;
  referred: ReferralPerson;
  amount: string;
  currency: string;
  earningStatus: "PENDING" | "PAID";
  qualifyingEngagementId: string;
  paidAt: string;
  createdAt: string;
}

export interface ReferralEarningsResponse {
  success: boolean;
  summary: ReferralEarningsSummary;
  series: ReferralEarningsSeriesItem[];
  data: ReferralEarning[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
export interface EarningsAdapter {
  cacheKey: string;
  load: () => Promise<EarningsData>;
  saveConfiguration: (
    settings: ReferralConfiguration,
  ) => Promise<ReferralConfiguration>;
}
