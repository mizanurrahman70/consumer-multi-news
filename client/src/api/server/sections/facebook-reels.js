import "server-only";

import { getHomePage } from "@/services/home.service";
import { getFacebookVideos } from "@/services/social.service";

/** Data for GET /api/home (Strapi → Facebook Video, heading from Home Page). */
export async function loadFacebookReels() {
  const [home, videos] = await Promise.all([getHomePage(), getFacebookVideos()]);
  return { heading: home.reelsSection, videos };
}
