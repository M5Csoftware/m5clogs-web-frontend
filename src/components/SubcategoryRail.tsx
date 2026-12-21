"use client";

import { useRef } from "react";
import Link from "next/link";
import { CATS, type CategoryKey, type Subcategory } from "@/lib/catalog";
import type { LiveCategory } from "@/lib/liveCatalog";
import { Icon } from "./Icons";
import { SubCard } from "./SharedBlocks";

export function SubcategoryRailSection({
  catKey,
  liveCat,
  dark = false,
}: {
  catKey: string;
  liveCat?: LiveCategory;
  dark?: boolean;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const staticCat = (CATS as Record<string, (typeof CATS)[CategoryKey]>)[catKey];
  const cat = liveCat || staticCat;
  if (!cat) return null;
  const subs: Subcategory[] = cat.subs;
  const isBeauty = catKey === "skincare-beauty";
  const isFood = catKey === "food-beverages";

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
              {isBeauty
                ? "Skincare & Beauty"
                : isFood
                  ? "Food & Beverages"
                  : cat.name}{" "}
              {cat.kr ? (
                <span className="kr">
                  {isBeauty ? "스킨케어" : isFood ? "한식" : cat.kr}
                </span>
              ) : null}
            </span>
            <h2 className="rv">
              {isBeauty ? (
                <>
                  The K-beauty <em>routine</em>, step by step.
                </>
              ) : isFood ? (
                <>
                  From Korea&apos;s <em>convenience stores</em> to India&apos;s
                  aisles.
                </>
              ) : (
                cat.name
              )}
            </h2>
            <p className="lead">
              {isBeauty
                ? "From double cleanse to daily sunscreen, every step of a Korean routine."
                : isFood
                  ? "Korean flavours, packed for the long journey to Indian shelves."
                  : cat.lead}
            </p>
          </div>
          <div className="railnav">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label={`Scroll ${cat.name} left`}
            >
              <Icon name="left" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label={`Scroll ${cat.name} right`}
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
          {subs.map((sub, i) => (
            <SubCard
              key={sub.slug}
              catKey={catKey}
              sub={sub}
              index={i}
              tint={cat.tint}
            />
          ))}
        </div>

        <div className="ctas" style={{ marginTop: "28px" }}>
          <Link
            className={`btn ${isBeauty ? "btn-ink" : "btn-p"}`}
            href={`/products/${catKey}`}
          >
            {isBeauty
              ? "All skincare & beauty"
              : isFood
                ? "All food & beverages"
                : `All ${cat.name}`}{" "}
            <Icon name="arrow" />
          </Link>
          {isBeauty || isFood ? (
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
          ) : null}
        </div>
      </div>
    </section>
  );
}
