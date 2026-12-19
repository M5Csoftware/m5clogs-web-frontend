import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShareBar,
  TableOfContents,
  type TocHeading,
} from "@/components/PostInteractive";
import { PostCover } from "@/components/ProductArt";
import { Breadcrumbs, CtaBand, PostCard } from "@/components/SharedBlocks";
import { CONFIG, countWords, fmtDate, readingMinutes } from "@/lib/config";
import { getBcatLabel, POSTS } from "@/lib/insights";
import {
  fetchLiveBlogBySlug,
  fetchLiveBlogs,
  renderBlogBlocksToHtml,
} from "@/lib/liveBlogs";

export const dynamic = "force-dynamic";

const RELATED_PAGE_LINKS: Record<string, [string, string]> = {
  "skincare-beauty": ["Korean Skincare & Beauty", "/products/skincare-beauty"],
  "food-beverages": ["Korean Food & Beverages", "/products/food-beverages"],
  "import-distribution": ["Import & Distribution", "/import-distribution"],
  partnerships: ["Business partnerships", "/partnerships"],
};

function addHeadingIds(html: string): {
  htmlWithIds: string;
  headings: TocHeading[];
} {
  const headings: TocHeading[] = [];
  let index = 0;
  const htmlWithIds = html.replace(/<h2>(.*?)<\/h2>/gi, (_match, inner) => {
    index += 1;
    const text = String(inner)
      .replace(/<[^>]+>/g, "")
      .trim();
    const slug = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 36);
    const id = `s${index}-${slug}`;
    headings.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { htmlWithIds, headings };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const live = await fetchLiveBlogBySlug(slug);
  if (live) {
    return {
      title: live.metaTitle || `${live.title} | M5C Logistics`,
      description: live.metaDescription || live.description,
      alternates: { canonical: `/insights/${live.slug}` },
      openGraph: {
        title: live.metaTitle || live.title,
        description: live.metaDescription || live.description,
        images:
          live.previewImage || live.bannerImage
            ? [{ url: live.previewImage || live.bannerImage || "" }]
            : undefined,
      },
    };
  }
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Page not found | M5C Logistics" };
  return {
    title: `${post.title} | M5C Logistics`,
    description: post.desc,
    alternates: { canonical: `/insights/${post.slug}` },
  };
}

export default async function InsightPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const live = await fetchLiveBlogBySlug(slug);

  if (live) {
    const rawHtml = renderBlogBlocksToHtml(live.content || []);
    const { htmlWithIds, headings } = addHeadingIds(rawHtml);
    const allLive = await fetchLiveBlogs();
    const relatedLive = allLive.filter((b) => b.slug !== live.slug).slice(0, 3);
    const coverSrc = live.previewImage || live.bannerImage;
    const url = `${CONFIG.siteUrl}/insights/${live.slug}`;

    const ld = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: live.title,
      description: live.metaDescription || live.description,
      datePublished: live.publishedDate,
      dateModified: live.publishedDate,
      image: coverSrc || undefined,
      author: {
        "@type": "Organization",
        name: live.author?.name || "M5C Logistics",
      },
      publisher: { "@type": "Organization", name: "M5C Logistics" },
      mainEntityOfPage: url,
      articleSection: live.tag,
      wordCount: countWords(rawHtml),
      inLanguage: "en-IN",
    };

    return (
      <>
        <section
          className="ahead"
          style={
            live.bannerImage
              ? {
                  backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.95) 45%, rgba(255,255,255,0.72)), url("${live.bannerImage}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center right",
                }
              : undefined
          }
        >
          <div className="wrap">
            <Breadcrumbs
              items={[
                { label: "Insights", href: "/insights" },
                {
                  label: live.tag,
                  href: `/insights?category=${live.category}`,
                },
                {
                  label:
                    live.title.length > 36
                      ? `${live.title.slice(0, 36)}…`
                      : live.title,
                },
              ]}
              currentPath={`/insights/${live.slug}`}
            />
            <Link className="ctag" href={`/insights?category=${live.category}`}>
              {live.tag}
            </Link>
            <h1 style={{ marginTop: "14px" }}>{live.title}</h1>
            <p className="lead">{live.description}</p>
            <div className="m">
              <span>By {live.author?.name || "M5C Logistics Team"}</span>
              {live.publishedDate ? <span>{live.publishedDate}</span> : null}
              {live.readTime ? <span>{live.readTime} read</span> : null}
            </div>
          </div>
        </section>

        <section className="pad-s" style={{ paddingTop: "36px" }}>
          <div className="wrap abody">
            <article>
              {coverSrc ? (
                <div
                  style={{
                    aspectRatio: "16 / 9",
                    marginBottom: "28px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: "1px solid var(--line)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverSrc}
                    alt={
                      live.previewImageAlt || live.bannerImageAlt || live.title
                    }
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              ) : null}

              <div
                className="prose"
                dangerouslySetInnerHTML={{ __html: htmlWithIds }}
              />

              <ShareBar url={url} title={live.title} />
            </article>

            <aside className="aside">
              {headings.length > 0 ? (
                <TableOfContents headings={headings} />
              ) : null}
              <div className="box">
                <h3>Talk to our team</h3>
                <p
                  className="muted"
                  style={{ fontSize: ".9rem", marginBottom: "14px" }}
                >
                  Need help sourcing Korean skincare, food or beverages for
                  India?
                </p>
                <Link className="btn btn-p btn-sm" href="/partnerships?go=form">
                  Request wholesale catalogue
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {relatedLive.length > 0 ? (
          <section className="pad-s" style={{ background: "var(--paper)" }}>
            <div className="wrap">
              <h2 style={{ marginBottom: "20px" }}>More insights</h2>
              <div className="posts">
                {relatedLive.map((b) => (
                  <Link
                    key={b._id || b.id || b.slug}
                    className="post"
                    href={`/insights/${b.slug}`}
                  >
                    <div className="cv">
                      {b.previewImage || b.bannerImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={b.previewImage || b.bannerImage}
                          alt={b.previewImageAlt || b.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            display: "block",
                          }}
                        />
                      ) : null}
                    </div>
                    <div className="m">
                      <span className="ctag">{b.tag}</span>
                      {b.publishedDate ? <span>{b.publishedDate}</span> : null}
                    </div>
                    <h3>{b.title}</h3>
                    <p>{b.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
        <CtaBand />
      </>
    );
  }

  // Static fallback
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const { htmlWithIds, headings } = addHeadingIds(post.body);
  const rel = [
    ...POSTS.filter((x) => x.slug !== post.slug && x.cat === post.cat),
    ...POSTS.filter((x) => x.slug !== post.slug && x.cat !== post.cat),
  ].slice(0, 3);

  const url = `${CONFIG.siteUrl}/insights/${post.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.desc,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: "M5C Logistics" },
    publisher: { "@type": "Organization", name: "M5C Logistics" },
    mainEntityOfPage: url,
    articleSection: getBcatLabel(post.cat),
    wordCount: countWords(post.body),
    inLanguage: "en-IN",
  };

  return (
    <>
      <section className="ahead">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              {
                label: getBcatLabel(post.cat),
                href: `/insights?category=${post.cat}`,
              },
              {
                label:
                  post.title.length > 36
                    ? `${post.title.slice(0, 36)}…`
                    : post.title,
              },
            ]}
            currentPath={`/insights/${post.slug}`}
          />
          <Link className="ctag" href={`/insights?category=${post.cat}`}>
            {getBcatLabel(post.cat)}
          </Link>
          <h1 style={{ marginTop: "14px" }}>{post.title}</h1>
          <p className="lead">{post.desc}</p>
          <div className="m">
            <span>By the M5C Logs team</span>
            <time dateTime={post.date}>{fmtDate(post.date)}</time>
            <span>{readingMinutes(post.body)} min read</span>
          </div>
        </div>
      </section>

      <section className="pad-s" style={{ paddingTop: "36px" }}>
        <div className="wrap abody">
          <article>
            <div
              style={{
                aspectRatio: "16 / 9",
                marginBottom: "28px",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <PostCover kind={post.cover} title={post.title} />
            </div>

            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: htmlWithIds }}
            />

            {(() => {
              const relatedKeys = (post as { related?: string[] }).related;
              return relatedKeys && relatedKeys.length ? (
                <div style={{ marginTop: "34px" }}>
                  <h3>Related pages</h3>
                  <div className="types">
                    {relatedKeys.map((key) => {
                      const entry = RELATED_PAGE_LINKS[key];
                      if (!entry) return null;
                      return (
                        <Link key={key} href={entry[1]}>
                          {entry[0]}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null;
            })()}

            <ShareBar url={url} title={post.title} />
          </article>

          <aside className="aside">
            <TableOfContents headings={headings} />
            <div className="box">
              <h3>Talk to our team</h3>
              <p
                className="muted"
                style={{ fontSize: ".9rem", marginBottom: "14px" }}
              >
                Need help sourcing Korean skincare, food or beverages for India?
              </p>
              <Link className="btn btn-p btn-sm" href="/partnerships?go=form">
                Request wholesale catalogue
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="pad-s" style={{ background: "var(--paper)" }}>
        <div className="wrap">
          <h2 style={{ marginBottom: "20px" }}>More insights</h2>
          <div className="posts">
            {rel.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <CtaBand />
    </>
  );
}
