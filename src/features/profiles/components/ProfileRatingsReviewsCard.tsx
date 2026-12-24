"use client";

import { Star } from "lucide-react";
import type { Profile } from "../types/profiles.types";

interface ProfileRatingsReviewsCardProps {
  profile: Profile;
}

export function ProfileRatingsReviewsCard({
  profile,
}: ProfileRatingsReviewsCardProps) {
  const hasRating = typeof profile.rating === "number";
  const ratingScore = hasRating ? profile.rating!.toFixed(1) : "0.0";
  const reviewsCount = profile.reviewsCount ?? 0;
  const recentReview = profile.recentReviewText || "";

  return (
    <div className="bg-card rounded-2xl border border-border/80 shadow-soft p-6 space-y-3.5">
      <h3 className="text-sm font-bold text-foreground tracking-tight">
        Ratings &amp; Reviews
      </h3>

      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight text-foreground">
          {ratingScore}{" "}
          <span className="text-sm text-muted-foreground font-normal">/ 5.0</span>
        </div>

        <div className="flex flex-col items-end gap-0.5">
          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={
                  hasRating && i < Math.round(profile.rating!)
                    ? "w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    : "w-3.5 h-3.5 text-muted-foreground/30"
                }
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {reviewsCount} {reviewsCount === 1 ? "Review" : "Reviews"}
          </span>
        </div>
      </div>

      <div className="pt-1 border-t border-border/40 text-xs space-y-1">
        <span className="text-muted-foreground block">Recent review</span>
        <p className="text-muted-foreground leading-relaxed text-[11px]">
          {recentReview || "No reviews yet."}
        </p>
      </div>
    </div>
  );
}
