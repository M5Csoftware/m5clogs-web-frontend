import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { BrandWall, PageHero } from "@/components/SharedBlocks";
import type { IconKey } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Korean Brands in India | M5C Logs.in",
  description:
    "The Korean skincare, beauty and food brands M5C Logs.in represents in India.",
  alternates: { canonical: "/brands" },
};

const BRAND_INCLUDES: [IconKey, string, string][] = [
  [
    "globe",
    "Brand story",
    "Who they are and where in Korea they make their products.",
  ],
  [
    "box",
    "Categories",
    "Which skincare, beauty, food or drink ranges are available.",
  ],
  [
    "star",
    "Featured products",
    "Hero products, sizes and specifications.",
  ],
  [
    "handshake",
    "Partnership",
    "How to order and who can stock it in India.",
  ],
];

export default function BrandsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Brands" }]}
        currentPath="/brands"
        title={
          <>
            Our <em>Korean</em> brands
          </>
        }
        lead="The Korean brands M5C Logs represents in India. Each brand will appear here with its own logos and product details."
        hg="브랜드"
      />

      <section className="pad-s">
        <div className="wrap">
          <div
            className="other rv"
            style={{
              margin: "0 0 34px",
              borderStyle: "solid",
              background: "#FFF8E1",
              borderColor: "#EBD898",
            }}
          >
            <p>
              <b>Portfolio coming soon.</b> Brand partnerships are being
              finalised. Each brand will appear here once confirmed.
            </p>
          </div>

          <BrandWall />

          <h2 style={{ marginTop: "80px" }}>What each brand page will include</h2>
          <div className="grid4" style={{ marginTop: "30px" }}>
            {BRAND_INCLUDES.map(([ic, title, desc], i) => (
              <div
                key={title}
                className={`bcard rv d${(i % 3) + 1}`}
                style={{ padding: "26px" }}
              >
                <span
                  className="ic"
                  style={{
                    width: "46px",
                    height: "46px",
                    borderRadius: "14px",
                    background: "var(--celadon-l)",
                    color: "var(--jade)",
                    display: "grid",
                    placeItems: "center",
                    marginBottom: "14px",
                  }}
                >
                  <Icon name={ic} />
                </span>
                <h3>{title}</h3>
                <p className="muted" style={{ margin: 0, fontSize: ".93rem" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bpanel" style={{ marginTop: "50px" }}>
            <div className="bcard ink rv" style={{ gridColumn: "1/-1" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "30px",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <div>
                  <span
                    className="eyebrow"
                    style={{ color: "var(--celadon)" }}
                  >
                    Korean manufacturers <span className="kr">제조사</span>
                  </span>
                  <h2 style={{ color: "#fff", margin: 0 }}>
                    Bring your brand to India.
                  </h2>
                  <p style={{ marginTop: "12px" }}>
                    We&apos;ll explain how we&apos;d source, import and take
                    your products to market in India.
                  </p>
                </div>
                <Link
                  className="btn btn-p"
                  href="/partnerships?type=brand&go=form"
                >
                  Brand partnership enquiry <Icon name="arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
