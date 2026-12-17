import "server-only";

import { SECTION_ROUTES } from "@/config/navigation";
import { toMediaImage } from "@/lib/strapi/media";

import { extractYouTubeId } from "@/lib/utils/youtube";

/* Mappers for Strapi components that are reused across content types. */

const BUTTON_VARIANTS = ["yellow", "dark", "red", "light"];
const OG_TYPES = { website: "website", article: "article", video_other: "video.other" };

/** Trimmed string, or null when empty. */
export function text(value) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/**
 * Section links ("#latest", "/#latest") → their page route ("/latest").
 * Other "#anchor" links become "/#anchor" so they work from every page.
 */
export function resolveHref(href) {
  const anchor = href.startsWith("/#") ? href.slice(2) : href.startsWith("#") ? href.slice(1) : null;
  if (!anchor) return href;
  return SECTION_ROUTES[anchor] ?? `/#${anchor}`;
}

export function toLink(raw) {
  const label = text(raw?.label);
  const href = text(raw?.url);
  return label && href ? { label, href: resolveHref(href), external: Boolean(raw?.isExternal) } : null;
}

export function toLinks(raw) {
  return (raw ?? []).map(toLink).filter((link) => link !== null);
}

export function toButtons(raw) {
  return (raw ?? []).flatMap((button) => {
    const link = toLink(button);
    if (!link) return [];
    const variant = BUTTON_VARIANTS.find((value) => value === button.variant) ?? "dark";
    return [{ ...link, external: button.isExternal ?? true, variant }];
  });
}

export function toSectionHeading(raw, fallback) {
  const title = text(raw?.title);
  if (!title) return fallback;
  const label = text(raw?.linkLabel);
  const href = text(raw?.linkUrl);
  return { title, link: label && href ? { label, href: resolveHref(href) } : null };
}

export function toCtaCard(raw, fallback) {
  const title = text(raw?.title);
  if (!raw || !title) return fallback;
  return { eyebrow: text(raw.eyebrow), title, text: text(raw.text), buttons: toButtons(raw.buttons) };
}

export function toSeo(raw) {
  const title = text(raw?.metaTitle);
  const description = text(raw?.metaDescription);
  if (!raw || !title || !description) return null;

  const robots = raw.metaRobots ?? "index_follow";
  const og = raw.openGraph;
  return {
    title,
    description,
    image: toMediaImage(og?.ogImage) ?? toMediaImage(raw.metaImage),
    keywords: text(raw.keywords),
    noIndex: robots.startsWith("noindex"),
    noFollow: robots.endsWith("nofollow"),
    canonicalUrl: text(raw.canonicalURL),
    ogTitle: text(og?.ogTitle),
    ogDescription: text(og?.ogDescription),
    ogType: OG_TYPES[og?.ogType ?? "website"] ?? "website",
    structuredData: raw.structuredData ?? null,
  };
}

/** The "YouTube video" component (hero, trending) → Video. */
export function toEmbeddedVideo(raw, key) {
  const youtubeId = text(raw?.youtubeId) ?? extractYouTubeId(raw?.youtubeUrl);
  if (!raw || !youtubeId) return null;
  return {
    id: `${key}-${raw.id ?? youtubeId}`,
    youtubeId,
    title: text(raw.title) ?? "Multiply News video",
    publishedAt: null,
    viewCount: null,
    thumbnailUrl: toMediaImage(raw.customThumbnail)?.url ?? null,
  };
}
