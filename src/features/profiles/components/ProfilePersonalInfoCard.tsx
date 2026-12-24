"use client";

import type { Profile } from "../types/profiles.types";

interface ProfilePersonalInfoCardProps {
  profile: Profile;
}

export function ProfilePersonalInfoCard({ profile }: ProfilePersonalInfoCardProps) {
  const locationText =
    [profile.city, profile.state, profile.country].filter(Boolean).join(", ") ||
    "—";

  return (
    <div className="bg-card rounded-2xl border border-border/80 shadow-soft p-6 space-y-4">
      <h3 className="text-sm font-bold text-foreground tracking-tight">
        Personal Information
      </h3>

      <div className="grid grid-cols-2 gap-x-8 gap-y-3.5 text-xs">
        {/* Row 1 */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Full Name</span>
          <span className="font-bold text-foreground text-right">{profile.displayName}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Profession</span>
          <span className="text-foreground text-right">
            {profile.profession || profile.categoryRole || "—"}
          </span>
        </div>

        {/* Row 2 */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Email</span>
          <span className="text-foreground text-right truncate">{profile.email || "—"}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Location</span>
          <span className="text-foreground text-right">{locationText}</span>
        </div>

        {/* Row 3 */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Phone</span>
          <span className="text-foreground text-right">{profile.phone || "—"}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Date Joined</span>
          <span className="text-foreground text-right">
            {profile.memberSince || "—"}
          </span>
        </div>

        {/* Row 4: Address & Gender */}
        {profile.address && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Address</span>
            <span className="text-foreground text-right">{profile.address}</span>
          </div>
        )}
        {profile.gender && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Gender</span>
            <span className="text-foreground text-right">{profile.gender}</span>
          </div>
        )}

        {/* Row 5: Rate per day & Category */}
        {profile.ratePerDay !== undefined && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Rate / Day</span>
            <span className="font-semibold text-foreground text-right">
              ₦{profile.ratePerDay.toLocaleString("en-NG")}
            </span>
          </div>
        )}
        {profile.category && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Category</span>
            <span className="text-foreground capitalize text-right">{profile.category}</span>
          </div>
        )}
      </div>
    </div>
  );
}
