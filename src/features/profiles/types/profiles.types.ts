export type VerificationStatus =
  | "Pending"
  | "Approved_Awaiting_Payment"
  | "Active"
  | "Rejected"
  | "Expired";

export type ProfileStatus =
  | "Pending"
  | "Active"
  | "Rejected"
  | "Suspended"
  | "Deleted";

export type ProfileType = "HOST" | "BRAND" | "EVENT_PLANNER" | "INDIVIDUAL";

export type ProfileTab =
  | "pending"
  | "approved"
  | "rejected"
  | "suspended"
  | "deactivated";

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
}

export interface BookingHistoryItem {
  id?: string;
  event: string;
  client: string;
  date: string;
  status: "Completed" | "Pending" | "Cancelled" | "InProgress";
}

export interface AvailabilityInfo {
  status: "Available" | "Unavailable" | "Busy";
  days: string;
  hours: string;
}

export interface VerificationSummaryInfo {
  identityStatus: "Pending" | "Verified" | "Rejected";
  certificatesCount: number;
  backgroundStatus: "Pending" | "Verified" | "Rejected";
}

export type Profile = {
  id: string;
  hosteId: string; // e.g. "HOSTE-1123"
  userId: string;
  profileType: ProfileType;
  categoryRole?: string; // e.g. "Professional Hosté", "Event Assistant"
  profession?: string;
  subLocation?: string; // e.g. "Lagos, Nigeria"
  attributes: Record<string, unknown>;
  attributesVersion: number;
  activationData: Record<string, unknown>;
  displayName: string;
  description: string;
  aboutText?: string;
  phone: string;
  email: string;
  country: string;
  state: string;
  city: string;
  address: string;
  verificationStatus: VerificationStatus;
  status: ProfileStatus;
  suspendedUntil: string | null;
  completedBookingsCount?: number;
  rating?: number;
  reviewsCount?: number;
  recentReviewText?: string;
  avatarBgColor?: string;
  avatarInitial?: string;
  avatarUrl?: string;
  memberSince?: string;
  services?: string[];
  skills?: string[];
  languages?: string[];
  gender?: string;
  category?: string;
  ratePerDay?: number;
  yearsOfExperience?: number;
  experienceList?: ExperienceItem[];
  availability?: AvailabilityInfo;
  bookingHistory?: BookingHistoryItem[];
  verificationSummary?: VerificationSummaryInfo;
  documents?: KycDocumentItem[];
  createdAt: string;
  updatedAt: string;
};

export type ActionType = "approve" | "reject" | "suspend" | "restore" | "ban" | null;

export interface ProfileCounts {
  pending: number;
  approved: number;
  rejected: number;
  suspended: number;
  deactivated: number;
}

export interface ActivityTrailItem {
  id: string;
  date: string;
  user: string;
  action: string;
  note: string;
}

export interface AdminNoteItem {
  id: string;
  author: string;
  role: string;
  text: string;
  date: string;
}

export interface VerificationDocumentInfo {
  idType: string;
  idNumber: string;
  nameOnId: string;
  expiryDate: string;
  ninMaskedNumber?: string;
  photoMatchPercent: number;
  status: "Unverified" | "Verified" | "Pending" | "Rejected";
  idMatchApproved: boolean;
  photoMatchApproved: boolean;
  backgroundStatus: "Pending Report" | "Verified" | "Failed";
  adminNotes: AdminNoteItem[];
  activityTrail: ActivityTrailItem[];
}

export interface UserProfile {
  id: string;
  userId?: string;
  profileType: ProfileType | string;
  displayName: string;
  status: ProfileStatus | string;
  verificationStatus: VerificationStatus | string;
  attributes?: Record<string, unknown>;
}

export interface GetMyProfilesResponse {
  success: boolean;
  data: UserProfile[];
}

export interface ProfileFilterParams {
  skip?: number;
  take?: number;
  status?: string;
  profileType?: string;
  verificationStatus?: string;
  search?: string;
}

export interface ProfilesListResponse {
  items: Profile[];
  total: number;
  skip: number;
  take: number;
}

export interface ProfilesListApiResponse {
  success?: boolean;
  data: {
    items: Record<string, unknown>[];
    total: number;
    skip: number;
    take: number;
  };
}

export interface ProfileCountsApiResponse {
  success?: boolean;
  data: {
    total: number;
    byStatus: {
      PENDING?: number;
      ACTIVE?: number;
      REJECTED?: number;
      SUSPENDED?: number;
      DELETED?: number;
    };
    byProfileType: {
      HOST?: number;
      BRAND?: number;
      EVENT_PLANNER?: number;
    };
  };
}

export interface ReviewActivationPayload {
  action: "APPROVE" | "REJECT";
  rejectionReason?: string;
}

export interface ReviewActivationResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    status: string;
  };
}

export interface SuspendProfilePayload {
  reason: string;
  suspendedUntil?: string | null;
}

export interface RestoreProfilePayload {
  reason: string;
}

export interface SuspendRestoreProfileResponse {
  success: boolean;
  message?: string;
  data: {
    id: string;
    status: string;
    suspendedUntil?: string | null;
    [key: string]: unknown;
  };
}

export interface DeactivateProfilePayload {
  reason: string;
}

export interface DeactivateProfileResponse {
  success: boolean;
  message?: string;
  data: {
    id: string;
    status: string;
    [key: string]: unknown;
  };
}

export interface KycDocumentItem {
  key: "nin" | "idDocumentUrl" | "cacNumber" | "representativeIdDocumentUrl" | string;
  label: string;
  kind: "TEXT" | "FILE";
  value: string | null;
}

export interface PrivateDocumentLinkPayload {
  url: string;
}

export interface PrivateDocumentLinkResponse {
  success: boolean;
  data: {
    url: string;
    expiresAt: string;
  };
  message?: string;
}

