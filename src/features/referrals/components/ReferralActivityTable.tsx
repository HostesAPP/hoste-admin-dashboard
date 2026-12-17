import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ReferralRecord } from "../types/referrals.types";
import { ReferrersDetails } from "../types/referrers.types";

export function ActivityStatus({
  status,
  dot = false,
}: {
  status: string;
  dot?: boolean;
}) {
  const tone = ["QUALIFIED"].includes(status)
    ? "bg-success/10 text-success"
    : ["NOT_QUALIFIED"].includes(status)
      ? "bg-destructive/10 text-destructive"
      : "bg-primary/10 text-primary";
  return (
    <span
      className={`inline-flex min-w-16 items-center justify-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold ${tone}`}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {status}
    </span>
  );
}

export function ReferralActivityTable({
  rows,
  promoters,
  selected,
  onToggle,
  onSelectPage,
  onView,
}: {
  rows: ReferralRecord[];
  promoters: ReferrersDetails[];
  selected: string[];
  onToggle: (id: string) => void;
  onSelectPage: (checked: boolean) => void;
  onView: (row: ReferralRecord) => void;
}) {
  const selectedOnPage = rows.filter((row) => selected.includes(row.id)).length;
  return (
    <Table className="table-fixed text-[10px]">
      <TableHeader className="bg-muted/30">
        <TableRow>
          <TableHead className="w-9">
            <Checkbox
              aria-label="Select all referrals on this page"
              checked={rows.length > 0 && selectedOnPage === rows.length}
              disabled={rows.length === 0}
              ref={(node) => {
                if (node)
                  node.indeterminate =
                    selectedOnPage > 0 && selectedOnPage < rows.length;
              }}
              onCheckedChange={onSelectPage}
            />
          </TableHead>
          {[
            ["Referral ID", "w-24"],
            ["Referrer", "w-[17%]"],
            ["Type", "w-20"],
            ["Code", "w-[12%]"],
            ["Referred User", "w-[16%]"],
            ["Qualification", "w-24"],
            ["Reward", "w-16"],
            ["Payout", "w-20"],
            ["Action", "w-16"],
          ].map(([label, width]) => (
            <TableHead
              key={label}
              className={`${width} h-9 text-[9px] font-semibold uppercase text-muted-foreground`}
            >
              {label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => {
          const promoter = promoters.find(
            (item) => item.profileId === row.referrer.profileId,
          );
          const isSelected = selected.includes(row.id);
          const flagged = row.status === "CANCELLED";
          return (
            <TableRow
              key={row.id}
              className={`h-[62px] ${flagged ? "bg-destructive/5 hover:bg-destructive/10" : isSelected ? "bg-primary/5 hover:bg-primary/10" : "hover:bg-muted/20"}`}
            >
              <TableCell
                className={
                  isSelected
                    ? "border-l-[3px] border-l-primary"
                    : "border-l-[3px] border-l-transparent"
                }
              >
                <Checkbox
                  aria-label={`Select ${row.id}`}
                  checked={isSelected}
                  onCheckedChange={() => onToggle(row.id)}
                />
              </TableCell>
              <TableCell
                className={`font-semibold ${flagged ? "text-destructive" : isSelected ? "text-primary" : ""}`}
              >
                {row.id}
              </TableCell>
              <TableCell>
                <div className="flex min-w-0 items-center gap-2">
                  <Avatar className="size-7 shrink-0">
                    <AvatarFallback
                      className={`text-[9px] font-semibold ${flagged ? "bg-destructive/15 text-destructive" : "bg-muted text-muted-foreground"}`}
                    >
                      {promoter?.displayName
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p
                      className="truncate font-semibold"
                      title={promoter?.displayName}
                    >
                      {promoter?.displayName ?? "—"}
                    </p>
                    <p
                      title={promoter?.profileStatus ?? promoter?.email}
                      className={`truncate text-[9px] ${flagged ? "text-destructive" : "text-muted-foreground"}`}
                    >
                      {promoter?.profileStatus ?? promoter?.email}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <span
                  className={`rounded-full border border-border px-2 py-0.5 text-[9px] ${promoter?.profileType === "Brand" ? "border-primary/10 bg-primary/5 text-primary" : "bg-muted/20 text-muted-foreground"}`}
                >
                  {promoter?.profileType ?? "—"}
                </span>
              </TableCell>
              <TableCell
                className="truncate font-medium"
                title={promoter?.referrerCode}
              >
                {promoter?.referrerCode ?? "—"}
              </TableCell>
              <TableCell>
                <p
                  className="truncate font-semibold"
                  title={row.referred.displayName}
                >
                  {row.referred.displayName}
                </p>
                <p className="mt-0.5 text-[9px] text-muted-foreground">
                  {row.referred.profileType} ·{" "}
                  {row.updatedAt
                    ? new Date(row.updatedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      })
                    : "-"}
                </p>
              </TableCell>
              <TableCell>
                <ActivityStatus
                  status={row.qualifyingStatus}
                  dot={row.qualifyingStatus !== "NOT_QUALIFIED"}
                />
              </TableCell>
              <TableCell className="font-semibold text-success">
                {row.reward === null ? (
                  <span className="font-normal text-muted-foreground">—</span>
                ) : (
                  `₦${row.reward.amount.toLocaleString()}`
                )}
              </TableCell>
              <TableCell>
                {row.payout ? (
                  <ActivityStatus status={row.payout.status} />
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              <TableCell>
                <Button
                  size="xs"
                  variant={isSelected ? "default" : "outline"}
                  onClick={() => onView(row)}
                  aria-label={`View ${row.id}`}
                  className="text-[10px]"
                >
                  View
                </Button>
              </TableCell>
            </TableRow>
          );
        })}
        {rows.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={10}
              className="py-16 text-center text-xs text-muted-foreground"
            >
              No referrals match your filters.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}

export function ReferralActivityDetails({
  referral,
  onClose,
}: {
  referral: ReferralRecord | null;
  onClose: () => void;
}) {
  const promoter = referral?.referrer;
  return (
    <Dialog
      open={referral !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Referral Details</DialogTitle>
          <DialogDescription>{referral?.id}</DialogDescription>
        </DialogHeader>
        {referral && (
          <dl className="space-y-3 text-xs">
            {[
              ["Referrer", promoter?.displayName],
              ["Email", promoter?.email || "—"],
              ["Type", promoter?.profileType],
              ["Referral code", promoter?.status ?? "—"],
              ["Referred user", referral.referred.displayName],
              ["User type", referral.referred.profileType],
              ["Registered", referral.createdAt],
              ["Qualification", referral.qualifyingStatus],
              [
                "Reward",
                referral.reward.amount === null
                  ? "—"
                  : `₦${referral.reward.amount.toLocaleString()}`,
              ],
              ["Payout", referral.payout.status ?? "—"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-border pb-2"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right font-medium">{value ?? "—"}</dd>
              </div>
            ))}
          </dl>
        )}
      </DialogContent>
    </Dialog>
  );
}
