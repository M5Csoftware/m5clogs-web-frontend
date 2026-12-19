"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BLOG_CATEGORIES, type BlogPost } from "@/lib/blogs";
import { BCATS, getBcatLabel, POSTS } from "@/lib/insights";
import { Icon } from "./Icons";
import { PostCard } from "./SharedBlocks";

export function InsightsExplorer({
  initialCategory = "all",
  liveBlogs,
}: {
  initialCategory?: string;
  liveBlogs?: BlogPost[];
}) {
  const router = useRouter();
  const hasLive = Array.isArray(liveBlogs) && liveBlogs.length > 0;

  const categoriesList: readonly (readonly [string, string])[] = hasLive
    ? BLOG_CATEGORIES.map((c) => [c.id, c.label] as const)
    : BCATS;

  const [cat, setCat] = useState(
    initialCategory &&
      (initialCategory === "all" ||
        categoriesList.some(([s]) => s === initialCategory))
      ? initialCategory
      : "all"
  );
  const [query, setQuery] = useState("");

  const getCatLabel = (slug: string) => {
    const found = categoriesList.find(([s]) => s === slug);
    return found ? found[1] : getBcatLabel(slug);
  };

  const filteredLive = useMemo(() => {
    if (!hasLive || !liveBlogs) return [];
    const q = query.trim().toLowerCase();
    return liveBlogs.filter(
      (b) =>
        (cat === "all" || b.category === cat) &&
        (!q ||
          `${b.title} ${b.description} ${b.tag}`.toLowerCase().includes(q))
    );
  }, [hasLive, liveBlogs, cat, query]);

  const filteredStatic = useMemo(() => {
    if (hasLive) return [];
    const q = query.trim().toLowerCase();
    return POSTS.filter(
      (p) =>
        (cat === "all" || p.cat === cat) &&
        (!q ||
          `${p.title} ${p.desc} ${getBcatLabel(p.cat)}`
            .toLowerCase()
            .includes(q))
    );
  }, [hasLive, cat, query]);

  const selectCategory = (nextCat: string) => {
    setCat(nextCat);
    const nextUrl =
      nextCat === "all" ? "/insights" : `/insights?category=${nextCat}`;
    router.replace(nextUrl, { scroll: false });
  };

  const totalCount = hasLive ? filteredLive.length : filteredStatic.length;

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
          {categoriesList.map(([slug, label]) => (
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

      <p
        className="muted"
        id="bcount"
        aria-live="polite"
        style={{ fontSize: ".9rem" }}
      >
        {totalCount} article{totalCount === 1 ? "" : "s"}
        {cat !== "all" ? ` in ${getCatLabel(cat)}` : ""}
      </p>

      <div className="posts" id="bgrid">
        {hasLive ? (
          filteredLive.length ? (
            filteredLive.map((blog) => (
              <Link
                key={blog._id || blog.id || blog.slug}
                className="post"
                href={`/insights/${blog.slug}`}
              >
                <div className="cv">
                  {blog.previewImage || blog.bannerImage ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={blog.previewImage || blog.bannerImage}
                      alt={blog.previewImageAlt || blog.bannerImageAlt || blog.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "2.4rem",
                        background: "var(--paper)",
                      }}
                    >
                      {blog.icon || "🇰🇷"}
                    </div>
                  )}
                </div>
                <div className="m">
                  <span className="ctag">{blog.tag || getCatLabel(blog.category)}</span>
                  {blog.publishedDate ? <span>{blog.publishedDate}</span> : null}
                  {blog.readTime ? <span>{blog.readTime} read</span> : null}
                </div>
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>
                <span className="tl">
                  Read article <Icon name="arrow" />
                </span>
              </Link>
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
          )
        ) : filteredStatic.length ? (
          filteredStatic.map((post, i) => (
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
