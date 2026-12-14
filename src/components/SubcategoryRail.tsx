"use client";

import { useRef } from "react";
import Link from "next/link";
import { CATS, type CategoryKey } from "@/lib/catalog";
import { Icon } from "./Icons";
import { SubCard } from "./SharedBlocks";

export function SubcategoryRailSection({
  catKey,
  dark = false,
}: {
  catKey: CategoryKey;
  dark?: boolean;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const cat = CATS[catKey];
  const isBeauty = catKey === "skincare-beauty";

  const scrollRail = (dir: 1 | -1) => {
    const r = railRef.current;
    if (!r) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    r.scrollBy({
      left: dir * r.clientWidth * 0.8,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      className={`pad${dark ? " dark" : ""}`}
      style={!dark ? { background: "var(--paper)" } : undefined}
    >
      <div className="wrap">
        <div className="shead">
          <div>
            <span className="eyebrow">
              {isBeauty ? "Skincare & Beauty" : "Food & Beverages"}{" "}
              <span className="kr">{isBeauty ? "스킨케어" : "한식"}</span>
            </span>
            <h2 className="rv">
              {isBeauty ? (
                <>
                  The K-beauty <em>routine</em>, step by step.
                </>
              ) : (
                <>
                  From Seoul&apos;s <em>convenience stores</em> to India&apos;s
                  aisles.
                </>
              )}
            </h2>
            <p className="lead">
              {isBeauty
                ? "From double cleanse to daily sunscreen, every step of a Korean routine."
                : "Korean flavours, packed for the long journey to Indian shelves."}
            </p>
          </div>
          <div className="railnav">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label={
                isBeauty ? "Scroll skincare left" : "Scroll food left"
              }
            >
              <Icon name="left" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label={
                isBeauty ? "Scroll skincare right" : "Scroll food right"
              }
            >
              <Icon name="arrow" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="rail"
          id={`rail-${catKey}`}
          tabIndex={0}
          aria-label={`${cat.name} subcategories`}
        >
          {cat.subs.map((sub, i) => (
            <SubCard key={sub.slug} catKey={catKey} sub={sub} index={i} />
          ))}
        </div>

        <div className="ctas" style={{ marginTop: "28px" }}>
          <Link
            className={`btn ${isBeauty ? "btn-ink" : "btn-p"}`}
            href={`/products/${catKey}`}
          >
            {isBeauty ? "All skincare & beauty" : "All food & beverages"}{" "}
            <Icon name="arrow" />
          </Link>
          <Link
            className="tl"
            href={
              isBeauty
                ? "/korean-skincare-wholesale-india"
                : "/korean-food-wholesale-india"
            }
          >
            {isBeauty
              ? "Wholesale for beauty retailers"
              : "Wholesale for food retailers"}{" "}
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
