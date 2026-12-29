import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icons";
import { PageHero, WhatsAppButton } from "@/components/SharedBlocks";
import { ResponsiveImg } from "@/components/ResponsiveImg";
import { ENQ_TYPES, type IconKey } from "@/lib/catalog";
import { BASE_PATH } from "@/lib/config";

export const metadata: Metadata = {
  title: "Korean Products Distributor Partnerships India | M5C Logistics",
  description:
    "Wholesale catalogues, distribution partnerships, bulk orders and brand partnerships for Korean products in India.",
  alternates: { canonical: "/partnerships" },
};

const GROUPS: {
  icon: IconKey;
  title: string;
  who: string;
  desc: React.ReactNode;
}[] = [
  {
    icon: "store",
    title: "Retail",
    who: "Retailers, beauty retailers, supermarkets and food retailers",
    desc: "A curated Korean range with labels, pricing and support for your shelves.",
  },
  {
    icon: "truck",
    title: "Wholesale & distribution",
    who: "Wholesalers and distributors",
    desc: "Regional or category partnerships with trade pricing.",
  },
  {
    icon: "star",
    title: "Salons & clinics",
    who: "Skincare clinics and beauty salons",
    desc: "Professional-friendly skincare for treatment rooms and retail shelves.",
  },
  {
    icon: "box",
    title: "E-commerce",
    who: "Online and marketplace sellers",
    desc: "Steady stock and bulk pricing for online stores.",
  },
  {
    icon: "globe",
    title: "Korean brands",
    who: "Manufacturers and brands in South Korea",
    desc: "An India partner for import and distribution.",
  },
];

export default async function PartnershipsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; cat?: string }>;
}) {
  const sp = await searchParams;
  const type = ENQ_TYPES.some(([v]) => v === sp.type)
    ? sp.type!
    : "catalogue";

  return (
    <>
      <PageHero
        crumbs={[{ label: "Partnerships" }]}
        currentPath="/partnerships"
        title={
          <>
            Business <em>partnerships</em>
          </>
        }
        lead="Ways to work with M5C Logs, whether you sell in India or make products in Korea."
        hg="파트너"
        img="partnerships-banner"
        ctas={false}
      />

      <section className="pad-s">
        <div className="wrap">
          <div
            className="grid4"
            style={{
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            }}
          >
            {GROUPS.map((g, i) => {
              const cardImg =
                (
                  {
                    Retail: "29-bring-korean-products-banner",
                    "Wholesale & distribution": "food-wholesale-banner",
                    "Salons & clinics": "who-we-supply-pharmacy",
                    "E-commerce": "card-ecommerce-sellers",
                    "Korean brands": "22-step1-source",
                  } as Record<string, string>
                )[g.title] || "29-bring-korean-products-banner";
              return (
              <div
                key={g.title}
                className={`bcard rv d${(i % 3) + 1}`}
                style={{ padding: "26px" }}
              >
                <ResponsiveImg
                  name={cardImg}
                  alt={`${g.title} partners`}
                  className="ph card-ph"
                />
                <span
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
                  <Icon name={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <p
                  className="muted"
                  style={{ fontSize: ".85rem", marginBottom: "8px" }}
                >
                  {g.who}
                </p>
                <p style={{ fontSize: ".93rem", margin: 0 }}>{g.desc}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pad-s" style={{ paddingTop: "20px" }}>
        <div className="wrap split">
          <div id="form">
            <EnquiryForm defaultType={type} preselectedCat={sp.cat} />
          </div>

          <div>
            <div
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid var(--line)",
                marginBottom: "24px",
                aspectRatio: "16 / 10",
                background: "#F4F4F4",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE_PATH}/images/site/quote-business-owner-1200.webp`}
                alt="Business owner requesting a wholesale quote"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <h2 style={{ fontSize: "2.4rem" }}>What happens next</h2>
            <ol className="steps">
              <li>
                <b>We review your enquiry</b>
                <span>Your business type, location and categories.</span>
              </li>
              <li>
                <b>We share what fits</b>
                <span>Catalogue, pricing or a partnership proposal.</span>
              </li>
              <li>
                <b>We agree terms</b>
                <span>Order sizes, delivery and support.</span>
              </li>
            </ol>

            <div className="bcard" style={{ marginTop: "20px" }}>
              <h3>Prefer to talk?</h3>
              <p className="muted">
                Message us on WhatsApp, email{" "}
                <a href="mailto:korea@m5clogs.com" style={{ fontWeight: 600 }}>
                  korea@m5clogs.com
                </a>
                , or see our contact details.
              </p>
              <div className="ctas">
                <WhatsAppButton
                  className="btn btn-jade btn-sm"
                  message="Hello M5C Logs, I'd like to discuss a business partnership."
                />
                <a
                  className="btn btn-o btn-sm"
                  href="mailto:korea@m5clogs.com"
                >
                  Email us
                </a>
                <Link className="btn btn-o btn-sm" href="/contact">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
