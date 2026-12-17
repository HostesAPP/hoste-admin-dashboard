import type {
  PayoutStatus,
  ReferralPayoutStatus,
} from "../types/payouts.types";
type earningStatus = "PAID" | "PENDING";
type payoutStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
type status = earningStatus | payoutStatus;
export function PayoutStatusBadge({
  status,
  dot = false,
}: {
  status: status;
  dot?: boolean;
}) {
  const tone =
    status === "PAID"
      ? "bg-success/10 text-success"
      : status === "PENDING"
        ? "bg-primary/10 text-primary"
        : "bg-muted/60 text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[10px] font-semibold ${tone}`}
    >
      {dot && <span className="size-1 rounded-full bg-current" />}
      {status}
    </span>
  );
}
