import { ReferralStatus } from "../types/referrals.types";
export function RewardStatusBadge({ status }: { status: ReferralStatus }) {
  const tone =
    status === "PENDING"
      ? "bg-primary/10 text-primary"
      : status === "CANCELLED"
        ? "bg-destructive/10 text-destructive"
        : "bg-success/10 text-success";
  return (
    <span
      className={`inline-flex rounded px-2 py-0.5 text-[9px] font-semibold ${tone}`}
    >
      {status}
    </span>
  );
}
