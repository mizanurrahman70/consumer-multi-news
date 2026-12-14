import { cacheLife, cacheTag } from "next/cache";

import { FALLBACK_FACEBOOK_VIDEOS, FALLBACK_INSTAGRAM_POSTS } from "@/data/fallback/social";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { strapiGet } from "@/lib/strapi/client";
import { mapList, toFacebookVideo, toInstagramPost } from "@/lib/strapi/mappers/content";
import { orderedListQuery } from "@/lib/strapi/queries";
import type { StrapiFacebookVideo, StrapiInstagramPost } from "@/lib/strapi/types";
import type { FacebookVideo, InstagramPost } from "@/types/content";

const SOCIAL_LIMIT = 6;

const SHARE_LINK = /^https?:\/\/(?:www\.|m\.)?facebook\.com\/share\/(?:v|r)\//i;

/**
 * Facebook's embed player can't open "Copy link" share URLs (/share/v/…).
 * They redirect to the real /reel/<id>/ address, so resolve that once here.
 * Falls back to the original URL if Facebook can't be reached.
 */
async function resolveShareLink(video: FacebookVideo): Promise<FacebookVideo> {
  if (!SHARE_LINK.test(video.url)) return video;
  return { ...video, url: await resolveShareUrl(video.url) };
}

/** Cached per share URL for a long time: a share link never changes where it points. */
async function resolveShareUrl(shareUrl: string): Promise<string> {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAGS.facebookVideos);

  try {
    const response = await fetch(shareUrl, {
      method: "HEAD",
      redirect: "follow",
      headers: { "user-agent": "Mozilla/5.0 (X11; Linux x86_64) Chrome/120", accept: "*/*" },
      signal: AbortSignal.timeout(5000),
    });
    const match = /facebook\.com\/(reel\/\d+|watch\/?\?v=\d+|[^/?#]+\/videos\/\d+)/i.exec(response.url);
    return match ? `https://www.facebook.com/${match[1]}/`.replace(/\/+$/, "/") : shareUrl;
  } catch {
    return shareUrl;
  }
}

export async function getFacebookVideos(): Promise<FacebookVideo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.facebookVideos);

  const raw = await strapiGet<StrapiFacebookVideo[]>("/facebook-videos", orderedListQuery(["url", "title"], SOCIAL_LIMIT));
  return raw ? Promise.all(mapList(raw, toFacebookVideo).map(resolveShareLink)) : FALLBACK_FACEBOOK_VIDEOS;
}

export async function getInstagramPosts(): Promise<InstagramPost[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.instagramPosts);

  const raw = await strapiGet<StrapiInstagramPost[]>(
    "/instagram-posts",
    orderedListQuery(["url", "shortcode", "kind"], SOCIAL_LIMIT),
  );
  return raw ? mapList(raw, toInstagramPost) : FALLBACK_INSTAGRAM_POSTS;
}
