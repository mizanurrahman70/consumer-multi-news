import "server-only";

import { getHomePage } from "@/services/home.service";

/** Data for GET /api/home (Strapi → Home Page → hero). */
export async function loadFeaturedVideo() {
  return (await getHomePage()).featured;
}
