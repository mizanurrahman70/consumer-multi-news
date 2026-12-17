/** True for absolute http(s) links, which open in a new tab. */
export function isExternalUrl(href) {
  return /^https?:\/\//i.test(href);
}
