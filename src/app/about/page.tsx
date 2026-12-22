import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/SharedBlocks";

export const metadata: Metadata = {
  title: "About M5C Logistics | Korea to India",
  description:
    "Founded in 2023 on 30 years of industry experience, M 5 Continent Logistics Solution Pvt Ltd connects Indian businesses with South Korea and major overseas markets.",
  alternates: { canonical: "/about" },
};

const STATS = [
  { value: "30", label: "years in express and freight" },
  { value: "300+", label: "professionals, India and abroad" },
  { value: "6", label: "international markets" },
  { value: "2023", label: "company incorporated" },
];

const OPERATIONS = [
  {
    title: "Air freight",
    desc: "Air cargo from IGI Delhi, booked and cleared by one desk.",
    href: "/import-distribution",
    art: (
      <svg
        viewBox="0 0 320 150"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <rect width="320" height="150" fill="#F4F4F4" />
        <rect x="0" y="122" width="320" height="28" fill="#E9E6E1" />
        <path
          d="M20 122 C 110 34, 210 26, 300 58"
          fill="none"
          stroke="var(--persimmon)"
          strokeWidth="3"
          strokeDasharray="3 8"
          strokeLinecap="round"
        />
        <g transform="translate(150 38) rotate(-10)">
          <path
            d="M0 16 L90 11 Q105 11 105 18 Q105 25 90 25 L0 21Z"
            fill="#1D1D1D"
          />
          <path d="M44 14 L64 -14 L75 -14 L66 14Z" fill="var(--persimmon)" />
          <path d="M44 23 L64 51 L75 51 L66 23Z" fill="var(--persimmon)" />
          <path d="M2 16 L-9 0 L4 0 L15 16Z" fill="var(--persimmon)" />
        </g>
        <rect x="40" y="88" width="66" height="34" fill="#E3A649" />
        <rect x="57" y="88" width="9" height="34" fill="#B8781F" />
        <rect x="34" y="122" width="78" height="6" fill="#1D1D1D" />
      </svg>
    ),
  },
  {
    title: "Warehousing & cold storage",
    desc: "Ambient, chilled and frozen storage, consolidation and returns.",
    href: "/import-distribution",
    art: (
      <svg
        viewBox="0 0 320 150"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <rect width="320" height="150" fill="#F4F4F4" />
        <rect x="0" y="122" width="320" height="28" fill="#E9E6E1" />
        <path d="M46 58 L124 22 L202 58 V122 H46Z" fill="#1D1D1D" />
        <rect x="68" y="72" width="112" height="50" fill="#FFFFFF" />
        <g fill="#E3A649">
          <rect x="78" y="100" width="22" height="20" />
          <rect x="104" y="100" width="22" height="20" />
          <rect x="130" y="100" width="22" height="20" />
          <rect x="92" y="76" width="22" height="20" />
          <rect x="118" y="76" width="22" height="20" />
        </g>
        <circle
          cx="252"
          cy="72"
          r="30"
          fill="#FFFFFF"
          stroke="var(--persimmon)"
          strokeWidth="4"
        />
        <path
          d="M265 64a14 14 0 1 0 2 14"
          fill="none"
          stroke="var(--persimmon)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Customs clearance",
    desc: "Shipping bills, FSSAI checks and import filings handled before dispatch.",
    href: "/import-distribution",
    art: (
      <svg
        viewBox="0 0 320 150"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <rect width="320" height="150" fill="#F4F4F4" />
        <rect
          x="96"
          y="14"
          width="128"
          height="122"
          rx="8"
          fill="#FFFFFF"
          stroke="#E0DBD3"
          strokeWidth="2"
        />
        <rect x="114" y="30" width="66" height="8" rx="4" fill="#1D1D1D" />
        <g stroke="#C7C2BA" strokeWidth="5" strokeLinecap="round">
          <path d="M136 54h66M136 72h58M136 90h66" />
        </g>
        <g
          fill="none"
          stroke="var(--persimmon)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M114 54l5 5 8-9M114 72l5 5 8-9M114 90l5 5 8-9" />
        </g>
        <g transform="rotate(-12 220 112)">
          <rect
            x="176"
            y="95"
            width="88"
            height="34"
            rx="6"
            fill="none"
            stroke="var(--persimmon)"
            strokeWidth="3.5"
          />
          <text
            x="220"
            y="117"
            textAnchor="middle"
            fontFamily="var(--sans)"
            fontWeight="700"
            fontSize="14"
            fill="var(--persimmon)"
          >
            CLEARED
          </text>
        </g>
      </svg>
    ),
  },
  {
    title: "Sea freight",
    desc: "FCL, LCL and reefer containers between Korea and Delhi NCR ports.",
    href: "/import-distribution",
    art: (
      <svg
        viewBox="0 0 320 150"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <rect width="320" height="150" fill="#F4F4F4" />
        <rect y="110" width="320" height="40" fill="#F8D8DE" />
        <path
          d="M0 112 Q 20 105 40 112 T 80 112 T 120 112 T 160 112 T 200 112 T 240 112 T 280 112 T 320 112"
          fill="none"
          stroke="var(--persimmon)"
          strokeWidth="2"
          strokeOpacity=".45"
        />
        <path d="M50 82 H272 L252 118 H70Z" fill="#1D1D1D" />
        <rect x="80" y="50" width="52" height="32" fill="var(--persimmon)" />
        <rect x="136" y="50" width="52" height="32" fill="#BDBDBD" />
        <rect x="192" y="50" width="52" height="32" fill="var(--persimmon)" />
        <rect
          x="108"
          y="22"
          width="52"
          height="28"
          fill="#1D1D1D"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <rect x="164" y="22" width="52" height="28" fill="var(--persimmon)" />
        <rect x="250" y="34" width="16" height="48" fill="#BDBDBD" />
      </svg>
    ),
  },
];

const LEADERS = [
  {
    initials: "MS",
    name: "Mandeep Singal",
    role: "Managing Director and founder",
    bio: "Brings 30 years of express and freight experience. Sets the company's direction, builds its air, postal and express carrier partnerships, and leads expansion into new overseas markets.",
  },
  {
    initials: "CS",
    name: "Chirag Singal",
    role: "Director",
    bio: "A decade in logistics, focused on sales growth, pricing and the import business. Keeps rates competitive, billing accurate and the team aligned with what clients need.",
  },
  {
    initials: "MS",
    name: "Mansi Shekhawat",
    role: "Overseas Business Development Manager, Imports",
    bio: "Leads M5C's Korea import vertical, building a direct Korea-to-India trade lane for K-beauty, K-food and allied categories. Fluent in Korean, she coordinates directly with Korean suppliers while M5C manages freight, clearance, warehousing and delivery.",
  },
];

const MARKETS = [
  { code: "KR", label: "Korea, imports" },
  { code: "UK", label: "United Kingdom" },
  { code: "EU", label: "Europe" },
  { code: "US", label: "United States" },
  { code: "CA", label: "Canada" },
  { code: "AU", label: "Australia" },
];

const HUBS = [
  { city: "Delhi", note: "head office" },
  { city: "Ahmedabad", note: "" },
  { city: "Mumbai", note: "" },
  { city: "Ludhiana", note: "" },
];

const VALUES = [
  {
    title: "Route over brand",
    desc: "No carrier gets every parcel. Each shipment goes where it costs least and arrives as promised.",
  },
  {
    title: "Compliant clearance",
    desc: "A shipment is only as good as its paperwork. We check before we move.",
  },
  {
    title: "Fair, clear pricing",
    desc: "Starting rates published, volumetric weight shown, no fees after pickup.",
  },
  {
    title: "Long-term relationships",
    desc: "A named desk on WhatsApp and phone, with escalation to the directors.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        currentPath="/about"
        title={
          <>
            Three decades of express and freight,{" "}
            <em>built into one company</em>
          </>
        }
        lead="Founded in 2023 on 30 years of industry experience, M5C Logistics connects Indian businesses with five major overseas markets — backed by 300+ professionals in India and abroad, and a dedicated imports lane from South Korea."
        hg="소개"
        ctas={false}
      />

      {/* Stats Strip */}
      <section style={{ padding: "12px 0 36px" }}>
        <div className="wrap">
          <div
            role="list"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "16px",
            }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                role="listitem"
                className="about-card"
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: "12px",
                  padding: "22px 24px",
                }}
              >
                <b
                  style={{
                    display: "block",
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(2rem, 3.2vw, 2.6rem)",
                    lineHeight: 1.05,
                    color: "var(--persimmon)",
                    marginBottom: "6px",
                  }}
                >
                  {s.value}
                </b>
                <span className="muted" style={{ fontSize: ".9rem" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="pad-s" aria-labelledby="story-h">
        <div className="wrap split">
          <div className="prose">
            <h2 id="story-h">Our story</h2>
            <p>
              M5C Logistics began with a simple idea: Indian exporters and
              importers deserve a logistics partner who knows every route and
              every rule, and who stays accountable after pickup. Our founders
              spent three decades inside the express and freight industry,
              building carrier relationships and learning where shipments go
              wrong.
            </p>
            <p>
              In 2023 that experience became{" "}
              <strong>M 5 Continent Logistics Solution Pvt Ltd</strong>. From a
              head office in Delhi and hubs in Ahmedabad, Mumbai and Ludhiana,
              we move air freight, sea freight, express parcels and e-commerce
              orders to five major overseas markets, with a dedicated sourcing,
              import and distribution lane from South Korea.
            </p>
            <p>
              We grew by keeping three promises: reliable transit, compliant
              clearance and fair, transparent pricing. They still guide every
              quote we send — whether you&apos;re stocking Korean skincare,
              ramyeon and cold-chain foods in India or shipping goods overseas.
            </p>
          </div>

          <aside>
            <div className="side">
              <h3
                style={{
                  color: "var(--ink)",
                  font: "400 1.65rem/1.15 var(--serif)",
                  marginBottom: "10px",
                }}
              >
                Our commitment
              </h3>
              <p
                style={{
                  fontSize: "1.02rem",
                  lineHeight: 1.55,
                  color: "var(--ink)",
                  marginBottom: "8px",
                }}
              >
                &ldquo;Strong relationships with clients and partners, clear
                pricing, and a team that delivers on every commitment.&rdquo;
              </p>
              <p
                className="muted"
                style={{ fontSize: ".85rem", marginBottom: "18px" }}
              >
                — The M5C leadership team
              </p>
              <hr />
              <ul className="ticks" style={{ color: "var(--ink)" }}>
                <li>Korea-to-India sourcing &amp; import</li>
                <li>Skincare, beauty, food &amp; cold-chain</li>
                <li>Air, sea, warehousing &amp; customs</li>
                <li>B2B supply and partnerships</li>
              </ul>
              <Link className="btn btn-p" href="/contact">
                Contact the desk
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Inside Our Operations */}
      <section
        aria-labelledby="ops-h"
        style={{
          padding: "56px 0",
          background: "var(--paper)",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="wrap">
          <div style={{ maxWidth: "620px", marginBottom: "28px" }}>
            <span className="eyebrow">Operations</span>
            <h2 id="ops-h" style={{ margin: "6px 0 8px" }}>
              Inside our operations
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              From the cargo terminal to the customs desk, every step is handled
              by our own team.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {OPERATIONS.map((op) => (
              <Link
                key={op.title}
                href={op.href}
                className="about-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <div className="op-media" style={{ height: "150px", background: "#F4F4F4" }}>
                  {op.art}
                </div>
                <div style={{ padding: "18px 20px" }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem" }}>
                    {op.title}
                  </h3>
                  <p
                    className="muted"
                    style={{ margin: 0, fontSize: ".9rem", lineHeight: 1.5 }}
                  >
                    {op.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section aria-labelledby="lead-h" style={{ padding: "56px 0" }}>
        <div className="wrap">
          <div style={{ maxWidth: "620px", marginBottom: "32px" }}>
            <span className="eyebrow">Leadership</span>
            <h2 id="lead-h" style={{ margin: "6px 0 8px" }}>
              Our Team
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              Long industry experience, with hands-on management of every lane.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "24px",
            }}
          >
            {LEADERS.map((l, idx) => {
              const tags =
                idx === 0
                  ? ["Strategy", "30 yrs exp.", "Carrier network"]
                  : idx === 1
                    ? ["Sales & Pricing", "10 yrs exp.", "Imports"]
                    : ["Korea → India", "Fluent Korean", "Sourcing & MOQ"];
              return (
                <article
                  key={l.name}
                  className="about-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    background: "#fff",
                    border: "1px solid var(--line)",
                    borderTop: "3px solid var(--persimmon)",
                    borderRadius: "14px",
                    padding: "28px 26px 24px",
                    boxShadow: "0 10px 30px -22px rgba(17,17,17,.16)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      marginBottom: "18px",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "999px",
                        background: "var(--ink)",
                        color: "#fff",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 700,
                        fontSize: "1.05rem",
                        letterSpacing: "0.03em",
                        flexShrink: 0,
                        boxShadow: "0 0 0 4px var(--paper)",
                      }}
                    >
                      {l.initials}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <h3 style={{ margin: "0 0 4px", fontSize: "1.28rem", lineHeight: 1.15 }}>
                        {l.name}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: ".8rem",
                          fontWeight: 600,
                          color: "var(--persimmon)",
                          lineHeight: 1.3,
                        }}
                      >
                        {l.role}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      height: "1px",
                      background: "var(--line)",
                      marginBottom: "16px",
                    }}
                  />

                  <p
                    className="muted"
                    style={{
                      margin: "0 0 20px",
                      fontSize: ".93rem",
                      lineHeight: 1.62,
                    }}
                  >
                    {l.bio}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                      marginTop: "auto",
                    }}
                  >
                    {tags.map((tag) => (
                      <span
                        key={tag}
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
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Reach & India Hubs */}
      <section
        aria-labelledby="reach-h"
        style={{
          padding: "56px 0",
          background: "var(--paper)",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="wrap">
          <div style={{ maxWidth: "620px", marginBottom: "28px" }}>
            <span className="eyebrow">Network</span>
            <h2 id="reach-h" style={{ margin: "6px 0 8px" }}>
              Global reach
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              Exports from India to five major markets, plus an imports lane
              from Korea.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "14px",
              marginBottom: "32px",
            }}
          >
            {MARKETS.map((m) => (
              <div
                key={m.code}
                className="about-card"
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: "10px",
                  padding: "18px 20px",
                }}
              >
                <b
                  style={{
                    display: "block",
                    fontSize: "1.5rem",
                    color: m.code === "KR" ? "var(--persimmon)" : "var(--ink)",
                    lineHeight: 1.1,
                    marginBottom: "4px",
                  }}
                >
                  {m.code}
                </b>
                <span className="muted" style={{ fontSize: ".88rem" }}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          <div>
            <h3 style={{ fontSize: "1.2rem", margin: "0 0 12px" }}>
              India hubs
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {HUBS.map((h) => (
                <span
                  key={h.city}
                  style={{
                    background: "#fff",
                    border: "1px solid var(--line)",
                    borderRadius: "999px",
                    padding: "8px 16px",
                    fontSize: ".9rem",
                  }}
                >
                  <b>{h.city}</b>
                  {h.note ? (
                    <span className="muted"> ({h.note})</span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section aria-labelledby="believe-h" style={{ padding: "56px 0 36px" }}>
        <div className="wrap">
          <div style={{ maxWidth: "620px", marginBottom: "28px" }}>
            <span className="eyebrow">Values</span>
            <h2 id="believe-h" style={{ margin: "6px 0 0" }}>
              What we believe
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "18px",
            }}
          >
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="about-card"
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: "12px",
                  padding: "22px",
                }}
              >
                <h3 style={{ margin: "0 0 8px", fontSize: "1.18rem" }}>
                  {v.title}
                </h3>
                <p
                  className="muted"
                  style={{ margin: 0, fontSize: ".9rem", lineHeight: 1.55 }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
