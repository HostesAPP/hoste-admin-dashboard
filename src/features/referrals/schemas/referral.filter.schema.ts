import { z } from "zod";

export const referralFilterSchema = z.object({
  search: z.string(),
  payoutStatus: z.enum([
    "ALL",
    "PENDING",
    "QUALIFIED",
    "PAID",
    "EXPIRED",
    "CANCELLED",
  ]),
  referralStatus: z.enum([
    "ALL",
    "PENDING",
    "PROCESSING",
    "COMPLETED",
    "FAILED",
  ]),
  dateFrom: z.string(),
  dateTo: z.string(),
});
export type ReferralFilters = z.infer<typeof referralFilterSchema>;
// export type ReferralParams = Partial<ReferralFilters>;
export type ReferralParams = Partial<ReferralFilters> & {
  page?: number;
  pageSize?: number;
  referrerProfileId?: string;
  referredProfileId?: string;
};
export const REFERRAL_FILTER_DEFAULTS: ReferralFilters = {
  search: "",
  payoutStatus: "ALL",
  referralStatus: "ALL",
  dateFrom: "",
  dateTo: "",
};
