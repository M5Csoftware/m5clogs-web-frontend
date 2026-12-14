"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");

    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.vis)"));

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let io: IntersectionObserver | null = null;
    if (els.length) {
      if (!("IntersectionObserver" in window) || reducedMotion) {
        els.forEach((el) => el.classList.add("vis"));
      } else {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("vis");
                io?.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px" }
        );

        els.forEach((el) => io?.observe(el));
      }
    }

    const params = new URLSearchParams(window.location.search);
    const go = params.get("go");
    if (go) {
      const target =
        document.getElementById(go === "form" ? "enq" : go) ||
        document.getElementById("form");
      if (target) {
        setTimeout(() => {
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - 100,
            behavior: "instant" as ScrollBehavior,
          });
          target.querySelectorAll?.(".rv").forEach((e) => e.classList.add("vis"));
        }, 60);
      }
    }

    return () => io?.disconnect();
  }, [pathname]);

  return null;
}
