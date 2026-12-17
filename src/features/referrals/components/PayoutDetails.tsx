"use client";

import { Ref, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type {
  DirectoryReferrer,
  ReferredPerson,
  ReferrersDetails,
} from "../types/referrers.types";
import type {
  ReferralPayout,
  PayoutEvent,
  PayoutRewardRecord,
} from "../types/payouts.types";
import { ReferrerDetails } from "./ReferrerDetails";
import { formatPayoutDate } from "../payouts.format";
import { PayoutStatusBadge } from "./PayoutStatusBadge";
import { ReferrerStatusBadge } from "./ReferrersControls";

function PayoutRewardsTable({ rows }: { rows: ReferredPerson[] }) {
  return (
    <Table className="text-[11px]">
      <TableHeader className="bg-muted/30">
        <TableRow>
          {[
            "Referral ID",
            "Referred User",
            "Qualification",
            "Reward",
            "Status",
          ].map((label) => (
            <TableHead
              key={label}
              className="h-9 text-[9px] font-semibold uppercase text-muted-foreground"
            >
              {label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.referralId} className="h-10">
            <TableCell>{row.referralId}</TableCell>
            <TableCell>{row.displayName}</TableCell>
            <TableCell>{row.qualifyingStatus}</TableCell>
            <TableCell className="font-semibold">₦1000</TableCell>
            <TableCell>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-[9px] font-semibold text-success">
                {row.referralStatus}
              </span>
            </TableCell>
          </TableRow>
        ))}
        {rows.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={5}
              className="py-10 text-center text-muted-foreground"
            >
              No reward breakdown available.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}

export function PayoutDetails({
  payout,
  referrer,
  // timeline,
  audit,
  onBack,
}: {
  payout: ReferralPayout;
  referrer?: ReferrersDetails;
  // timeline: PayoutEvent[];
  audit?: PayoutEvent[];
  onBack: () => void;
}) {
  const [modal, setModal] = useState<"receipt" | "rewards" | null>(null);
  const [viewingReferrer, setViewingReferrer] = useState(false);
  const history = referrer?.referred ?? [];
  const auditEvents = (audit ?? []).filter(
    (event) => event.payoutId === payout.referralId,
  );
  // const onViewingReferrer =
  const amount = `₦${payout.amount.toLocaleString()}`;
  const canViewReceipt =
    payout.payoutStatus === "COMPLETED" && payout.paidAt !== null;
  const summaryFields = [
    ["PAYOUT ID", payout.referralId],
    ["REFERRER", payout.referrer?.displayName ?? "—"],
    ["REFERRAL CODE", referrer?.referrerCode ?? "—"],
    ["PAYOUT AMOUNT", amount],
    ["REWARDS INCLUDED", `${referrer?.qualified} rewards`],
    ["CURRENCY", payout.currency],
  ];
  const downloadReceipt = () => {
    const text = [
      "HOSTE REFERRAL PAYOUT RECEIPT",
      `Payout ID: ${payout.referralId}`,
      `Referrer: ${payout.referrer?.displayName ?? "—"}`,
      `Referral code: ${referrer?.referrerCode ?? "—"}`,
      `Amount: ${payout.currency} ${payout.amount.toLocaleString()}`,
      `Rewards included: ${referrer?.qualified}`,
      `Status: ${payout.payoutStatus}`,
      `Transaction reference: ${payout.transferReference ?? "—"}`,
      `Payment date: ${formatPayoutDate(payout.paidAt, true)}`,
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${payout.referralId}-receipt.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (viewingReferrer && referrer) {
    return (
      <ReferrerDetails
        referrer={referrer}
        history={history}
        onBack={() => setViewingReferrer(false)}
        backLabel="Back to Payout Details"
      />
    );
  }

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground">
            Referrals / Referral Payouts / Payout Details
          </p>
          <h1 className="mt-1 text-2xl font-bold">Payout Details</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            View the complete information and settlement status for this
            referral payout.
          </p>
        </div>
        <Button variant="outline" className="text-xs" onClick={onBack}>
          <ArrowLeft className="size-3.5" />
          Back to Payouts
        </Button>
      </header>
      <section className="flex items-center justify-between rounded-lg border border-border bg-card p-5">
        <div>
          <h2 className="text-lg font-bold">Payout #{payout.amount}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Created {formatPayoutDate(payout.createdAt, true)}
          </p>
        </div>
        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="text-2xl font-bold">{amount}</p>
            <p className="text-[11px] text-muted-foreground">
              {referrer?.qualified} rewards included
            </p>
          </div>
          <PayoutStatusBadge status={payout.payoutStatus} dot />
        </div>
      </section>
      <div className="grid grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-5">
        <div className="min-w-0 space-y-5">
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="border-b border-border pb-3 text-sm font-bold">
              Payout Summary
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
              {summaryFields.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[10px] text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 text-xs font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-bold">Reward Breakdown</h2>
            <p className="mb-4 mt-1 text-xs text-muted-foreground">
              Referral rewards included in this payout.
            </p>
            <PayoutRewardsTable rows={history.slice(0, 4)} />
            <div className="mt-3 flex items-center justify-between gap-2 text-[10px]">
              <span className="text-muted-foreground">
                {referrer?.qualified} rewards included · Total {amount}
              </span>
              <button
                type="button"
                className="flex items-center gap-1 font-semibold text-primary"
                onClick={() => setModal("rewards")}
              >
                View all rewards <ArrowRight className="size-3" />
              </button>
            </div>
          </section>
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-bold">Activity & Audit Trail</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Track important events and administrative activity related to this
              payout.
            </p>
            <ol className="mt-4 space-y-3">
              {auditEvents.map((event) => (
                <li
                  key={event.id}
                  className="flex items-start justify-between gap-4 text-[11px]"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`size-1.5 shrink-0 rounded-full ${event.completed ? "bg-success" : "bg-muted-foreground/50"}`}
                    />
                    <span
                      className={
                        event.completed
                          ? "font-semibold"
                          : "text-muted-foreground"
                      }
                    >
                      {event.label}
                    </span>
                    <span className="rounded bg-muted/60 px-1.5 py-0.5 text-[9px] text-muted-foreground">
                      {event.actor}
                    </span>
                  </span>
                  <time
                    className="shrink-0 text-[10px] text-muted-foreground"
                    dateTime={event.date}
                  >
                    {formatPayoutDate(event.date, true)}
                  </time>
                </li>
              ))}
            </ol>
            {auditEvents.length === 0 && (
              <p className="mt-4 text-xs text-muted-foreground">
                No audit events available.
              </p>
            )}
            <Link
              href="/audit-logs"
              className="mt-5 flex items-center gap-1 border-t border-border pt-3 text-xs font-semibold text-primary"
            >
              View Full Audit Log <ArrowRight className="size-3" />
            </Link>
          </section>
        </div>
        <div className="min-w-0 space-y-5">
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-bold">Referrer</h2>
            <div className="mt-4 flex items-center gap-3">
              <Avatar className="size-10">
                <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                  {referrer?.displayName
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("") ?? "—"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xs font-bold">
                  {referrer?.displayName ?? "—"}
                </h3>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Referral Code: {referrer?.referrerCode ?? "—"}
                </p>
              </div>
            </div>
            <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
              Account Status:{" "}
              {referrer && (
                <ReferrerStatusBadge status={referrer.profileStatus} />
              )}
            </p>
            <button
              type="button"
              disabled={!referrer}
              className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary disabled:opacity-50"
              onClick={() => setViewingReferrer(true)}
            >
              View Referrer Details <ArrowRight className="size-3" />
            </button>
          </section>
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-bold">Payout Timeline</h2>
            <ol className="mt-4 space-y-5">
              <li className="flex gap-3">
                {payout.createdAt ? (
                  <CheckCircle2 className="size-4 shrink-0 text-success" />
                ) : (
                  <CircleDot className="size-4 shrink-0 text-primary" />
                )}
                <div>
                  <p className="text-xs font-semibold capitalize">
                    payout created
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {payout.createdAt}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                {payout.processedAt ? (
                  <CheckCircle2 className="size-4 shrink-0 text-success" />
                ) : (
                  <CircleDot className="size-4 shrink-0 text-primary" />
                )}
                <div>
                  <p className="text-xs font-semibold capitalize">
                    payout processing
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {payout.processedAt}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                {payout.paidAt ? (
                  <CheckCircle2 className="size-4 shrink-0 text-success" />
                ) : (
                  <CircleDot className="size-4 shrink-0 text-primary" />
                )}
                <div>
                  <p className="text-xs font-semibold capitalize">
                    payout completed
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {payout.paidAt}
                  </p>
                </div>
              </li>
            </ol>
          </section>
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-sm font-bold">Transaction Information</h2>
            <dl className="mt-4 space-y-3">
              {[
                ["TRANSACTION REFERENCE", payout.transferReference ?? "—"],
                ["PAYMENT STATUS", payout.payoutStatus],
                ["PAYMENT DATE", formatPayoutDate(payout.paidAt, true)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border-b border-border pb-2 last:border-0"
                >
                  <dt className="text-[10px] text-muted-foreground">{label}</dt>
                  <dd
                    className={`mt-1 text-xs font-semibold ${label === "PAYMENT STATUS" && payout.payoutStatus === "COMPLETED" ? "text-success" : ""}`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
      <footer className="flex justify-end gap-3 border-t border-border pt-4">
        <Button
          variant="outline"
          className="text-xs"
          aria-label="Return to Payout Records"
          onClick={onBack}
        >
          Back to Payouts
        </Button>
        <Button
          className="text-xs"
          disabled={!canViewReceipt}
          title={
            canViewReceipt
              ? "View payout receipt"
              : "Receipt available after payment"
          }
          onClick={() => setModal("receipt")}
        >
          <Download className="size-3.5" />
          View Receipt
        </Button>
      </footer>
      <Dialog
        open={modal !== null}
        onOpenChange={(open) => {
          if (!open) setModal(null);
        }}
      >
        <DialogContent
          className={modal === "rewards" ? "sm:max-w-3xl" : "sm:max-w-lg"}
        >
          <DialogHeader>
            <DialogTitle>
              {modal === "rewards" ? "Rewards Included" : "Payout Receipt"}
            </DialogTitle>
            <DialogDescription>
              {payout.referred.displayName} · {referrer?.displayName ?? "—"}
            </DialogDescription>
          </DialogHeader>
          {modal === "rewards" ? (
            <>
              <PayoutRewardsTable rows={history} />
              <p className="text-xs text-muted-foreground">
                Showing {referrer?.qualified} of {referrer?.totalReferred}{" "}
                rewards.
              </p>
            </>
          ) : (
            <>
              <dl className="space-y-3 text-xs">
                {[
                  ...summaryFields,
                  ["TRANSACTION REFERENCE", payout.transferReference ?? "—"],
                  ["PAYMENT STATUS", payout.payoutStatus],
                  ["PAYMENT DATE", formatPayoutDate(payout.paidAt, true)],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 border-b border-border pb-2"
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <Button
                onClick={downloadReceipt}
                className="justify-self-end text-xs"
              >
                <Download className="size-4" />
                Download Receipt
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
