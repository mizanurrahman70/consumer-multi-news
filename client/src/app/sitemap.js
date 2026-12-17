import { publicEnv } from "@/config/public-env";

/** Footer "Company" pages, each backed by its own Strapi single type. */
const COMPANY_PATHS = ["/about-us", "/advertise", "/privacy-policy", "/contact"];

/** Page routes for the home sections. */
const SECTION_PATHS = ["/latest", "/reels", "/facebook", "/instagram", "/tip"];

/** /sitemap.xml — the home page, the section pages and the company pages. */
export default function sitemap() {
  return [
    { url: `${publicEnv.siteUrl}/`, changeFrequency: "hourly", priority: 1 },
    ...SECTION_PATHS.map((path) => ({
      url: `${publicEnv.siteUrl}${path}`,
      changeFrequency: "hourly",
      priority: 0.8,
    })),
    ...COMPANY_PATHS.map((path) => ({
      url: `${publicEnv.siteUrl}${path}`,
      changeFrequency: "monthly",
      priority: 0.5,
    })),
  ];
}
