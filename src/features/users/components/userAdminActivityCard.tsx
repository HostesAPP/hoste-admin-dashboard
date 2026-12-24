"use client";

import type { User } from "../types/users.types";

interface UserAdminActivityCardProps {
  user: User;
}

export function UserAdminActivityCard({ user }: UserAdminActivityCardProps) {
  const activity = user.adminActivity;
  const formatCount = (val?: number) =>
    typeof val === "number" ? val.toLocaleString() : "—";

  return (
    <div className="bg-card rounded-xl border border-border/80 p-5 shadow-xs flex flex-col justify-between h-full">
      <div>
        <h3 className="text-sm font-bold text-foreground mb-4">
          Administrative Activity
        </h3>

        <div className="space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Profiles Reviewed</span>
            <span className="text-base sm:text-lg font-bold text-foreground">
              {formatCount(activity?.profilesReviewed)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Users Managed</span>
            <span className="text-base sm:text-lg font-bold text-foreground">
              {formatCount(activity?.usersManaged)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Bookings Managed</span>
            <span className="text-base sm:text-lg font-bold text-foreground">
              {formatCount(activity?.bookingsManaged)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Reports Generated</span>
            <span className="text-base sm:text-lg font-bold text-foreground">
              {formatCount(activity?.reportsGenerated)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
