"use client";

import { useRef } from "react";

import { useInView } from "@/hooks/useInView";

/**
 * Renders its children only when the reader scrolls near it. Wrap heavy
 * third-party embeds (Facebook plugin, Instagram) so they don't slow the
 * first view or use mobile data for content nobody scrolled to.
 */
export function LazyMount({ children, className }) {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <div ref={ref} className={className}>
      {inView ? children : null}
    </div>
  );
}
