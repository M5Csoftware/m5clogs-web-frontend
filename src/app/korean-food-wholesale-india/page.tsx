import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icons";
import {
  FaqAccordion,
  LatestInsights,
  PageHero,
  type FaqItem,
} from "@/components/SharedBlocks";
import { ResponsiveImg } from "@/components/ResponsiveImg";
import { CATS } from "@/lib/catalog";
import { BASE_PATH } from "@/lib/config";

export const metadata: Metadata = {
  title: "Korean Food & Snacks Wholesale Supplier in India | M5C Logistics",
  description:
    "Wholesale Korean ramyeon, snacks, sauces, seaweed, drinks and frozen specialty foods for supermarkets, food retailers and distributors in India.",
  alternates: { canonical: "/korean-food-wholesale-india" },
};

const WHO = [
  "Supermarkets and hypermarkets",
  "Gourmet and specialty food stores",
  "Cafés, restaurants and Korean food outlets",
  "Quick-commerce and online grocery sellers",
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
    a: "MOQs depend on the product and pack format. Tell us what you're looking for and we'll share options.",
    plainA:
      "MOQs depend on the product and pack format. Tell us what you're looking for and we'll share options.",
  },
  {
    q: "Can I mix products in one order?",
    a: "Mixed-carton and multi-SKU orders can be arranged depending on the range.",
    plainA:
      "Mixed-carton and multi-SKU orders can be arranged depending on the range.",
  },
];

export default function KoreanFoodWholesalePage() {
  const cat = CATS["food-beverages"];

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Products" },
          { label: cat.name, href: "/products/food-beverages" },
          { label: "Wholesale" },
        ]}
        currentPath="/korean-food-wholesale-india"
        title="Korean food & snacks wholesale in India"
        lead="Supply of Korean ramyeon, snacks, sauces, seaweed, drinks and frozen specialty foods for Indian businesses, sourced and imported from Korea."
        artKey="snacks"
        img="food-wholesale-banner"
      />

      <section className="pad-s">
        <div className="wrap split">
          <div>
            <h2 style={{ fontSize: "2.4rem" }}>Who we supply</h2>
            <ul className="ticks">
              {WHO.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <ResponsiveImg
              name="29-bring-korean-products-banner"
              alt="Shopkeeper stocking Korean food products"
              className="ph wide-ph"
            />

            <h2 style={{ fontSize: "2.4rem", marginTop: "44px" }}>
              What you can order
            </h2>
            <div className="cards2">
              {cat.subs.map((s) => (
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

      <LatestInsights count={3} title="Guides for food retailers" />
    </>
  );
}
