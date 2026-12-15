import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { InsightsExplorer } from "@/components/InsightsExplorer";
import { PostCover } from "@/components/ProductArt";
import { Breadcrumbs, CtaBand } from "@/components/SharedBlocks";
import { CONFIG, fmtDate, readingMinutes } from "@/lib/config";
import { getBcatLabel, POSTS } from "@/lib/insights";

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
  const feat = POSTS.find((p) => p.featured) || POSTS[0];
  const initialCategory = sp.category || "all";

  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "M5C Logs Insights",
    url: `${CONFIG.siteUrl}/insights`,
    blogPost: POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      datePublished: p.date,
      url: `${CONFIG.siteUrl}/insights/${p.slug}`,
    })),
  };

  return (
    <>
      <section className="phero" style={{ paddingBottom: "30px" }}>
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
          <Link className="featured rv" href={`/insights/${feat.slug}`}>
            <div className="cv">
              <PostCover kind={feat.cover} title={feat.title} />
            </div>
            <div>
              <div className="post">
                <div className="m">
                  <span className="ctag">{getBcatLabel(feat.cat)}</span>
                  <span>Featured</span>
                  <time dateTime={feat.date}>{fmtDate(feat.date)}</time>
                  <span>{readingMinutes(feat.body)} min read</span>
                </div>
              </div>
              <h2>{feat.title}</h2>
              <p className="lead">{feat.desc}</p>
              <span className="tl">
                Read the article <Icon name="arrow" />
              </span>
            </div>
          </Link>

          <InsightsExplorer initialCategory={initialCategory} />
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
