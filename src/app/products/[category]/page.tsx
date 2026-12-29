import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/ProductArt";
import { ResponsiveImg } from "@/components/ResponsiveImg";
import {
  CtaBand,
  FaqAccordion,
  PageHero,
  WhatsAppButton,
  type FaqItem,
} from "@/components/SharedBlocks";
import { POSTS } from "@/lib/insights";
import { getLiveCategory, resolveCatalogImage } from "@/lib/liveCatalog";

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
        artKey={
          heroMockup ? undefined : isF ? "noodles" : cat.subs[0]?.art || "jar"
        }
        img={isB ? "skincare-page-banner" : isF ? "food-page-banner" : undefined}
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
              <p className="lead" style={{ marginBottom: "28px" }}>
                {cat.intro}
              </p>
            ) : null}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "20px",
              }}
            >
              {cat.subs.map((s) => {
                const subCount = cat.products.filter(
                  (p) => p.subcategory === s.slug,
                ).length;
                return (
                  <article
                    key={s.slug}
                    id={s.slug}
                    className="cat-card"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      background: "#fff",
                      border: "1px solid var(--line)",
                      borderRadius: "14px",
                      overflow: "hidden",
                    }}
                  >
                    <Link
                      href={`/products/${cat.slug}/${s.slug}`}
                      className="cat-media"
                      style={{
                        position: "relative",
                        height: "196px",
                        background: cat.tint,
                        display: "grid",
                        placeItems: "center",
                        padding: "20px",
                        textDecoration: "none",
                        borderBottom: "1px solid var(--line)",
                      }}
                    >
                      {subCount > 0 ? (
                        <span
                          style={{
                            position: "absolute",
                            top: "12px",
                            right: "12px",
                            background: "#fff",
                            border: "1px solid var(--line)",
                            color: "var(--ink)",
                            fontSize: ".74rem",
                            fontWeight: 700,
                            padding: "4px 10px",
                            borderRadius: "999px",
                            zIndex: 2,
                          }}
                        >
                          {subCount} {subCount === 1 ? "item" : "items"}
                        </span>
                      ) : null}
                      {s.mockup ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={resolveCatalogImage(s.mockup)}
                          alt={s.name}
                          style={{
                            maxHeight: "148px",
                            maxWidth: "100%",
                            objectFit: "contain",
                            mixBlendMode: "multiply",
                          }}
                        />
                      ) : (
                        (() => {
                          const v2SubMap: Record<string, string> = {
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
                          const v2Name = v2SubMap[s.slug];
                          return v2Name ? (
                            <ResponsiveImg
                              name={v2Name}
                              alt={s.name}
                              className="ph fill"
                            />
                          ) : (
                            <div
                              style={{
                                width: "110px",
                                height: "110px",
                                color: "var(--ink)",
                              }}
                            >
                              <ProductArt kind={s.art} />
                            </div>
                          );
                        })()
                      )}
                    </Link>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        flex: 1,
                        padding: "20px",
                        gap: "10px",
                      }}
                    >
                      <div>
                        {s.kr ? (
                          <span
                            className="kr"
                            style={{
                              fontSize: ".8rem",
                              color: "var(--persimmon)",
                              display: "block",
                              marginBottom: "4px",
                            }}
                          >
                            {s.kr}
                          </span>
                        ) : null}
                        <h2
                          style={{
                            fontSize: "1.42rem",
                            lineHeight: 1.2,
                            margin: 0,
                          }}
                        >
                          <Link
                            href={`/products/${cat.slug}/${s.slug}`}
                            style={{ color: "inherit", textDecoration: "none" }}
                          >
                            {s.name}
                          </Link>
                        </h2>
                      </div>

                      <p
                        className="muted"
                        style={{
                          fontSize: ".9rem",
                          lineHeight: 1.5,
                          margin: 0,
                        }}
                      >
                        {s.desc}
                      </p>

                      {s.types.length > 0 ? (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "6px",
                            marginTop: "2px",
                          }}
                        >
                          {s.types.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              style={{
                                fontSize: ".75rem",
                                fontWeight: 500,
                                padding: "4px 10px",
                                borderRadius: "999px",
                                background: "var(--paper)",
                                border: "1px solid var(--line)",
                                color: "var(--ink)",
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          flexWrap: "wrap",
                          marginTop: "auto",
                          paddingTop: "14px",
                        }}
                      >
                        <Link
                          className="btn btn-ink btn-sm"
                          href={`/products/${cat.slug}/${s.slug}`}
                          style={{ flex: 1, justifyContent: "center" }}
                        >
                          View products →
                        </Link>
                        <Link
                          className="btn btn-sm"
                          href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(s.name)}`}
                          style={{
                            border: "1px solid var(--line)",
                            background: "#fff",
                            color: "var(--ink)",
                          }}
                        >
                          Pricing
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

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
