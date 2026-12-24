import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icons";
import {
  FaqAccordion,
  LatestInsights,
  PageHero,
  type FaqItem,
} from "@/components/SharedBlocks";
import { CATS } from "@/lib/catalog";
import { BASE_PATH } from "@/lib/config";

export const metadata: Metadata = {
  title: "Korean Skincare Wholesale Supplier in India | M5C Logistics",
  description:
    "Wholesale Korean skincare and beauty products for retailers, pharmacies, salons and online sellers in India.",
  alternates: { canonical: "/korean-skincare-wholesale-india" },
};

const WHO = [
  "Beauty and cosmetics retailers",
  "Pharmacies",
  "Skincare clinics and salons",
  "E-commerce and marketplace sellers",
  "Regional distributors",
];

const FAQS: FaqItem[] = [
  {
    q: "Do you procure on request?",
    a: "Yes. If a product isn't in our catalogue, we can source and procure it from Korea for you.",
    plainA:
      "Yes. If a product isn't in our catalogue, we can source and procure it from Korea for you.",
  },
  {
    q: "What are your minimum order quantities?",
    a: "MOQs depend on the brand and category. Share your store type and we'll send our starter list.",
    plainA:
      "MOQs depend on the brand and category. Share your store type and we'll send our starter list.",
  },
  {
    q: "Do you offer marketing support?",
    a: "Shelf talkers, samples and product training are available on request for retail partners.",
    plainA:
      "Shelf talkers, samples and product training are available on request for retail partners.",
  },
];

export default function KoreanSkincareWholesalePage() {
  const cat = CATS["skincare-beauty"];

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Products" },
          { label: cat.name, href: "/products/skincare-beauty" },
          { label: "Wholesale" },
        ]}
        currentPath="/korean-skincare-wholesale-india"
        title="Korean skincare & beauty wholesale in India"
        lead="Supply of Korean cleansers, serums, sunscreens, masks and more for Indian businesses, sourced and imported from Korea."
        artKey="sunscreen"
      />

      <section className="pad-s">
        <div className="wrap split">
          <div>
            <div
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid var(--line)",
                marginBottom: "28px",
                aspectRatio: "16 / 8",
                background: "#F4F4F4",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE_PATH}/images/site/fba-pallet-1200.webp`}
                alt="Wholesale skincare pallet ready for retail distribution"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <h2 style={{ fontSize: "2.4rem" }}>Who we supply</h2>
            <ul className="ticks">
              {WHO.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>

            <h2 style={{ fontSize: "2.4rem", marginTop: "44px" }}>
              What you can order
            </h2>
            <div className="cards2">
              {cat.subs.slice(0, 6).map((s) => (
                <div key={s.slug}>
                  <span className="ic">
                    <Icon name="box" />
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>

            <h2 style={{ fontSize: "2.4rem" }}>How wholesale works</h2>
            <ol className="steps">
              <li>
                <b>Send an enquiry</b>
                <span>
                  Tell us your business type, location and categories.
                </span>
              </li>
              <li>
                <b>Receive catalogue and pricing</b>
                <span>Trade prices, MOQs and lead times.</span>
              </li>
              <li>
                <b>Confirm your order</b>
                <span>Payment terms.</span>
              </li>
              <li>
                <b>Delivery</b>
                <span>To your store or warehouse.</span>
              </li>
            </ol>

            <h2 style={{ fontSize: "2.4rem", marginTop: "44px" }}>Questions</h2>
            <FaqAccordion items={FAQS} />
          </div>

          <aside>
            <EnquiryForm
              defaultType="catalogue"
              compact
              preselectedCat={cat.name}
            />
          </aside>
        </div>
      </section>

      <LatestInsights count={3} title="Guides for beauty retailers" />
    </>
  );
}
