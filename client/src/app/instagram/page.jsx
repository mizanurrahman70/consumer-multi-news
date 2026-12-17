import { AdSlot } from "@/components/ads/AdSlot";
import { SectionPage, sectionPageMetadata } from "@/components/page/SectionPage";
import { InstagramSection } from "@/features/instagram";

export const generateMetadata = () => sectionPageMetadata("Instagram", "/instagram");

/** /instagram — the home page's Instagram section. */
export default function InstagramPage() {
  return (
    <SectionPage>
      <InstagramSection ad={<AdSlot slot="instagramRectangle" className="m-0" />} />
    </SectionPage>
  );
}
