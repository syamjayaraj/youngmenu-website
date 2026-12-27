"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let fallbackTimer: number | undefined;
    function observeRevealElements() {
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]")
      ).filter((element) => !element.classList.contains("is-revealed"));

      if (!elements.length) {
        return;
      }

      document.documentElement.classList.add("js-reveal");

      if (!("IntersectionObserver" in window)) {
        for (const element of elements) {
          element.classList.add("is-revealed");
        }
        return;
      }

      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              continue;
            }

            entry.target.classList.add("is-revealed");
            observer?.unobserve(entry.target);
          }
        },
        {
          threshold: 0.18,
          rootMargin: "0px 0px -12% 0px",
        }
      );

      for (const element of elements) {
        observer.observe(element);
      }

      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
      }

      fallbackTimer = window.setTimeout(() => {
        for (const element of elements) {
          element.classList.add("is-revealed");
        }
      }, 900);
    }

    const animationFrame = window.requestAnimationFrame(observeRevealElements);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
      }
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
