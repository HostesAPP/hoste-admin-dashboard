"use client";

import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Profile, ActionType } from "../types/profiles.types";
import Image from "next/image";

interface ProfileSummaryCardProps {
  profile: Profile;
  onOpenActionModal: (type: ActionType, profile: Profile) => void;
  canManage?: boolean;
}

export function ProfileSummaryCard({
  profile,
  onOpenActionModal,
  canManage = true,
}: ProfileSummaryCardProps) {
  const isVerificationPending = profile.verificationStatus === "Pending";
  const locationText =
    profile.subLocation ||
    [profile.city, profile.state, profile.country].filter(Boolean).join(", ") ||
    "Not specified";

  return (
    <div className="bg-card rounded-2xl border border-border/80 shadow-soft p-6">
      <div className="flex items-center justify-between gap-6">
        {/* Avatar + Main Details */}
        <div className="flex items-center gap-5">
          {/* Circular Avatar */}
          <div className="w-16 h-16 rounded-full bg-muted/70 border border-border/60 flex items-center justify-center text-muted-foreground shrink-0 overflow-hidden">
            {profile.avatarUrl ? (
              <Image
                src={profile.avatarUrl}
                alt={profile.displayName}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-9 h-9 text-muted-foreground/70" />
            )}
          </div>

          {/* Name, Role & Location */}
          <div className="flex flex-col gap-1 min-w-[200px]">
            <div className="text-sm font-bold text-foreground">
              Name: <span className="font-semibold">{profile.displayName}</span>
            </div>
            <div className="text-xs text-muted-foreground">
              Role: {profile.categoryRole || "Professional Hosté"}
            </div>
            <div className="text-xs text-muted-foreground">
              Location: {locationText}
            </div>
          </div>

          {/* Member since, Account Status & Verification */}
          <div className="flex flex-col gap-1 pl-6 border-l border-border/40">
            <div className="text-xs text-muted-foreground">
              Member since:{" "}
              <strong className="text-foreground font-semibold">
                {profile.memberSince || "—"}
              </strong>
            </div>
            <div className="text-xs text-muted-foreground">
              Account status:{" "}
              <span
                className={
                  profile.status === "Pending"
                    ? "text-primary font-semibold"
                    : profile.status === "Active"
                    ? "text-secondary font-semibold"
                    : profile.status === "Suspended"
                    ? "text-amber-600 dark:text-amber-400 font-semibold"
                    : "text-destructive font-semibold"
                }
              >
                {profile.status === "Pending"
                  ? "Pending Approval"
                  : profile.status === "Active"
                  ? "Active"
                  : profile.status}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">
              Verification:{" "}
              <span
                className={
                  profile.verificationStatus === "Active"
                    ? "text-secondary font-semibold"
                    : profile.verificationStatus === "Rejected"
                    ? "text-destructive font-semibold"
                    : "text-primary font-semibold"
                }
              >
                {profile.verificationStatus === "Active"
                  ? "Verified"
                  : profile.verificationStatus === "Approved_Awaiting_Payment"
                  ? "Awaiting Payment"
                  : profile.verificationStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          {!canManage ? (
            <span className="text-xs font-medium text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-lg border border-border/60">
              View Only
            </span>
          ) : (
            <>
              {(profile.status === "Pending" || isVerificationPending) && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onOpenActionModal("reject", profile)}
                    className="h-9 px-5 text-xs font-semibold rounded-lg border-destructive/40 text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                  >
                    Reject
                  </Button>

                  <Button
                    type="button"
                    onClick={() => onOpenActionModal("approve", profile)}
                    className="h-9 px-5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs cursor-pointer"
                  >
                    Approve Profile
                  </Button>
                </>
              )}

              {profile.status === "Suspended" ||
              profile.status === "Deleted" ||
              profile.status === "Rejected" ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenActionModal("restore", profile)}
                  className="h-9 px-5 text-xs font-semibold rounded-lg border-border/80 text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  Restore Account
                </Button>
              ) : profile.status === "Active" ? (
                <Button
                  type="button"
                  variant={isVerificationPending ? "outline" : "default"}
                  onClick={() => onOpenActionModal("suspend", profile)}
                  className={
                    isVerificationPending
                      ? "h-9 px-5 text-xs font-semibold rounded-lg border-border/80 text-foreground hover:bg-muted transition-colors cursor-pointer"
                      : "h-9 px-5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs cursor-pointer"
                  }
                >
                  Suspend Account
                </Button>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
