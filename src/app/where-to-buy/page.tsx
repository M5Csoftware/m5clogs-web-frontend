import type { Metadata } from "next";
import Link from "next/link";
import { AvailabilityForm } from "@/components/AvailabilityForm";
import { ProductArt } from "@/components/ProductArt";
import { PageHero } from "@/components/SharedBlocks";
import { CATS, type CategoryKey } from "@/lib/catalog";
import { CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Where to Buy Korean Products | M5C Logs.in",
  description:
    "Find where to buy Korean skincare, beauty and food products from M5C Logs.in.",
  alternates: { canonical: "/where-to-buy" },
};

export default function WhereToBuyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Where to buy" }]}
        currentPath="/where-to-buy"
        title={
          <>
            Where to <em>buy</em>
          </>
        }
        lead="Looking for Korean products from M5C Logs as a shopper? Here's how to find them."
        hg="구매"
        ctas={false}
      />

      <section className="pad-s">
        <div className="wrap split">
          <div>
            <div className="bcard">
              <h3 style={{ font: "400 2rem/1.1 var(--serif)" }}>
                Retail partners
              </h3>
              <p className="muted">
                {CONFIG.directToConsumer
                  ? "Shop online or find a store near you."
                  : "Our products will be available through retail and online partners. The list will appear here as partners are confirmed."}{" "}
                <span className="confirm">
                  [direct consumer sales and retail partners to confirm]
                </span>
              </p>
              <div
                className="logos"
                style={{
                  gridTemplateColumns: "repeat(3,1fr)",
                  marginTop: "20px",
                }}
              >
                {[1, 2, 3].map((i) => (
                  <div key={i}>
                    Retail partner
                    <br />
                    <span className="confirm">[partner {i}]</span>
                  </div>
                ))}
              </div>
            </div>

            <h2 style={{ fontSize: "2.4rem", marginTop: "50px" }}>
              Browse the range
            </h2>
            <div className="duo" style={{ marginTop: "20px" }}>
              {(Object.entries(CATS) as [CategoryKey, (typeof CATS)[CategoryKey]][]).map(
                ([k, c]) => (
                  <Link className="sub" key={k} href={`/products/${k}`}>
                    <div
                      className="pic"
                      style={{ background: c.tint, aspectRatio: "16/9" }}
                    >
                      <ProductArt
                        kind={k === "skincare-beauty" ? "cream" : "noodles"}
                        style={{ width: "40%" }}
                      />
                    </div>
                    <span className="k">{c.kr}</span>
                    <h3>{c.name}</h3>
                    <p>{c.lead}</p>
                  </Link>
                )
              )}
            </div>
          </div>

          <aside>
            <AvailabilityForm />
          </aside>
        </div>
      </section>
    </>
  );
}
