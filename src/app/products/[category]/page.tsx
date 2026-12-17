import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogProductsGrid } from "@/components/CatalogProductsGrid";
import { Icon } from "@/components/Icons";
import { ProductArt } from "@/components/ProductArt";
import {
  CtaBand,
  FaqAccordion,
  PageHero,
  WhatsAppButton,
  type FaqItem,
} from "@/components/SharedBlocks";
import { BASE_PATH } from "@/lib/config";
import { CATS, type CategoryKey } from "@/lib/catalog";
import { POSTS } from "@/lib/insights";

export function generateStaticParams() {
  return [{ category: "skincare-beauty" }, { category: "food-beverages" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (category === "skincare-beauty") {
    return {
      title: "Korean Skincare & Beauty Products in India | M5C Logistics",
      description:
        "Korean cleansers, toners, serums, moisturisers, sunscreens, sheet masks and personal care, imported for Indian retailers and salons.",
      alternates: { canonical: "/products/skincare-beauty" },
    };
  }
  if (category === "food-beverages") {
    return {
      title: "Korean Food, Snacks & Beverages in India | M5C Logistics",
      description:
        "Korean ramyeon, snacks, sauces, seaweed, drinks and ready-to-eat products, imported for Indian retailers and distributors.",
      alternates: { canonical: "/products/food-beverages" },
    };
  }
  return { title: "Page not found | M5C Logistics" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (category !== "skincare-beauty" && category !== "food-beverages") {
    notFound();
  }

  const key: CategoryKey = category;
  const cat = CATS[key];
  const isB = key === "skincare-beauty";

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
    : [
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
      ];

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
        artKey={isB ? undefined : "noodles"}
        mockup={
          isB
            ? {
                src: "/images/products/snail-96-essence.png",
                alt: "Korean Skincare & Beauty",
              }
            : undefined
        }
        bg="var(--paper)"
      />

      <section className="pad-s">
        <div className="wrap split">
          <div>
            <p className="lead" style={{ marginBottom: "30px" }}>
              {cat.intro}
            </p>
            <nav className="subnav" aria-label="Subcategories">
              {cat.subs.map((s) => (
                <a key={s.slug} href={`#${s.slug}`}>
                  {s.name}
                </a>
              ))}
            </nav>

            {cat.subs.map((s) => (
              <div className="subblock" id={s.slug} key={s.slug}>
                <div className="pic rv" style={{ background: cat.tint }}>
                  {s.mockup ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={`${BASE_PATH}${s.mockup}`}
                      alt={s.name}
                      className="prod-mockup"
                    />
                  ) : (
                    <ProductArt kind={s.art} />
                  )}
                </div>
                <div>
                  <span className="k">{s.kr}</span>
                  <h2>{s.name}</h2>
                  <p>{s.desc}</p>
                  <div className="types">
                    {s.types.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <p className="muted" style={{ fontSize: ".9rem" }}>
                    We list only products M5C Logs imports or plans to offer.
                  </p>
                  <div className="ctas">
                    <Link
                      className="btn btn-ink btn-sm"
                      href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(s.name)}`}
                    >
                      Request pricing
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            <CatalogProductsGrid category={key} />

            <h2 style={{ marginTop: "60px", fontSize: "2.4rem" }}>
              Frequently asked questions
            </h2>
            <FaqAccordion items={faqs} />
          </div>

          <aside>
            <div className="side">
              <h3 style={{ color: "var(--ink)", font: "400 1.8rem/1.1 var(--serif)" }}>
                Stock {isB ? "Korean beauty" : "Korean food"}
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
              <a
                className="btn btn-ow"
                href="mailto:korea@m5clogs.com"
              >
                korea@m5clogs.com
              </a>
              <hr />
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
              <Link
                className="s"
                href={`/products/${isB ? "food-beverages" : "skincare-beauty"}`}
              >
                {isB ? "Food & beverages" : "Skincare & beauty"} →
              </Link>
              <hr />
              <p style={{ margin: "0 0 8px", fontSize: ".9rem" }}>Read next</p>
              {POSTS.filter((p) => p.links.includes(key))
                .slice(0, 2)
                .map((p) => (
                  <Link className="s" key={p.slug} href={`/insights/${p.slug}`}>
                    {p.title}
                  </Link>
                ))}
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
