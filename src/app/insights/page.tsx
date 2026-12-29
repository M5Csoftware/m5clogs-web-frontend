import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { InsightsExplorer } from "@/components/InsightsExplorer";
import { PostCover } from "@/components/ProductArt";
import { Breadcrumbs, CtaBand } from "@/components/SharedBlocks";
import { ResponsiveImg } from "@/components/ResponsiveImg";
import { CONFIG, BASE_PATH, fmtDate, readingMinutes } from "@/lib/config";
import { getBcatLabel, POSTS } from "@/lib/insights";
import { fetchLiveBlogs } from "@/lib/liveBlogs";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  if (sp.category) {
    const label = getBcatLabel(sp.category);
    return {
      title: `${label} | M5C Logistics Insights`,
      description: `Articles on ${label.toLowerCase()} for businesses in India.`,
      alternates: { canonical: `/insights?category=${sp.category}` },
    };
  }
  return {
    title: "Insights: Korean Products in India | M5C Logistics",
    description:
      "Articles on Korean skincare trends, Korean food and market insights for India.",
    alternates: { canonical: "/insights" },
  };
}

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const initialCategory = sp.category || "all";
  const liveBlogs = await fetchLiveBlogs();
  const hasLive = liveBlogs.length > 0;

  const featLive = hasLive
    ? liveBlogs.find((b) => b.featured) || liveBlogs[0]
    : null;
  const featStatic = POSTS.find((p) => p.featured) || POSTS[0];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "M5C Logs Insights",
    url: `${CONFIG.siteUrl}/insights`,
    blogPost: hasLive
      ? liveBlogs.map((b) => ({
          "@type": "BlogPosting",
          headline: b.title,
          datePublished: b.publishedDate,
          url: `${CONFIG.siteUrl}/insights/${b.slug}`,
        }))
      : POSTS.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          datePublished: p.date,
          url: `${CONFIG.siteUrl}/insights/${p.slug}`,
        })),
  };

  return (
    <>
      <section className="phero has-img" style={{ paddingBottom: "30px" }}>
        <div className="phero-img" aria-hidden="true">
          <ResponsiveImg name="insights-banner" alt="" loading="eager" />
        </div>
        <div className="wrap in">
          <div>
            <Breadcrumbs
              items={[{ label: "Insights" }]}
              currentPath="/insights"
            />
            <h1 className="rv">
              Insights from <em>Korea</em> to India
            </h1>
            <p className="lead rv d1">
              Market trends and product guides for businesses working with
              Korean products.
            </p>
          </div>
          <div className="hg" aria-hidden="true">
            소식
          </div>
        </div>
      </section>

      <section className="pad-s" style={{ paddingTop: "20px" }}>
        <div className="wrap">
          {featLive ? (
            <Link className="featured rv" href={`/insights/${featLive.slug}`}>
              <div className="cv">
                {featLive.previewImage || featLive.bannerImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={featLive.previewImage || featLive.bannerImage}
                    alt={
                      featLive.previewImageAlt ||
                      featLive.bannerImageAlt ||
                      featLive.title
                    }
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
                      fontSize: "3rem",
                      background: "var(--paper)",
                    }}
                  >
                    {featLive.icon || "🇰🇷"}
                  </div>
                )}
              </div>
              <div>
                <div className="post">
                  <div className="m">
                    <span className="ctag">{featLive.tag}</span>
                    <span>Featured</span>
                    {featLive.publishedDate ? (
                      <span>{featLive.publishedDate}</span>
                    ) : null}
                    {featLive.readTime ? (
                      <span>{featLive.readTime} read</span>
                    ) : null}
                  </div>
                </div>
                <h2>{featLive.title}</h2>
                <p className="lead">{featLive.description}</p>
                <span className="tl">
                  Read the article <Icon name="arrow" />
                </span>
              </div>
            </Link>
          ) : (
            <Link className="featured rv" href={`/insights/${featStatic.slug}`}>
              <div className="cv">
                <PostCover kind={featStatic.cover} title={featStatic.title} />
              </div>
              <div>
                <div className="post">
                  <div className="m">
                    <span className="ctag">{getBcatLabel(featStatic.cat)}</span>
                    <span>Featured</span>
                    <time dateTime={featStatic.date}>
                      {fmtDate(featStatic.date)}
                    </time>
                    <span>{readingMinutes(featStatic.body)} min read</span>
                  </div>
                </div>
                <h2>{featStatic.title}</h2>
                <p className="lead">{featStatic.desc}</p>
                <span className="tl">
                  Read the article <Icon name="arrow" />
                </span>
              </div>
            </Link>
          )}

          <InsightsExplorer
            initialCategory={initialCategory}
            liveBlogs={liveBlogs}
          />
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
