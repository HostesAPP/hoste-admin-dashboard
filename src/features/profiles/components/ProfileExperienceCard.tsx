"use client";

import type { Profile } from "../types/profiles.types";

interface ProfileExperienceCardProps {
  profile: Profile;
}

export function ProfileExperienceCard({ profile }: ProfileExperienceCardProps) {
  const experienceList = profile.experienceList?.length ? profile.experienceList : [];

  return (
    <div className="bg-card rounded-2xl border border-border/80 shadow-soft p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground tracking-tight">
          Experience
        </h3>
        {profile.yearsOfExperience !== undefined && (
          <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
            {profile.yearsOfExperience}{" "}
            {profile.yearsOfExperience === 1 ? "year" : "years"}
          </span>
        )}
      </div>

      {experienceList.length > 0 ? (
        <div className="relative pl-6 space-y-5">
          {/* Continuous timeline line */}
          <div className="absolute left-2.5 top-2 bottom-3 w-px bg-border/80" />

          {experienceList.map((item, idx) => (
            <div key={idx} className="relative flex flex-col gap-0.5">
              {/* Dot on line */}
              <span className="absolute -left-6 top-1.5 w-2 h-2 rounded-full bg-muted-foreground/50 ring-4 ring-card" />

              <span className="text-xs font-bold text-foreground">
                {item.role} — {item.company}
              </span>
              <span className="text-xs text-muted-foreground">{item.period}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          {profile.yearsOfExperience !== undefined
            ? `${profile.yearsOfExperience} years of experience reported. Detailed work history has not been provided.`
            : "No experience details provided."}
        </p>
      )}
    </div>
  );
}
