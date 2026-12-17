import { ReferralsOverview } from "@/features/referrals/components/ReferralsOverview";
import { Toaster } from "@/components/ui/sonner";
import { MOCK_REFERRAL_PERFORMANCE } from "@/features/referrals/data/referrals.overview.data";

export function ReviewPage() {
  return (
    <>
      <Toaster />
      <ReferralsOverview
        chartData={MOCK_REFERRAL_PERFORMANCE}
      />
    </>
  );
}
