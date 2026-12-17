import { z } from "zod";

export const referrersFilterSchema = z.object({
  search: z.string(),
  status: z.enum(["ALL", "Active", "Inactive", "Suspended"]),
  dateFrom: z.string(),
  dateTo: z.string(),
});
export type ReferrersFilters = z.infer<typeof referrersFilterSchema>;

export type ReferrersParams = Partial<ReferrersFilters> & {
  page?: number;
  pageSize?: number;
  sort?: "newest" | "oldest";
  includeReferred?: boolean;
};
export const REFERRERS_FILTER_DEFAULTS: ReferrersFilters = {
  search: "",
  status: "ALL",
  dateFrom: "",
  dateTo: "",
};

export const REFERRER_RANGES = [
  { value: "ALL", label: "All Time" },
  { value: "30", label: "Last 30 Days" },
  { value: "7", label: "Last 7 Days" },
  { value: "1", label: "Today" },
];
