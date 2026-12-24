import type { Profile } from "../types/profiles.types";

interface ProfileAboutCardProps {
  profile: Profile;
}

export function ProfileAboutCard({ profile }: ProfileAboutCardProps) {
  return (
    <div className="bg-card rounded-2xl border border-border/80 shadow-soft p-6 space-y-3">
      <h3 className="text-sm font-bold text-foreground tracking-tight">About</h3>

      <p className="text-xs text-muted-foreground leading-relaxed">
        {profile.aboutText ||
          profile.description ||
          "No bio or description provided yet."}
      </p>
    </div>
  );
}
