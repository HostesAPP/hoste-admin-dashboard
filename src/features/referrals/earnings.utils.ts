import type { EarningsFilters } from "./schemas/earnings.schema";
import { referralInDateRange } from "./referrals.date.utils";
import type { ReferralEarning } from "./types/earnings.types";
import type { DirectoryReferrer } from "./types/referrers.types";

export function earningInRange(date: string, dateFrom: string, dateTo: string) {
  return referralInDateRange(date, dateFrom, dateTo);
}
