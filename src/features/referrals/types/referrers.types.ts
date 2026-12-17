import { QualifyingStatus, ReferralStatus } from "./referrals.types";

export type ProfileStatus =
  | "PENDING"
  | "ACTIVE"
  | "REJECTED"
  | "SUSPENDED"
  | "DELETED";

// Display models for the supplied Referrers design, separate from API contracts.
export interface DirectoryReferrer {
  id: string;
  name: string;
  email: string;
  code: string;
  peopleReferred: number;
  qualified: number;
  qualificationRate: string;
  earnings: number;
  paidOut: number | null;
  pending: number | null;
  status: "Active" | "Inactive" | "Suspended";
  lastActivity: string;
  threshold: {
    current: number;
    required: number;
    remaining: number;
    progress: number;
    reached: boolean;
  };
}

export interface ReferredPerson {
  referralId: string;
  profileId: string;
  displayName: string;
  email: string;
  profileStatus: ProfileStatus;
  profileType: string;
  referralStatus: ReferralStatus;
  qualifyingStatus: QualifyingStatus;
  referredAt: string;
}

export interface ReferrersDetails {
  profileId: string;
  displayName: string;
  email: string;
  referrerCode: string;
  profileType: string;
  profileStatus: string;
  totalReferred: string;
  referred?: ReferredPerson[];
  qualified: string;
  earnings: string;
  paid: string;
  lastActivityAt: string;
  currency: string;
}

export interface ReferrerDirectory {
  summary: {
    totalReferrers: number;
    activeReferrers: number;
    successfulReferrals: number;
    totalRewardsEarned: number;
    currency: "NGN";
  };
  data: ReferrersDetails[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
export interface ReferrerHistoryRecord {
  id: string;
  referrerId: string;
  person: string;
  date: string;
  status: "Completed" | "Pending";
  qualification: "Qualified" | "Pending";
  earning: number;
}

export interface ReferrersSummary {
  periodEnd: string;
  total: number;
  active: number;
  activeRate: string;
  breakdown: string;
  successful: number;
  successfulEarnings: number;
  totalRewards: number;
  rewardReferrals: number;
}

// export type ReferrersParams = ReferrersFilters & {
//   page?: number;
//   pageSize?: number;
//   sort?: "newest" | "oldest";
//   includeReferred?: boolean;
// };

// TOP REFERRERS

export interface TopReferrerResponse {
  data: TopReferrer[];
  message: string;
}

export interface TopReferrer {
  profileId: string;
  displayName: string;
  email: string;
  profileType: string;
  profileStatus: string;
  totalReferred: number;
  qualified: number;
  earnings: string;
  paid: string;
  lastActivityAt: string; // ISO 8601 date-time
  currency: string;
  referred: ReferredProfile[];
}

export interface ReferredProfile {
  referralId: string;
  profileId: string;
  displayName: string;
  email: string;
  status: string;
  profileType: string;
  referralStatus: string;
  qualifyingStatus: string;
  referredAt: string; // ISO 8601 date-time
}
