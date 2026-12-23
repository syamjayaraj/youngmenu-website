"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const BLOCKS = "[data-reveal], .prose > *";

/**
 * Lets [data-reveal] blocks rise in as they are scrolled to. Only blocks below
 * the fold are ever hidden, and only once this has run, so the page is complete
 * without JavaScript and for search engines. Blocks already in view are left to
 * the page's opening animation (.enter in globals.css).
 */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { isIntersecting, target, boundingClientRect } of entries) {
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          const el = target as HTMLElement;
          // Blocks that come into view together follow one another.
          el.style.setProperty("--wait", `${Math.min(order++, 4) * 80}ms`);
          el.dataset.reveal = "shown";
          seen.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>(BLOCKS)) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.dataset.reveal = "waiting";
      seen.observe(el);
    }
    return () => seen.disconnect();
  }, [pathname]);
  return null;
}
