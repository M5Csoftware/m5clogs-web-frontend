"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ITEM_SELECTOR = [
  ".rv",
  ".cat-card",
  ".pc-card",
  ".about-card",
  ".sub",
  ".path",
  ".bcard",
  ".post",
  ".cap",
  ".choose",
].join(", ");

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const isAdmin = pathname?.startsWith("/admin");
    if (isAdmin) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(ITEM_SELECTOR)
    ).filter((el) => el.tagName !== "SECTION");

    const vh = window.innerHeight || 900;

    // Only arm scroll-reveal on elements BELOW the initial viewport fold.
    // Above-the-fold hero content stays 100% visible at all times.
    const armed: HTMLElement[] = [];
    targets.forEach((el) => {
      if (el.classList.contains("rv-in")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top > vh * 0.92) {
        const parent = el.parentElement;
        if (parent) {
          const siblings = Array.from(parent.children).filter(
            (c) => c.tagName !== "SECTION" && c.matches(ITEM_SELECTOR)
          );
          const pos = siblings.indexOf(el);
          if (pos > 0) {
            el.style.setProperty("--rv-delay", `${Math.min(pos, 5) * 60}ms`);
          }
        }
        el.classList.add("rv-arm");
        armed.push(el);
      } else {
        el.classList.add("vis");
      }
    });

    const reveal = (el: HTMLElement) => {
      el.classList.remove("rv-arm");
      el.classList.add("rv-in", "vis");
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.02 }
    );

    armed.forEach((el) => io.observe(el));

    const checkScroll = () => {
      const h = window.innerHeight || 900;
      document
        .querySelectorAll<HTMLElement>(".rv-arm")
        .forEach((el) => {
          if (el.getBoundingClientRect().top < h * 0.96) {
            reveal(el);
            io.unobserve(el);
          }
        });
    };

    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });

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
          target.querySelectorAll?.(".rv-arm").forEach((e) => reveal(e as HTMLElement));
        }, 60);
      }
    }

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      // Cleanup: never leave an element stuck hidden on unmount/HMR
      document
        .querySelectorAll<HTMLElement>(".rv-arm")
        .forEach((el) => el.classList.remove("rv-arm"));
    };
  }, [pathname]);

  return null;
}
