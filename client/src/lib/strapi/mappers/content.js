import "server-only";

import { toMediaImage } from "@/lib/strapi/media";
import { text } from "@/lib/strapi/mappers/shared";

import { extractYouTubeId } from "@/lib/utils/youtube";

/* Mappers for Strapi collection entries. Each returns null for an unusable entry. */

export function toVideo(raw) {
  const youtubeId = text(raw.youtubeId) ?? extractYouTubeId(raw.youtubeUrl);
  if (!youtubeId) return null;
  return {
    id: raw.documentId,
    youtubeId,
    title: text(raw.title) ?? "Multiply News video",
    publishedAt: raw.publishedDate ?? null,
    viewCount: null,
    thumbnailUrl: toMediaImage(raw.customThumbnail)?.url ?? null,
  };
}

export function toTickerItem(raw) {
  const itemText = text(raw.text);
  if (!itemText) return null;
  return {
    id: raw.documentId,
    text: itemText,
    href: text(raw.link),
    youtubeId: extractYouTubeId(raw.youtubeUrl),
  };
}

export function toFacebookVideo(raw) {
  const url = text(raw.url);
  return url ? { id: raw.documentId, url, title: text(raw.title) ?? "Multiply News Facebook video" } : null;
}

export function toInstagramPost(raw) {
  const shortcode = text(raw.shortcode);
  if (!shortcode) return null;
  return { id: raw.documentId, shortcode, kind: raw.kind === "post" ? "post" : "reel" };
}

/** Maps a list and drops entries the mapper rejected. */
export function mapList(items, mapper) {
  return items.map(mapper).filter((item) => item !== null);
}
