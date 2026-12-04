"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "[data-animate], .reveal";

/**
 * Scroll-reveal driver. Adds `motion-ready` to <html> (so content is only ever
 * hidden when this script runs), then marks each `[data-animate]` / `.reveal`
 * element `in-view` the first time it enters the viewport. CSS does the rest.
 * Reduced-motion users get no hiding and no animation.
 */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in-view");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const watch = (scope: ParentNode) =>
      scope.querySelectorAll(SELECTOR).forEach((el) => {
        if (!el.classList.contains("in-view")) io.observe(el);
      });
    watch(document);

    // Content streamed or swapped in later (client navigation, tabs) is picked up too.
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => n instanceof Element && (n.matches(SELECTOR) && io.observe(n), watch(n)));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
