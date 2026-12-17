import { publicEnv } from "@/config/public-env";

/** /robots.txt — allow everything except internal API routes, and point to the sitemap. */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${publicEnv.siteUrl}/sitemap.xml`,
  };
}
