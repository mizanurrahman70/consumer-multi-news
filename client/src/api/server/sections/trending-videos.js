import "server-only";

import { getHomePage } from "@/services/home.service";

/** Data for GET /api/home (Strapi → Home Page → trendingVideos). */
export async function loadTrendingVideos() {
  const home = await getHomePage();
  return { title: home.trendingTitle, videos: home.trending };
}
