import Link from "next/link";
import { BASE_PATH, BRANDS, CONFIG, fmtDate, getWhatsAppHref } from "@/lib/config";
import { CATS, type ArtKey, type CategoryKey, type Subcategory } from "@/lib/catalog";
import { getBcatLabel, POSTS, type Post } from "@/lib/insights";
import { Icon } from "./Icons";
import { PostCover, ProductArt } from "./ProductArt";
import { ResponsiveImg } from "./ResponsiveImg";

export function WhatsAppButton({
  className,
  message,
  children,
}: {
  className: string;
  message?: string;
  children?: React.ReactNode;
}) {
  const href = getWhatsAppHref(message);
  if (CONFIG.whatsapp) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="wa" /> {children || "WhatsApp"}
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      <Icon name="wa" /> {children || "WhatsApp"}
    </Link>
  );
}

export interface CrumbItem {
  label: string;
  href?: string | null;
}

export function Breadcrumbs({
  items,
  currentPath = "",
}: {
  items: CrumbItem[];
  currentPath?: string;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item:
        CONFIG.siteUrl +
        (item.href !== undefined && item.href !== null
          ? item.href === "/"
            ? "/"
            : item.href
          : currentPath),
    })),
  };

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {items.map((item, idx) => (
          <span key={`${item.label}-${idx}`}>
            <span aria-hidden="true">/</span>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </>
  );
}

export interface FaqItem {
  q: string;
  a: React.ReactNode;
  plainA: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.plainA,
      },
    })),
  };

  return (
    <>
      <div className="faq">
        {items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </>
  );
}

export function PageHero({
  crumbs,
  currentPath,
  title,
  lead,
  hg,
  artKey,
  mockup,
  img,
  ctas = true,
  bg,
}: {
  crumbs: CrumbItem[];
  currentPath?: string;
  title: React.ReactNode;
  lead?: string;
  hg?: string;
  artKey?: ArtKey;
  mockup?: { src: string; alt: string };
  img?: string;
  ctas?: boolean;
  bg?: string;
}) {
  return (
    <section
      className={`phero${img ? " has-img" : ""}`}
      style={bg ? { background: bg } : undefined}
    >
      {img ? (
        <div className="phero-img" aria-hidden="true">
          <ResponsiveImg name={img} alt="" loading="eager" />
        </div>
      ) : null}
      <div className="wrap in">
        <div>
          <Breadcrumbs items={crumbs} currentPath={currentPath} />
          <h1 className="rv">{title}</h1>
          {lead ? <p className="lead rv d1">{lead}</p> : null}
          {ctas ? (
            <div className="ctas rv d2" style={{ marginTop: "28px" }}>
              <Link className="btn btn-p" href="/partnerships?go=form">
                Business enquiry <Icon name="arrow" />
              </Link>
              <WhatsAppButton className="btn btn-o" />
            </div>
          ) : null}
        </div>
        {mockup ? (
          <div className="art rv d2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE_PATH}${mockup.src}`}
              alt={mockup.alt}
              className="prod-mockup"
            />
          </div>
        ) : artKey ? (
          <div className="art rv d2">
            <ProductArt kind={artKey} />
          </div>
        ) : (
          <div className="hg" aria-hidden="true">
            {hg || "한국"}
          </div>
        )}
      </div>
    </section>
  );
}

const BLOG_COVER_MAP: Record<string, string> = {
  "korean-skincare-steps-explained": "korean-skincare-wholesale-india",
  "korean-ramyeon-snacks-guide-retailers": "korean-ramen-wholesale-india",
  "questions-to-ask-korean-product-importer": "korean-products-importer-india",
  "why-korean-products-are-growing-in-india": "k-beauty-market-india-2026",
};

export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const coverName = BLOG_COVER_MAP[post.slug];
  return (
    <Link className={`post rv d${(index % 3) + 1}`} href={`/insights/${post.slug}`}>
      <div className="cv" style={{ position: "relative" }}>
        {coverName ? (
          <ResponsiveImg name={coverName} alt={post.title} className="ph fill" />
        ) : null}
        <PostCover kind={post.cover} title={post.title} />
      </div>
      <div className="m">
        <span className="ctag">{getBcatLabel(post.cat)}</span>
        <time dateTime={post.date}>{fmtDate(post.date)}</time>
      </div>
      <h3>{post.title}</h3>
      <p>{post.desc}</p>
      <span className="tl">
        Read more <Icon name="arrow" />
      </span>
    </Link>
  );
}

