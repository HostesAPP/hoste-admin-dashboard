"use client";

import { Check, X } from "lucide-react";
import type { User } from "../types/users.types";

interface UserPermissionsCardProps {
  user: User;
  onManagePermissions?: () => void;
}

export function UserPermissionsCard({
  user,
  onManagePermissions,
}: UserPermissionsCardProps) {
  const permissions = user.permissions || [];
  const roleTitle = user.roleSubtitle || user.type;

  return (
    <div className="bg-card rounded-xl border border-border/80 p-5 shadow-xs flex flex-col justify-between h-full">
      <div>
        <h3 className="text-sm font-bold text-foreground mb-4">Role & Permissions</h3>

        {/* Role row */}
        <div className="flex items-center justify-between text-xs pb-2.5 border-b border-border/50">
          <span className="text-muted-foreground">Role</span>
          <span className="font-bold text-foreground">{roleTitle}</span>
        </div>

        {/* Permissions list */}
        {permissions.length === 0 ? (
          <p className="text-xs text-muted-foreground py-6 text-center">
            No detailed permissions returned for this user.
          </p>
        ) : (
          <div className="space-y-2 text-xs pt-2.5">
            {permissions.map((perm) => (
              <div
                key={perm.id}
                className="flex items-center justify-between text-foreground"
              >
                <span className="font-normal text-xs">{perm.name}</span>
                {perm.granted ? (
                  <Check className="w-3.5 h-3.5 text-success stroke-[2.5]" />
                ) : (
                  <X className="w-3.5 h-3.5 text-muted-foreground stroke-[2.5]" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom link */}
      {onManagePermissions && (
        <div className="pt-3 border-t border-border/50 mt-3 text-right">
          <button
            type="button"
            onClick={onManagePermissions}
            className="text-xs font-semibold text-foreground hover:text-primary transition-colors cursor-pointer inline-flex items-center gap-1"
          >
            <span>View / Manage Permissions</span>
            <span>→</span>
          </button>
        </div>
      )}
    </div>
  );
}
