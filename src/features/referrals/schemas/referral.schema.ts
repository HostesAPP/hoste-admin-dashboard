import { z } from "zod";

export const referralReviewSchema = z.object({
  note: z.string(),
});

export type ReferralReviewValues = z.infer<typeof referralReviewSchema>;
