import "server-only";

import { strapiAssetUrl } from "@/lib/strapi/client";

/** Strapi media → absolute-URL image, or null when the field is empty. */
export function toMediaImage(media, fallbackAlt = "") {
  if (!media?.url) return null;
  return {
    url: strapiAssetUrl(media.url),
    alt: media.alternativeText || fallbackAlt,
    width: media.width ?? null,
    height: media.height ?? null,
  };
}
