import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/ProductArt";
import {
  CtaBand,
  FaqAccordion,
  PageHero,
  WhatsAppButton,
  type FaqItem,
} from "@/components/SharedBlocks";
import { POSTS } from "@/lib/insights";
import {
  getLiveCategory,
  resolveCatalogImage,
  type LiveProduct,
} from "@/lib/liveCatalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const { category: cat } = await getLiveCategory(category);
  if (!cat) {
    return { title: "Page not found | M5C Logistics" };
  }
  return {
    title: `${cat.name} in India | M5C Logistics`,
    description:
      cat.lead ||
      `${cat.name}, imported from South Korea for Indian retailers, wholesalers and online sellers.`,
    alternates: { canonical: `/products/${cat.slug}` },
  };
}

function ProductCard({ p }: { p: LiveProduct }) {
  return (
    <div>
      {p.image ? (
        <div
          style={{
            height: "140px",
            display: "grid",
            placeItems: "center",
            marginBottom: "14px",
            background: "#fff",
            borderRadius: "8px",
            padding: "10px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolveCatalogImage(p.image)}
            alt={p.name}
            style={{
              maxHeight: "120px",
              maxWidth: "100%",
              objectFit: "contain",
              mixBlendMode: "multiply",
            }}
          />
        </div>
      ) : null}
      {p.krName ? (
        <span
          className="kr"
          style={{ fontSize: ".82rem", color: "var(--persimmon)" }}
        >
          {p.krName}
        </span>
      ) : null}
      <h3 style={{ marginTop: "2px" }}>{p.name}</h3>
      <p>{p.description}</p>
      <div className="muted" style={{ fontSize: ".82rem", marginTop: "10px" }}>
        {p.moq ? `MOQ: ${p.moq}` : ""}
        {p.moq && p.sku ? " · " : ""}
        {p.sku ? `SKU: ${p.sku}` : ""}
      </div>
      <div style={{ marginTop: "12px" }}>
        <Link
          className="tl"
          href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(p.name)}`}
        >
          Request trade pricing →
        </Link>
      </div>
    </div>
  );
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const { category: cat, all } = await getLiveCategory(category);
  if (!cat) {
    notFound();
  }

  const key = cat.slug;
  const isB = key === "skincare-beauty";
  const isF = key === "food-beverages";
  const otherCats = all.filter((c) => c.slug !== key);
  const matchedSubSlugs = new Set(cat.subs.map((s) => s.slug));
  const ungroupedProducts = cat.products.filter(
    (p) => !matchedSubSlugs.has(p.subcategory)
  );

  const faqs: FaqItem[] = isB
    ? [
        {
          q: "Can you source a product that isn't listed?",
          a: "Yes. Tell us the product or brand and we'll check availability with our Korean suppliers.",
          plainA:
            "Yes. Tell us the product or brand and we'll check availability with our Korean suppliers.",
        },
        {
          q: "Can I order small quantities to test?",
          a: "Tell us your store type and we'll suggest a starter range.",
          plainA: "Tell us your store type and we'll suggest a starter range.",
        },
        {
          q: "Do you supply salons and skincare clinics?",
          a: "Yes, salons and clinics can request our catalogue through the partnership form.",
          plainA:
            "Yes, salons and clinics can request our catalogue through the partnership form.",
        },
      ]
    : isF
      ? [
          {
            q: "Can you source a specific Korean food brand?",
            a: "Yes. Tell us the product and we'll check availability and pricing with our suppliers.",
            plainA:
              "Yes. Tell us the product and we'll check availability and pricing with our suppliers.",
          },
          {
            q: "Do you have vegetarian ramyeon?",
            a: "Yes, we have vegetarian options. Ask for our vegetarian product list.",
            plainA:
              "Yes, we have vegetarian options. Ask for our vegetarian product list.",
          },
          {
            q: "What shelf life will I receive?",
            a: "We share minimum remaining shelf life details with your quote and order confirmation.",
            plainA:
              "We share minimum remaining shelf life details with your quote and order confirmation.",
          },
        ]
      : [
          {
            q: "Can you source a product that isn't listed?",
            a: "Yes. Tell us the product or brand and we'll check availability with our Korean suppliers.",
            plainA:
              "Yes. Tell us the product or brand and we'll check availability with our Korean suppliers.",
          },
          {
            q: "How do I request pricing and MOQs?",
            a: "Use the partnership form to share your business type and preferred products, and we'll reply with wholesale pricing.",
            plainA:
              "Use the partnership form to share your business type and preferred products, and we'll reply with wholesale pricing.",
          },
        ];

  const heroMockup =
    cat.image ||
    cat.subs.find((s) => s.mockup)?.mockup ||
    (isB ? "/images/products/snail-96-essence.png" : undefined);

  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.name,
    description: cat.lead,
    hasPart: cat.subs.map((s) => ({ "@type": "Thing", name: s.name })),
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Products" }, { label: cat.name }]}
        currentPath={`/products/${key}`}
        title={cat.name}
        lead={cat.lead}
        artKey={heroMockup ? undefined : isF ? "noodles" : cat.subs[0]?.art || "jar"}
        mockup={
          heroMockup
            ? {
                src: heroMockup,
                alt: cat.name,
              }
            : undefined
        }
        bg="var(--paper)"
      />

      <section className="pad-s">
        <div className="wrap split">
          <div>
            {cat.intro ? (
              <p className="lead" style={{ marginBottom: "30px" }}>
                {cat.intro}
              </p>
            ) : null}

            {cat.subs.length > 0 ? (
              <nav className="subnav" aria-label="Subcategories">
                {cat.subs.map((s) => (
                  <Link key={s.slug} href={`/products/${cat.slug}/${s.slug}`}>
                    {s.name}
                  </Link>
                ))}
              </nav>
            ) : null}

            {cat.subs.map((s) => {
              const subProducts = cat.products.filter(
                (p) => p.subcategory === s.slug
              );
              return (
                <div key={s.slug} id={s.slug}>
                  <div className="subblock">
                    <div className="pic rv" style={{ background: cat.tint }}>
                      {s.mockup ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={resolveCatalogImage(s.mockup)}
                          alt={s.name}
                          className="prod-mockup"
                        />
                      ) : (
                        <ProductArt kind={s.art} />
                      )}
                    </div>
                    <div>
                      {s.kr ? <span className="k">{s.kr}</span> : null}
                      <h2>
                        <Link
                          href={`/products/${cat.slug}/${s.slug}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {s.name}
                        </Link>
                      </h2>
                      <p>{s.desc}</p>
                      {s.types.length > 0 ? (
                        <div className="types">
                          {s.types.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      ) : null}
                      <p className="muted" style={{ fontSize: ".9rem" }}>
                        We list only products M5C Logs imports or plans to offer.
                      </p>
                      <div className="ctas">
                        <Link
                          className="btn btn-ink btn-sm"
                          href={`/products/${cat.slug}/${s.slug}`}
                        >
                          View products
                        </Link>
                        <Link
                          className="btn btn-o btn-sm"
                          href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(s.name)}`}
                        >
                          Request pricing
                        </Link>
                      </div>
                    </div>
                  </div>

                  {subProducts.length > 0 ? (
                    <div className="cards2" style={{ marginTop: "22px" }}>
                      {subProducts.map((p) => (
                        <ProductCard key={p.id} p={p} />
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}

            {ungroupedProducts.length > 0 ? (
              <div style={{ marginTop: "56px" }}>
                <h2 style={{ fontSize: "2.2rem", marginBottom: "20px" }}>
                  Featured catalogue items
                </h2>
                <div className="cards2">
                  {ungroupedProducts.map((p) => (
                    <ProductCard key={p.id} p={p} />
                  ))}
                </div>
              </div>
            ) : null}

            <h2 style={{ marginTop: "60px", fontSize: "2.4rem" }}>
              Frequently asked questions
            </h2>
            <FaqAccordion items={faqs} />
          </div>

          <aside>
            <div className="side">
              <h3
                style={{
                  color: "var(--ink)",
                  font: "400 1.8rem/1.1 var(--serif)",
                }}
              >
                Stock {isB ? "Korean beauty" : isF ? "Korean food" : cat.name}
              </h3>
              <p>
                Catalogue, pricing tiers and minimum orders for your business.
              </p>
              <Link
                className="btn btn-p"
                href="/partnerships?type=catalogue&go=form"
              >
                Request catalogue
              </Link>
              <WhatsAppButton className="btn btn-ow" />
              <a className="btn btn-ow" href="mailto:korea@m5clogs.com">
                korea@m5clogs.com
              </a>
              <hr />
              {isB || isF ? (
                <Link
                  className="s"
                  href={
                    isB
                      ? "/korean-skincare-wholesale-india"
                      : "/korean-food-wholesale-india"
                  }
                >
                  {isB ? "Korean skincare" : "Korean food"} wholesale →
                </Link>
              ) : null}
              {otherCats.map((c) => (
                <Link className="s" key={c.slug} href={`/products/${c.slug}`}>
                  {c.name.replace("Korean ", "")} →
                </Link>
              ))}
              {POSTS.filter((p) => p.links.includes(key)).length > 0 ? (
                <>
                  <hr />
                  <p style={{ margin: "0 0 8px", fontSize: ".9rem" }}>
                    Read next
                  </p>
                  {POSTS.filter((p) => p.links.includes(key))
                    .slice(0, 2)
                    .map((p) => (
                      <Link
                        className="s"
                        key={p.slug}
                        href={`/insights/${p.slug}`}
                      >
                        {p.title}
                      </Link>
                    ))}
                </>
              ) : null}
            </div>
          </aside>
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
