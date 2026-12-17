import { fetchJson } from "@/lib/fetch-json";

/** One endpoint for every home-page section (src/app/api/home/route.ts). */
export const HOME_ENDPOINT = "/api/home";

export function fetchHome() {
  return fetchJson(HOME_ENDPOINT);
}
