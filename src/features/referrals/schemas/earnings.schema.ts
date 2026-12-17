import { z } from "zod";

export const earningsFilterSchema = z.object({
  earningStatus: z.enum(["ALL", "PAID", "PENDING"]),
  dateFrom: z.string(),
  dateTo: z.string(),
  sort: z.enum(["newest", "oldest"]),
});
export type EarningsFilters = z.infer<typeof earningsFilterSchema>;
export type EarningsParams = Partial<EarningsFilters> & {
  search?: string;
  page?: number;
  pageSize?: number;
  referrerProfileId?: string;
};
export const EARNINGS_FILTER_DEFAULTS: EarningsFilters = {
  earningStatus: "ALL",
  dateFrom: "",
  dateTo: "",
  sort: "newest",
};

export const referralConfigurationSchema = z.object({
  rewardAmount: z
    .number()
    .finite()
    .int()
    .positive("Enter a reward greater than zero."),
  minimumPayout: z
    .number()
    .finite()
    .int()
    .nonnegative("Minimum payout cannot be negative."),
  requireAccount: z.boolean(),
  requireQualifyingAction: z.boolean(),
  requireApproval: z.boolean(),
  allowRetry: z.boolean(),
  notifyRewardApproved: z.boolean(),
  notifyPayoutCompleted: z.boolean(),
  notifyPayoutFailed: z.boolean(),
});
