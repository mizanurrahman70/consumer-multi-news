import { AdSlot } from "@/components/ads/AdSlot";
import { SectionPage, sectionPageMetadata } from "@/components/page/SectionPage";
import { LatestVideosSection } from "@/features/latest-videos";

export const generateMetadata = () => sectionPageMetadata("Latest Videos", "/latest");

/** /latest — the home page's "Latest videos" section. */
export default function LatestPage() {
  return (
    <SectionPage>
      <LatestVideosSection inFeedAd={<AdSlot slot="videoInFeed" />} />
    </SectionPage>
  );
}
