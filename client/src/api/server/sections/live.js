import "server-only";

import { getLiveStream } from "@/services/settings.service";

/** Data for GET /api/home (Strapi → Live Stream). */
export function loadLiveStream() {
  return getLiveStream();
}
