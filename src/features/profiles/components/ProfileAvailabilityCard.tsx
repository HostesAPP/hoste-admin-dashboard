"use client";

import type { Profile } from "../types/profiles.types";

interface ProfileAvailabilityCardProps {
  profile: Profile;
}

export function ProfileAvailabilityCard({
  profile,
}: ProfileAvailabilityCardProps) {
  const availability = profile.availability || {
    status: profile.status === "Active" ? "Available" : "Unavailable",
    days: "Not specified",
    hours: "Not specified",
  };

  return (
    <div className="bg-card rounded-2xl border border-border/80 shadow-soft p-6 space-y-3.5">
      <h3 className="text-sm font-bold text-foreground tracking-tight">
        Availability
      </h3>

      <div className="space-y-2.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Availability Status</span>
          <span className="font-semibold text-secondary">
            {availability.status}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <span className="text-muted-foreground shrink-0">Available Days</span>
          <span className="text-foreground text-right">{availability.days}</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Working Hours</span>
          <span className="text-foreground text-right">{availability.hours}</span>
        </div>
      </div>
    </div>
  );
}
