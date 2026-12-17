import type { Metadata } from "next";
import type { ReactNode } from "react";

import { loadHome } from "@/api/server/home";
import { LeaderboardAd } from "@/components/ads/AdSlot";
import { HomeDataProvider } from "@/components/providers/HomeDataProvider";
import { Container } from "@/components/ui/Container";
import { toMetadata } from "@/lib/seo/metadata";
import { getSiteSettings } from "@/services/settings.service";

/** Site default SEO with this section's title, e.g. "Latest Videos — Multiply News". */
export async function sectionPageMetadata(title: string, path: string): Promise<Metadata> {
  const settings = await getSiteSettings();
  return toMetadata({ ...settings.defaultSeo, title: `${title} — ${settings.name}` }, { path, siteName: settings.name });
}

/**
 * Page route for one home section (/latest, /reels, ...). Uses the same
 * server-loaded data and /api/home refresh as the home page.
 */
export async function SectionPage({ children }: { children: ReactNode }) {
  const data = await loadHome();

  return (
    <HomeDataProvider data={data}>
      <Container className="pb-4">
        <LeaderboardAd slot="topLeaderboard" />
        {children}
      </Container>
    </HomeDataProvider>
  );
}
