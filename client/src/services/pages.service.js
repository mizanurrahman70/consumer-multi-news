import { cacheLife, cacheTag } from "next/cache";

import { FALLBACK_ABOUT_PAGE, FALLBACK_ADVERTISE_PAGE, FALLBACK_CONTACT_PAGE, FALLBACK_PRIVACY_POLICY_PAGE } from "@/data/fallback/pages";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { strapiGet } from "@/lib/strapi/client";
import { toAboutPage, toAdvertisePage, toContactPage, toPrivacyPolicyPage } from "@/lib/strapi/mappers/pages";
import { ABOUT_PAGE_QUERY, ADVERTISE_PAGE_QUERY, CONTACT_PAGE_QUERY, PRIVACY_POLICY_PAGE_QUERY } from "@/lib/strapi/queries";

/*
 * The footer "Company" pages, one Strapi single type each. Cached and tagged;
 * the webhook refreshes them when an editor saves. Falls back to bundled
 * content when Strapi is unreachable or the page is unpublished.
 */

export async function getAboutPage() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.pages);

  const raw = await strapiGet("/about-page", ABOUT_PAGE_QUERY);
  return raw ? toAboutPage(raw, FALLBACK_ABOUT_PAGE) : FALLBACK_ABOUT_PAGE;
}

export async function getAdvertisePage() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.pages);

  const raw = await strapiGet("/advertise-page", ADVERTISE_PAGE_QUERY);
  return raw ? toAdvertisePage(raw, FALLBACK_ADVERTISE_PAGE) : FALLBACK_ADVERTISE_PAGE;
}

export async function getPrivacyPolicyPage() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.pages);

  const raw = await strapiGet("/privacy-policy-page", PRIVACY_POLICY_PAGE_QUERY);
  return raw ? toPrivacyPolicyPage(raw, FALLBACK_PRIVACY_POLICY_PAGE) : FALLBACK_PRIVACY_POLICY_PAGE;
}

export async function getContactPage() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.pages);

  const raw = await strapiGet("/contact-page", CONTACT_PAGE_QUERY);
  return raw ? toContactPage(raw, FALLBACK_CONTACT_PAGE) : FALLBACK_CONTACT_PAGE;
}
