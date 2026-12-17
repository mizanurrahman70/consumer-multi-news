import { LeaderboardAd } from "@/components/ads/AdSlot";
import { SectionPage, sectionPageMetadata } from "@/components/page/SectionPage";
import { FacebookReelsSection } from "@/features/facebook-reels";

export const generateMetadata = () => sectionPageMetadata("Reels", "/reels");

/** /reels — the home page's Facebook reels section. */
export default function ReelsPage() {
  return (
    <SectionPage>
      <FacebookReelsSection />
      <LeaderboardAd slot="reelsLeaderboard" className="mt-8" />
    </SectionPage>
  );
}
