"use client";

import { useEffect, useState } from "react";

/**
 * True once the element comes within `rootMargin` of the viewport, and stays
 * true afterwards. Used to start heavy third-party embeds only when needed.
 */
export function useInView(ref, rootMargin = "600px") {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, inView]);

  return inView;
}
