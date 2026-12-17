import Link from "next/link";

/**
 * Link for CMS-provided URLs: external ones open in a new tab with safe rel
 * attributes, site paths ("/about-us", "/latest") use client-side navigation.
 */
export function ExternalLink({ external = true, href, ...props }) {
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}
