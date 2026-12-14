import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/SharedBlocks";

export const metadata: Metadata = {
  title: "About M5C Logs.in | Korea to India",
  description:
    "M5C Logs.in connects Korean manufacturers and brands with Indian businesses and shoppers.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        currentPath="/about"
        title={
          <>
            About <em>M5C Logs.in</em>
          </>
        }
        lead="A Korea-to-India sourcing, import and export business, connecting Korean manufacturers and brands with Indian businesses and shoppers."
        hg="소개"
        ctas={false}
      />

      <section className="pad-s">
        <div className="wrap split">
          <div className="prose">
            <h2>Who we are</h2>
            <p>
              M5C Logs.in sources, procures and imports Korean skincare, beauty,
              food and beverages into India, and handles exports from India. We
              work with suppliers in South Korea and with retailers,
              wholesalers, distributors and online sellers across India.
            </p>
            <h2>Our vision</h2>
            <p>
              To make Korean products easy to find in India, through stores
              people already trust, with the quality and reliability they should
              expect.
            </p>
            <h2>Our Korea-to-India focus</h2>
            <p>
              We work on one trade route. That focus lets us understand both
              Korean suppliers and Indian customers, and the trade that connects
              them.
            </p>
            <h2>How we source</h2>
            <p>
              We look for products that suit Indian climates, tastes and price
              points, from reliable suppliers.
            </p>
            <h2>Our commitment to quality</h2>
            <p>
              Products, quantities and shelf life are checked before an order
              ships, and we only promise what we can deliver.
            </p>
            <h2>Our partnerships</h2>
            <p>
              We see Korean brands and Indian businesses as partners rather than
              transactions.{" "}
              <Link href="/partnerships">See partnership options</Link>.
            </p>
            <div className="note">
              <span className="confirm">
                Founding year, team, office and company history to be supplied
                by M5C Logs.
              </span>
            </div>
          </div>

          <aside>
            <div className="side">
              <h3 style={{ color: "#fff", font: "400 1.8rem/1.1 var(--serif)" }}>
                At a glance
              </h3>
              <ul className="ticks" style={{ color: "#E5E7EB" }}>
                <li>Origin: South Korea</li>
                <li>Market: India</li>
                <li>Skincare, beauty, food and beverages</li>
                <li>Sourcing, procurement, import &amp; export</li>
                <li>B2B supply and partnerships</li>
              </ul>
              <Link className="btn btn-p" href="/contact">
                Contact us
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
