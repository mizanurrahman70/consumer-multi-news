import "server-only";

import { getTickerItems } from "@/services/video.service";

/** Data for GET /api/home (Strapi → Ticker Item, or latest video titles). */
export function loadTicker() {
  return getTickerItems();
}
