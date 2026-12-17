import { SectionPage, sectionPageMetadata } from "@/components/page/SectionPage";
import { TipSection } from "@/features/tip";

export const generateMetadata = () => sectionPageMetadata("Send a Tip", "/tip");

/** /tip — the home page's "Send a tip" section. */
export default function TipPage() {
  return (
    <SectionPage>
      <TipSection />
    </SectionPage>
  );
}
