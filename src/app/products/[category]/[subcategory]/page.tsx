import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/ProductArt";
import { ProductCatalogView } from "@/components/ProductCatalogView";
import { CtaBand, PageHero } from "@/components/SharedBlocks";
import { getLiveCategory, resolveCatalogImage } from "@/lib/liveCatalog";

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

          {subProducts.length > 0 ? (
            <ProductCatalogView
              products={subProducts}
              title={`${sub.name} Products`}
              fallbackArt={sub.art}
            />
          ) : (
            <div
              style={{
                border: "1px solid var(--line)",
                borderRadius: "12px",
                padding: "40px 28px",
                background: "#fff",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "72px",
                  height: "72px",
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

          <div className="pc-siblings">
            <Link className="tl" href={`/products/${cat.slug}`}>
              ← Back to all {cat.name}
            </Link>

            {siblingSubs.length > 0 ? (
              <div className="pc-siblings-links">
                <span className="muted" style={{ fontSize: ".86rem" }}>
                  More in {cat.name.replace("Korean ", "")}:
                </span>
                {siblingSubs.map((s) => (
                  <Link
                    className="pc-sib-pill"
                    key={s.slug}
                    href={`/products/${cat.slug}/${s.slug}`}
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            ) : null}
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
