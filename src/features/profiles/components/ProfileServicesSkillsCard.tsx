"use client";

import type { Profile } from "../types/profiles.types";

interface ProfileServicesSkillsCardProps {
  profile: Profile;
}

export function ProfileServicesSkillsCard({
  profile,
}: ProfileServicesSkillsCardProps) {
  const services = profile.services?.length ? profile.services : [];
  const skills = profile.skills?.length ? profile.skills : [];
  const languages = profile.languages?.length ? profile.languages : [];

  return (
    <div className="bg-card rounded-2xl border border-border/80 shadow-soft p-6 space-y-4">
      <h3 className="text-sm font-bold text-foreground tracking-tight">
        Services, Skills &amp; Languages
      </h3>

      {/* Services Row */}
      <div className="flex items-start gap-4">
        <span className="text-xs text-muted-foreground min-w-[75px] pt-1">
          Services:
        </span>
        <div className="flex items-center flex-wrap gap-2">
          {services.length > 0 ? (
            services.map((service) => (
              <span
                key={service}
                className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-muted/60 text-foreground/80 border border-border/60"
              >
                {service}
              </span>
            ))
          ) : (
            <span className="text-xs text-muted-foreground pt-1">Not specified</span>
          )}
        </div>
      </div>

      {/* Skills Row */}
      <div className="flex items-start gap-4">
        <span className="text-xs text-muted-foreground min-w-[75px] pt-1">
          Skills:
        </span>
        <div className="flex items-center flex-wrap gap-2">
          {skills.length > 0 ? (
            skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-muted/60 text-foreground/80 border border-border/60"
              >
                {skill}
              </span>
            ))
          ) : (
            <span className="text-xs text-muted-foreground pt-1">Not specified</span>
          )}
        </div>
      </div>

      {/* Languages Row */}
      {languages.length > 0 && (
        <div className="flex items-start gap-4">
          <span className="text-xs text-muted-foreground min-w-[75px] pt-1">
            Languages:
          </span>
          <div className="flex items-center flex-wrap gap-2">
            {languages.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-muted/60 text-foreground/80 border border-border/60"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
