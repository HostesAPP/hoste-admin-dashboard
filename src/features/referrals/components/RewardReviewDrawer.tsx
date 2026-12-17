"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ReferralRecord } from "../types/referrals.types";
import { RewardStatusBadge } from "./RewardStatusBadge";

function formatDate(value?: string) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  });
}

function formatAmount(value: string) {
  const amount = Number(value);

  return Number.isFinite(amount) ? amount.toLocaleString() : value;
}

export function RewardReviewDrawer({
  referral,
  onClose,
}: {
  referral: ReferralRecord;
  onClose: () => void;
}) {
  const referrer = referral.referrer;
  const referred = referral.referred;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="left-auto right-0 top-0 flex h-dvh w-[400px] max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none p-0 sm:max-w-none">
        <DialogHeader className="border-b border-border p-5 pr-12">
          <DialogTitle className="text-base font-bold">
            {referral.status === "PENDING"
              ? "Review Referral"
              : "Referral Details"}
          </DialogTitle>
          <DialogDescription className="text-[11px]">
            Review the referral and qualification details.
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 text-[11px]">
          <div className="grid grid-cols-[1fr_1.3fr] rounded-md border border-border bg-muted/30 p-3">
            <div>
              <p className="text-[9px] font-semibold text-muted-foreground">
                REWARD AMOUNT
              </p>
              <p className="mt-1 text-xl font-bold text-primary">
                ₦{formatAmount(referral.reward.amount)}
              </p>
            </div>

            <div className="border-l border-border pl-3">
              <p className="mb-1 text-[9px] font-semibold text-muted-foreground">
                STATUS
              </p>
              <RewardStatusBadge status={referral.status} />
              <p className="mt-1 text-[9px] text-muted-foreground">
                Generated: {formatDate(referral.createdAt)}
              </p>
            </div>
          </div>

          <section>
            <h3 className="mb-2 text-[9px] font-semibold text-muted-foreground">
              PARTICIPANTS
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {[
                {
                  label: "REFERRER",
                  name: referrer?.displayName ?? "—",
                  detail: `Profile: ${referrer?.profileType ?? "—"}`,
                  active: referrer?.status === "ACTIVE",
                },
                {
                  label: "REFERRED USER",
                  name: referred?.displayName ?? "—",
                  detail: referred?.email || "—",
                  active: referred?.status === "ACTIVE",
                },
              ].map((participant) => (
                <div
                  key={participant.label}
                  className="min-w-0 rounded-md border border-border p-3"
                >
                  <p className="text-[8px] text-muted-foreground">
                    {participant.label}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <Avatar className="size-6">
                      <AvatarFallback className="bg-primary/10 text-[8px] text-primary">
                        {participant.name
                          .split(" ")
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p
                        className="truncate text-[10px] font-semibold"
                        title={participant.name}
                      >
                        {participant.name}
                      </p>

                      <p
                        className="truncate text-[8px] text-muted-foreground"
                        title={participant.detail}
                      >
                        {participant.detail}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-2 text-[9px] ${
                      participant.active
                        ? "text-success"
                        : "text-muted-foreground"
                    }`}
                  >
                    {participant.active ? "● Active User" : "Inactive User"}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-[9px] font-semibold text-muted-foreground">
              REFERRAL DETAILS
            </h3>

            <dl className="space-y-2 rounded-md border border-border p-3">
              {[
                ["Referrer Profile", referrer?.profileType ?? "—"],
                ["Referral ID", referral.id],
                ["Referral Date", formatDate(referral.createdAt)],
                ["Referral Status", referral.status],
                ["Qualification Status", referral.qualifyingStatus],
                ["Last Updated", formatDate(referral.updatedAt)],
                ["Reward Amount", `₦${formatAmount(referral.reward.amount)}`],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-3 border-b border-border/40 pb-1 last:border-0"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd
                    className={`text-right text-[10px] font-semibold ${
                      label === "Reward Amount" ? "text-primary" : ""
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h3 className="mb-2 text-[9px] font-semibold text-muted-foreground">
              QUALIFICATION CHECK
            </h3>

            <div
              className={`flex gap-2 rounded-md border p-3 ${
                referral.qualifyingStatus === "QUALIFYING_ENGAGEMENT_COMPLETED"
                  ? "border-success/15 bg-success/10 text-success"
                  : "border-yellow/20 bg-yellow/10 text-warning"
              }`}
            >
              <div>
                <p className="text-[10px] font-semibold">
                  {referral.qualifyingStatus ===
                  "QUALIFYING_ENGAGEMENT_COMPLETED"
                    ? "Qualification Met"
                    : "Qualification Pending"}
                </p>

                <p className="text-[9px]">{referral.qualifyingStatus}</p>
              </div>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
