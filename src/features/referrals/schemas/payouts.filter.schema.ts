import { z } from "zod";

export const payoutsFilterSchema = z.object({
  referrerProfileId: z.string(),
  search: z.string(),
  payoutStatus: z.enum(["ALL", "PENDING", "PROCESSING", "COMPLETED", "FAILED"]),
  dateFrom: z.string(),
  dateTo: z.string(),
  referrerStatus: z.enum([
    "All",
    "Active Referrers",
    "Inactive Referrers",
    "Suspended Referrers",
  ]),
  sort: z.enum(["newest", "oldest"]),
});
export type PayoutsFilters = z.infer<typeof payoutsFilterSchema>;
export type PayoutsParams = Partial<PayoutsFilters>;
export const PAYOUT_FILTER_DEFAULTS: PayoutsFilters = {
  referrerProfileId: "",
  search: "",
  payoutStatus: "ALL",
  dateFrom: "",
  dateTo: "",
  referrerStatus: "All",
  sort: "newest",
};
