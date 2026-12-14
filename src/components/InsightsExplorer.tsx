"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BCATS, getBcatLabel, POSTS } from "@/lib/insights";
import { Icon } from "./Icons";
import { PostCard } from "./SharedBlocks";

export function InsightsExplorer({
  initialCategory = "all",
}: {
  initialCategory?: string;
}) {
  const router = useRouter();
  const [cat, setCat] = useState(
    initialCategory &&
      (initialCategory === "all" ||
        BCATS.some(([s]) => s === initialCategory))
      ? initialCategory
      : "all"
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter(
      (p) =>
        (cat === "all" || p.cat === cat) &&
        (!q ||
          `${p.title} ${p.desc} ${getBcatLabel(p.cat)}`
            .toLowerCase()
            .includes(q))
    );
  }, [cat, query]);

  const selectCategory = (nextCat: string) => {
    setCat(nextCat);
    const nextUrl =
      nextCat === "all" ? "/insights" : `/insights?category=${nextCat}`;
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <>
      <div className="bfilter">
        <div className="chips" role="group" aria-label="Filter by category">
          <button
            type="button"
            aria-pressed={cat === "all"}
            onClick={() => selectCategory("all")}
          >
            All
          </button>
          {BCATS.map(([slug, label]) => (
            <button
              key={slug}
              type="button"
              aria-pressed={cat === slug}
              onClick={() => selectCategory(slug)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="bsearch">
          <Icon name="search" />
          <label className="sr" htmlFor="bq">
            Search articles
          </label>
          <input
            id="bq"
            type="search"
            placeholder="Search articles"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <p className="muted" id="bcount" aria-live="polite" style={{ fontSize: ".9rem" }}>
        {filtered.length} article{filtered.length === 1 ? "" : "s"}
        {cat !== "all" ? ` in ${getBcatLabel(cat)}` : ""}
      </p>

      <div className="posts" id="bgrid">
        {filtered.length ? (
          filtered.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))
        ) : (
          <div className="empty">
            No articles match yet.{" "}
            <button
              type="button"
              className="btn btn-o btn-sm"
              style={{ marginLeft: "8px" }}
              onClick={() => {
                setQuery("");
                selectCategory("all");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