const SUB_V2_MAP: Record<string, string> = {
  cleansers: "05-skincare-face-cleansers",
  toners: "06-skincare-toners",
  serums: "07-skincare-serums",
  moisturisers: "08-skincare-moisturisers",
  sunscreens: "09-skincare-sunscreens",
  "sheet-masks": "10-skincare-sheet-masks",
  "personal-care": "11-skincare-personal-care",
  "instant-noodles": "12-food-instant-noodles",
  snacks: "13-food-snacks",
  sauces: "14-food-sauces",
  seaweed: "15-food-seaweed",
  beverages: "16-food-beverages",
  "ready-to-eat": "17-food-ready-to-eat",
  specialty: "18-food-specialty",
};

export function SubCard({
  catKey,
  sub,
  index,
  tint,
}: {
  catKey: string;
  sub: Subcategory;
  index: number;
  tint?: string;
}) {
  const cat = (CATS as Record<string, (typeof CATS)[CategoryKey]>)[catKey];
  const v2Name = SUB_V2_MAP[sub.slug];
  const imgSrc = sub.mockup
    ? sub.mockup.startsWith("/images/")
      ? `${BASE_PATH}${sub.mockup}`
      : sub.mockup
    : "";
  return (
    <Link
      className={`sub rv d${(index % 3) + 1}`}
      href={`/products/${catKey}/${sub.slug}`}
    >
      <div className="pic" style={{ background: tint || cat?.tint || "#F2F2F2", position: "relative" }}>
        {imgSrc ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={imgSrc}
            alt={sub.name}
            className="prod-mockup"
          />
        ) : v2Name ? (
          <ResponsiveImg name={v2Name} alt={sub.name} className="ph fill" />
        ) : (
          <ProductArt kind={sub.art} />
        )}
      </div>
      {sub.kr ? <span className="k">{sub.kr}</span> : null}
      <h3>{sub.name}</h3>
      <p>{sub.desc}</p>
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="pad-s">
      <div className="wrap">
        <div className="cta rv has-cta-bg">
          <div className="cta-bg" aria-hidden="true">
            <ResponsiveImg name="29-bring-korean-products-banner" alt="" />
          </div>
          <div>
            <span className="eyebrow">
              Let&apos;s talk <span className="kr">함께해요</span>
            </span>
            <h2>
              Bring Korean products to <em>your</em> shelves.
            </h2>
            <p className="lead">
              Tell us what you sell and where, or email{" "}
              <a
                href={`mailto:${CONFIG.email || "korea@m5clogs.com"}`}
                style={{ fontWeight: 700, textDecoration: "underline" }}
              >
                {CONFIG.email || "korea@m5clogs.com"}
              </a>
              . We&apos;ll reply {CONFIG.responseTime} with catalogue and
              pricing details.
            </p>
          </div>
          <div className="split2">
            <Link className="choose" href="/partnerships?go=form">
              <span className="ic">
                <Icon name="store" />
              </span>
              <span>
                <b>I&apos;m a business</b>
                <small>
                  Retailer, wholesaler, distributor, salon or online seller
                </small>
              </span>
              <Icon name="arrow" />
            </Link>
            <Link className="choose b" href="/partnerships?type=brand&go=form">
              <span className="ic">
                <Icon name="globe" />
              </span>
              <span>
                <b>I&apos;m a Korean brand</b>
                <small>Manufacturer looking for an India partner</small>
              </span>
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LatestInsights({
  count = 3,
  title = "Latest insights",
}: {
  count?: number;
  title?: string;
}) {
  return (
    <section className="pad">
      <div className="wrap">
        <div className="shead">
          <div>
            <span className="eyebrow">
              Insights <span className="kr">소식</span>
            </span>
            <h2 className="rv">{title}</h2>
            <p className="lead">
              Market trends and product guides for businesses working with
              Korean products in India.
            </p>
          </div>
          <Link className="btn btn-o" href="/insights">
            View all articles <Icon name="arrow" />
          </Link>
        </div>
        <div className="posts">
          {POSTS.slice(0, count).map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandWall() {
  if (!BRANDS.length) return null;
  return (
    <div className="logos">
      {BRANDS.map((b) => (
        <div key={b.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.logo} alt={`${b.name} logo`} />
        </div>
      ))}
    </div>
  );
}
