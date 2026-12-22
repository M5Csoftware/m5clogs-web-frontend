import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/ProductArt";
import { CtaBand, PageHero } from "@/components/SharedBlocks";
import {
  getLiveCategory,
  resolveCatalogImage,
  type LiveProduct,
} from "@/lib/liveCatalog";
import type { ArtKey } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { category, subcategory } = await params;
  const { category: cat } = await getLiveCategory(category);
  const sub = cat?.subs.find((s) => s.slug === subcategory);
  if (!cat || !sub) {
    return { title: "Page not found | M5C Logistics" };
  }
  return {
    title: `${sub.name} — ${cat.name} | M5C Logistics`,
    description:
      sub.desc ||
      `${sub.name} in ${cat.name}, imported from South Korea for Indian retailers, wholesalers and online sellers.`,
    alternates: { canonical: `/products/${cat.slug}/${sub.slug}` },
  };
}

function parseProductMeta(description: string) {
  let cleanDesc = description || "";
  let storageLabel = "";
  let storageClass = "";
  let tierLabel = "";
  let tierClass = "";
  let sizeLabel = "";

  // Extract size (e.g. "Size: 50ml." or "Size: 34g x 4 sheets.")
  const sizeMatch = cleanDesc.match(/Size:\s*([^.]+)\.?/i);
  if (sizeMatch) {
    sizeLabel = sizeMatch[1].trim();
    cleanDesc = cleanDesc.replace(sizeMatch[0], "");
  }

  // Extract storage type
  if (/\bFrozen\b/i.test(cleanDesc)) {
    storageLabel = "Frozen";
    storageClass = "pc-badge-frozen";
  } else if (/\bChilled\b/i.test(cleanDesc)) {
    storageLabel = "Chilled";
    storageClass = "pc-badge-chilled";
  } else if (/\bAmbient\b/i.test(cleanDesc)) {
    storageLabel = "Ambient";
    storageClass = "pc-badge-ambient";
  }
  cleanDesc = cleanDesc.replace(
    /^(Ambient|Chilled|Frozen)(\s*\/\s*(Ambient|Chilled|Frozen|RTE))?(\s*\([^)]*\))?\.?\s*/i,
    ""
  );

  // Extract demand tier
  const tierMatch = cleanDesc.match(/Tier\s*([123])(\s*\([^)]*\))?\.?\s*(—\s*Top 10 starter pick\.?\s*)?/i);
  if (tierMatch) {
    tierLabel = `Tier ${tierMatch[1]}`;
    tierClass = `pc-badge-tier${tierMatch[1]}`;
    cleanDesc = cleanDesc.replace(tierMatch[0], "");
  }

  cleanDesc = cleanDesc
    .replace(/Cold storage available\.?\s*/i, "")
    .replace(/\s{2,}/g, " ")
    .replace(/^[.\s—-]+/, "")
    .trim();

  return {
    cleanDesc: cleanDesc || description,
    storageLabel,
    storageClass,
    tierLabel,
    tierClass,
    sizeLabel,
  };
}

