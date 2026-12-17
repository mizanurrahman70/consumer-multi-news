import "server-only";

import { getHomePage } from "@/services/home.service";

/** Data for GET /api/home (Strapi → Home Page → tipBlock). */
export async function loadTip() {
  return (await getHomePage()).tipBlock;
}
