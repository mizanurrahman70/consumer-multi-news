/**
 * In-page section anchors. Menus themselves come from Strapi's
 * "Navigation" single type.
 */
export const SECTION_IDS = {
  top: "top",
  main: "main",
  live: "live",
  latest: "latest",
  reels: "reels",
  facebook: "facebook",
  instagram: "instagram",
  tip: "tip",
} as const;

/**
 * Page route for each home section. Old "#latest" / "/#latest" style links
 * (e.g. still stored in Strapi) are rewritten to these by `resolveHref`.
 */
export const SECTION_ROUTES: Record<string, string> = {
  [SECTION_IDS.top]: "/",
  [SECTION_IDS.latest]: "/latest",
  [SECTION_IDS.reels]: "/reels",
  [SECTION_IDS.facebook]: "/facebook",
  [SECTION_IDS.instagram]: "/instagram",
  [SECTION_IDS.tip]: "/tip",
};