function ProductCard({ p, art }: { p: LiveProduct; art: ArtKey }) {
  const meta = parseProductMeta(p.description);
  const showBadges = Boolean(meta.storageLabel || meta.tierLabel);

  return (
    <article className="pc-card">
      <div className="pc-media" style={{ position: "relative" }}>
        {showBadges ? (
          <div className="pc-badge-row">
            <span>
              {meta.storageLabel ? (
                <span className={`pc-badge ${meta.storageClass}`}>
                  {meta.storageLabel}
                </span>
              ) : null}
            </span>
            <span>
              {meta.tierLabel ? (
                <span className={`pc-badge ${meta.tierClass}`}>
                  {meta.tierLabel}
                </span>
              ) : null}
            </span>
          </div>
        ) : null}

        {p.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={resolveCatalogImage(p.image)}
            alt={p.name}
            className="pc-img"
          />
        ) : (
          <div className="pc-art-fallback" style={{ color: "var(--ink)" }}>
            <ProductArt kind={art} />
          </div>
        )}
      </div>

      <div className="pc-body">
        {p.brand ? <span className="pc-brand">{p.brand}</span> : null}
        {p.krName ? <span className="pc-kr kr">{p.krName}</span> : null}
        <h3 className="pc-title">{p.name}</h3>
        {meta.cleanDesc ? <p className="pc-desc">{meta.cleanDesc}</p> : null}

        <div className="pc-specs">
          {meta.sizeLabel ? <span>{meta.sizeLabel}</span> : null}
          {p.moq ? <span>MOQ: {p.moq}</span> : null}
          {p.sku ? <span>SKU: {p.sku}</span> : null}
        </div>

        <div className="pc-actions">
          <Link
            className="btn btn-ink btn-sm pc-btn-main"
            href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(p.name)}`}
          >
            Request pricing
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category, subcategory } = await params;
  const { category: cat } = await getLiveCategory(category);
  const sub = cat?.subs.find((s) => s.slug === subcategory);
  if (!cat || !sub) {
    notFound();
  }

  const subProducts = cat.products.filter((p) => p.subcategory === sub.slug);
  const siblingSubs = cat.subs.filter((s) => s.slug !== sub.slug);

  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: sub.name,
    description: sub.desc,
    isPartOf: { "@type": "CollectionPage", name: cat.name },
    numberOfItems: subProducts.length,
  };

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Products", href: `/products/${cat.slug}` },
          { label: cat.name, href: `/products/${cat.slug}` },
          { label: sub.name },
        ]}
        currentPath={`/products/${cat.slug}/${sub.slug}`}
        title={sub.name}
        lead={sub.desc}
        artKey={sub.mockup ? undefined : sub.art}
        mockup={
          sub.mockup
            ? {
                src: sub.mockup,
                alt: sub.name,
              }
            : undefined
        }
        bg="var(--paper)"
      />

      <section className="pad-s">
        <div className="wrap">
          {sub.types.length > 0 ? (
            <div className="pc-types">
              {sub.types.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          ) : null}

          <div className="pc-toolbar">
            <div className="pc-toolbar-left">
              <h2 style={{ fontSize: "1.9rem", margin: 0 }}>
                {sub.name} Products
              </h2>
              <span className="pc-count">
                {subProducts.length}{" "}
                {subProducts.length === 1 ? "product" : "products"}
              </span>
            </div>
            <Link
              className="btn btn-p btn-sm"
              href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(sub.name)}`}
            >
              Request {sub.name} catalogue
            </Link>
          </div>

          {subProducts.length > 0 ? (
            <div className="pc-grid">
              {subProducts.map((p) => (
                <ProductCard key={p.id} p={p} art={sub.art} />
              ))}
            </div>
          ) : (
            <div
              className="about-card"
              style={{
                border: "1px solid var(--line)",
                borderRadius: "14px",
                padding: "48px 28px",
                background: "#fff",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "76px",
                  height: "76px",
                  margin: "0 auto 14px",
                }}
              >
                {sub.mockup ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={resolveCatalogImage(sub.mockup)}
                    alt={sub.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                ) : (
                  <ProductArt kind={sub.art} />
                )}
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: "1.4rem" }}>
                No products listed in {sub.name} yet
              </h3>
              <p
                className="muted"
                style={{ margin: "0 auto 20px", maxWidth: "460px" }}
              >
                We source {sub.name.toLowerCase()} directly from South Korea.
                Ask us for the current wholesale list, MOQs and pricing.
              </p>
              <Link
                className="btn btn-p btn-sm"
                href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(sub.name)}`}
              >
                Request {sub.name} pricing
              </Link>
            </div>
          )}

          {siblingSubs.length > 0 ? (
            <div className="pc-siblings">
              <div className="pc-siblings-links">
                <span
                  className="muted"
                  style={{ fontSize: ".86rem", fontWeight: 600 }}
                >
                  More in {cat.name.replace("Korean ", "")}:
                </span>
                {siblingSubs.map((s) => (
                  <Link
                    key={s.slug}
                    className="pc-sib-pill"
                    href={`/products/${cat.slug}/${s.slug}`}
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
              <Link className="tl" href={`/products/${cat.slug}`}>
                ← All {cat.name}
              </Link>
            </div>
          ) : (
            <div style={{ marginTop: "36px" }}>
              <Link className="tl" href={`/products/${cat.slug}`}>
                ← Back to all {cat.name}
              </Link>
            </div>
          )}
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
