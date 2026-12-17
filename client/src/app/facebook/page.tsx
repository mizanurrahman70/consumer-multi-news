import { AdSlot } from "@/components/ads/AdSlot";
import { SectionPage, sectionPageMetadata } from "@/components/page/SectionPage";
import { FacebookPageSection } from "@/features/facebook-page";

export const generateMetadata = () => sectionPageMetadata("Facebook", "/facebook");

/** /facebook — the home page's Facebook page section. */
export default function FacebookPage() {
  return (
    <SectionPage>
      <FacebookPageSection ad={<AdSlot slot="facebookHalfPage" />} />
    </SectionPage>
  );
}
