export type ReferralStatus =
  | "PENDING"
  | "QUALIFIED"
  | "PAID"
  | "EXPIRED"
  | "CANCELLED";
export type PayoutStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
export type QualifyingStatus =
  | "NOT_QUALIFIED"
  | "QUALIFYING_ENGAGEMENT_COMPLETED"
  | "QUALIFIED";

export interface Referral {
  id: string;
  referralCode: string;
  referrerName: string;
  referrerEmail: string;
  referrerRole: "Hosté" | "Brand" | "Customer";
  referredName: string;
  referredEmail: string;
  status: ReferralStatus;
  rewardAmount: number;
  rewardPaymentStatus: "Paid" | "Pending" | "N/A" | "Failed";
  createdAt: string;
  convertedAt?: string;
  notes?: string;
}

export interface ReferralStats {
  totalReferrals: number;
  convertedCount: number;
  pendingCount: number;
  rewardedCount: number;
  totalRewardsPaid: number;
}
export interface ReferralProfile {
  profileId: string;
  displayName: string;
  email: string;
  status: string;
  profileType: string;
}

export interface ReferralReward {
  amount: string;
  currency: string;
}

export interface ReferralPayout {
  status: PayoutStatus;
  referenceId: string;
  processingFee: string;
  processedAt: string;
  paidAt: string;
}

export interface ReferralRecord {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  referrer: ReferralProfile;
  referred: ReferralProfile;
  status: ReferralStatus;
  qualifyingStatus: QualifyingStatus;
  qualifyingEngagementId: string;
  reward: ReferralReward;
  payout: ReferralPayout;
}
export interface ReferralSummary {
  pending: number;
  qualified: number;
  paid: number;
  totalRewards: string;
  currency: string;
}

export interface ReferralsResponse {
  summary: ReferralSummary;
  data: ReferralRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
