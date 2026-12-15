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
    const text = String(inner).replace(/<[^>]+>/g, "").trim();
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

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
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

      <div className="afig">
        <div className="cv">
          <PostCover kind={post.cover} title={post.title} />
        </div>
      </div>

      <div className="alay">
        <TableOfContents headings={headings} />
        <article className="prose">
          <div dangerouslySetInnerHTML={{ __html: htmlWithIds }} />

          {post.sources.length ? (
            <div className="srcs">
              <b>Sources</b>
              <ul>
                {post.sources.map(([name, sourceUrl]) => (
                  <li key={sourceUrl}>
                    <a
                      href={sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="srcs">
            <b>Related pages</b>
            <div className="chips" style={{ marginTop: "10px" }}>
              {post.links.map((k) => {
                const target = RELATED_PAGE_LINKS[k];
                if (!target) return null;
                return (
                  <Link className="btn btn-o btn-sm" key={k} href={target[1]}>
                    {target[0]}
                  </Link>
                );
              })}
            </div>
          </div>
        </article>

        <ShareBar url={url} title={post.title} />
      </div>

      <section className="pad paper">
        <div className="wrap">
          <div className="shead">
            <h2>Related articles</h2>
            <Link className="btn btn-o" href="/insights">
              View all articles
            </Link>
          </div>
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
