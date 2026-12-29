import Link from "next/link";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Icon } from "@/components/Icons";
import { ProductArt } from "@/components/ProductArt";
import { ResponsiveImg } from "@/components/ResponsiveImg";
import {
  BrandWall,
  CtaBand,
  LatestInsights,
} from "@/components/SharedBlocks";
import { SubcategoryRailSection } from "@/components/SubcategoryRail";
import { BASE_PATH } from "@/lib/config";
import { CAPABILITIES, CATS, PATHS, PROCESS } from "@/lib/catalog";
import { getLiveCatalog } from "@/lib/liveCatalog";

export const dynamic = "force-dynamic";

const MARQUEE_ITEMS: [string, string][] = [
  ["Skincare", "스킨케어"],
  ["Ramyeon", "라면"],
  ["Sunscreen", "선크림"],
  ["Gochujang", "고추장"],
  ["Sheet masks", "마스크"],
  ["Seaweed", "김"],
  ["Serums", "세럼"],
  ["Banana milk", "우유"],
  ["Kimchi", "김치"],
  ["Snacks", "과자"],
];

const AUDIENCE_TAGS = [
  "Retailers",
  "Wholesalers",
  "Distributors",
  "Beauty retailers",
  "Skincare clinics & salons",
  "Supermarkets",
  "Food retailers",
  "E-commerce sellers",
  "Korean manufacturers & brands",
];

export default async function HomePage() {
  const liveCats = await getLiveCatalog();
  const beautyCat = liveCats.find((c) => c.slug === "skincare-beauty");
  const foodCat = liveCats.find((c) => c.slug === "food-beverages");
  const extraCats = liveCats.filter(
    (c) => c.slug !== "skincare-beauty" && c.slug !== "food-beverages"
  );
  const beautySubs = beautyCat ? beautyCat.subs : CATS["skincare-beauty"].subs;
  const foodSubs = foodCat ? foodCat.subs : CATS["food-beverages"].subs;

  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="photo">
            <ResponsiveImg
              name="01-hero-background-air-sea"
              alt=""
              loading="eager"
            />
          </span>
          <span className="blob b1" />
          <span className="blob b2" />
          <span className="blob b3" />
          <span className="grid" />
          <span className="beam" />
          <HeroCanvas />
        </div>
        <div className="wrap in">
          <div>
            <p className="kr-line rv">
              <span className="pd" />
              <b>Korea → India import partner</b>
              <span lang="ko">한국의 좋은 것을, 인도로</span>
            </p>
            <h1 className="rv d1">
              <span className="ln">Bringing Korea&apos;s</span>{" "}
              <span className="ln">
                <em>finest</em> to India.
              </span>
            </h1>
            <p className="lead rv d2">
              M5C Logistics sources, procures and imports Korean skincare, beauty,
              food and beverages, and connects Korean brands with India&apos;s
              retailers, wholesalers, distributors and shoppers.
            </p>
            <div className="ctas rv d3">
              <Link
                className="btn btn-p"
                href="/partnerships?type=catalogue&go=form"
              >
                Request wholesale catalogue <Icon name="arrow" />
              </Link>
              <Link className="btn btn-o" href="/products/skincare-beauty">
                Explore products
              </Link>
            </div>
            <div className="meta rv d3">
              <div>
                <b>Korea&apos;s key hubs</b>
                <span>Seoul · Busan · Incheon · ICN</span>
              </div>
              <div>
                <b>B2B first</b>
                <span>Retail, wholesale, distribution</span>
              </div>
              <div>
                <b>Three worlds</b>
                <span>Beauty, food and appliances</span>
              </div>
            </div>
          </div>

          <div className="hglobe rv d2">
            <div className="hg-chip c1" aria-hidden="true">
              <span className="kr">뷰티 · 스킨케어</span>
              <b>K-Beauty</b>
              <small>Skincare &amp; personal care</small>
            </div>
            <div className="hg-chip c2" aria-hidden="true">
              <span className="kr">식품 · 음료</span>
              <b>K-Food</b>
              <small>Snacks, sauces &amp; beverages</small>
            </div>
            <div className="hg-chip c3" aria-hidden="true">
              <span className="row">
                <span className="dot" />
                <b>Korea → India</b>
              </span>
              <small>
                Busan · Incheon · ICN → Nhava Sheva · Mundra · DEL · BOM
              </small>
            </div>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="tr">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(([en, kr], idx) => (
              <span key={`${en}-${idx}`}>
                {en} <span className="kr">{kr}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="wrap intro">
          <div>
            <span className="eyebrow">
              Who we are <span className="kr">소개</span>
            </span>
            <h2 className="rv">
              A bridge between <em>Korea</em> and India.
            </h2>
            <ResponsiveImg
              name="02-who-we-are"
              alt="Checking a carton of imported Korean skincare and food products in India"
              className="ph intro-ph rv d1"
            />
          </div>
          <div>
            <p className="big rv d1">
              M5C Logistics is a Korea-to-India sourcing, import and export
              business. We find Korean products Indian customers will love,
              procure them from suppliers, and get them to the stores where
              people shop.
            </p>
            <div className="pillars">
              <div className="pillar rv d1">
                <span className="n">i.</span>
                <h3>Sourced in Korea</h3>
                <p>Products selected with Korean manufacturers and brands.</p>
              </div>
              <div className="pillar rv d2">
                <span className="n">ii.</span>
                <h3>Ready for India</h3>
                <p>
                  Products picked for Indian demand, with shipping and delivery
                  planned before dispatch.
                </p>
              </div>
              <div className="pillar rv d3">
                <span className="n">iii.</span>
                <h3>Built for partners</h3>
                <p>
                  Supply for retailers, wholesalers, distributors and online
                  sellers.
                </p>
              </div>
            </div>
            <p style={{ marginTop: "28px" }}>
              <Link className="tl" href="/about">
                More about M5C Logs <Icon name="arrow" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="pad-s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="eyebrow">
                What we bring <span className="kr">상품</span>
              </span>
              <h2 className="rv">
                Two categories, <em>one</em> standard.
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: "40ch" }}>
              Korean beauty and Korean food, each sourced, procured and shipped
              with the same care.
            </p>
          </div>

          <div className="duo">
            <Link className="cat beauty rv" href="/products/skincare-beauty">
              <ResponsiveImg
                name="03-category-card-skincare"
                alt="Korean skincare products: cleanser, toner, serum, cream and sunscreen"
                className="ph cat-ph"
              />
              <span className="hg" aria-hidden="true">
                뷰티
              </span>
              <span className="eyebrow">Category 01</span>
              <h3>
                Korean Skincare
                <br />
                &amp; Beauty
              </h3>
              <p>
                Cleansers, toners, serums, moisturisers, sunscreens, sheet masks
                and personal care.
              </p>
              <div className="chips">
                {beautySubs.slice(0, 5).map((s) => (
                  <span key={s.slug}>{s.name}</span>
                ))}
              </div>
              <div className="art">
                {(
                  [
                    ["good-morning-cleanser.jpg", "Low pH Good Morning Gel Cleanser"],
                    ["snail-96-essence.png", "Advanced Snail 96 Mucin Power Essence"],
                    ["zero-pore-cream.jpg", "Zero Pore Cream 2.0"],
                    ["bio-collagen-mask.png", "Bio-Collagen Real Deep Mask"],
                  ] as const
                ).map(([file, label]) => (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={file}
                    src={`${BASE_PATH}/images/products/${file}`}
                    alt={label}
                    className="prod-mockup"
                  />
                ))}
              </div>
              <span className="go">
                <Icon name="ne" />
              </span>
            </Link>

            <Link className="cat food rv d1" href="/products/food-beverages">
              <ResponsiveImg
                name="04-category-card-food"
                alt="Korean ramyeon, snacks, chilli paste, seaweed and milk drink"
                className="ph cat-ph"
              />
              <span className="hg" aria-hidden="true">
                식품
              </span>
              <span className="eyebrow" style={{ color: "var(--celadon)" }}>
                Category 02
              </span>
              <h3>
                Korean Food
                <br />
                &amp; Beverages
              </h3>
              <p>
                Ramyeon, snacks, sauces, seaweed, drinks, ready-to-eat meals and
                frozen specialty foods.
              </p>
              <div className="chips">
                {foodSubs.slice(0, 5).map((s) => (
                  <span key={s.slug}>{s.name.replace("Korean ", "")}</span>
                ))}
              </div>
              <div className="art">
                {(["noodles", "snacks", "seaweed", "drinks"] as const).map(
                  (k) => (
                    <ProductArt key={k} kind={k} />
                  )
                )}
              </div>
              <span className="go">
                <Icon name="ne" />
              </span>
            </Link>
          </div>

          <div className="other rv">
            <p>
              <b>Other Korean consumer products</b>{" "}
              <span className="muted">
                — home, lifestyle and more, sourced on request.
              </span>
            </p>
            <Link className="tl" href="/contact?topic=other">
              Ask about a product <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <SubcategoryRailSection catKey="skincare-beauty" liveCat={beautyCat} />
      <SubcategoryRailSection catKey="food-beverages" liveCat={foodCat} dark />
      {extraCats.map((cat, idx) => (
        <SubcategoryRailSection
          key={cat.slug}
          catKey={cat.slug}
          liveCat={cat}
          dark={idx % 2 === 1}
        />
      ))}

      <section className="pad dark has-sec-bg" style={{ paddingTop: 0 }}>
        <div className="sec-bg" aria-hidden="true">
          <ResponsiveImg name="19-capabilities-background" alt="" />
        </div>
        <div className="wrap">
          <div
            className="shead"
            style={{ paddingTop: "90px", borderTop: "1px solid #2B2F39" }}
          >
            <div>
              <span className="eyebrow">
                Capabilities <span className="kr">역량</span>
              </span>
              <h2 className="rv">
                Sourcing, import &amp; export, <em>handled.</em>
              </h2>
            </div>
            <Link className="btn btn-ow" href="/import-distribution">
              How we work <Icon name="arrow" />
            </Link>
          </div>
          <div className="caps" style={{ marginBottom: "28px" }}>
            {CAPABILITIES.map((cap, i) => (
              <div key={cap.title} className={`cap rv d${(i % 3) + 1}`}>
                <span className="ic">
                  <Icon name={cap.icon} />
                </span>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            <div
              className="about-card"
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid var(--line)",
                aspectRatio: "16 / 9",
                background: "#F4F4F4",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE_PATH}/images/site/hero-cargo-plane-sunset-1200.webp`}
                alt="International air cargo freight between Korea and India"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div
              className="about-card"
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid var(--line)",
                aspectRatio: "16 / 9",
                background: "#F4F4F4",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE_PATH}/images/site/sea-freight-container-ship-1200.webp`}
                alt="Ocean container freight between South Korea and India"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="wrap why">
          <div className="stick">
            <span className="eyebrow">
              Why M5C Logs <span className="kr">왜</span>
            </span>
            <h2 className="rv">
              Why choose <em>M5C Logs?</em>
            </h2>
            <p className="lead">
              Korean products only build trust in India when they arrive in
              date, as ordered and on time. That&apos;s the work we focus on.
            </p>
            <Link className="btn btn-ink" href="/partnerships?go=form">
              Start a conversation <Icon name="arrow" />
            </Link>
            <ResponsiveImg
              name="20-why-choose-us"
              alt="Discussing a Korean product catalogue with an Indian retailer"
              className="ph why-ph"
            />
          </div>
          <ol className="wl">
            <li className="rv">
              <div>
                <h3>Korea and India, both ends</h3>
                <p>
                  We work with suppliers in Korea and partners in India, so
                  nothing gets lost between them.
                </p>
              </div>
            </li>
            <li className="rv">
              <div>
                <h3>Checked before it ships</h3>
                <p>
                  Product details, quantities, packing and shelf life checked
                  with the supplier before an order leaves Korea.
                </p>
              </div>
            </li>
            <li className="rv">
              <div>
                <h3>Curated, not crowded</h3>
                <p>
                  Products chosen for Indian climates, tastes and price points
                  rather than everything available.
                </p>
              </div>
            </li>
            <li className="rv">
              <div>
                <h3>Honest about what we offer</h3>
                <p>
                  We only promise what we can deliver, and we&apos;re upfront
                  about prices, lead times and stock.
                </p>
              </div>
            </li>
            <li className="rv">
              <div>
                <h3>Partners, not just buyers</h3>
                <p>
                  Catalogues, pricing tiers and support built for retailers,
                  wholesalers and distributors.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="pad paper has-sec-bg">
        <div className="sec-bg" aria-hidden="true">
          <ResponsiveImg name="21-brands-background" alt="" />
        </div>
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="eyebrow">
                Brands &amp; portfolio <span className="kr">브랜드</span>
              </span>
              <h2 className="rv">
                Korean brands, <em>introduced</em> to India.
              </h2>
              <p className="lead">
                We work with Korean manufacturers and brands to bring their
                products to Indian retailers, wholesalers and online sellers.
              </p>
            </div>
          </div>

          <BrandWall />

          <div className="bpanel">
            <div className="bcard rv">
              <h3 style={{ font: "400 2rem/1.1 var(--serif)" }}>
                What you&apos;ll find for each brand
              </h3>
              <ul className="ticks" style={{ marginTop: "16px" }}>
                <li>Brand story and Korean origin</li>
                <li>Product categories and featured products</li>
                <li>Availability in India and how to order</li>
              </ul>
            </div>
            <div className="bcard ink rv d1">
              <span className="eyebrow" style={{ color: "var(--celadon)" }}>
                For Korean brands
              </span>
              <h3 style={{ font: "400 2rem/1.1 var(--serif)", color: "var(--ink)" }}>
                Looking for an India partner?
              </h3>
              <p>
                Tell us about your products. We&apos;ll explain what&apos;s
                needed to bring them to India and how we&apos;d take them to
                market.
              </p>
              <Link className="btn btn-p" href="/partnerships?type=brand&go=form">
                Brand partnership enquiry <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="eyebrow">
                Our process <span className="kr">과정</span>
              </span>
              <h2 className="rv">
                From a Korean factory to an <em>Indian</em> shelf.
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: "42ch" }}>
              Six stages, coordinated end to end.
            </p>
          </div>

          <ol className="proc">
            {PROCESS.map((stage, i) => {
              const stepImgs = [
                "22-step1-source",
                "23-step2-procure",
                "24-step3-ship-air",
                "25-step4-clear-air-sea",
                "26-step5-store",
                "27-step6-distribute",
              ];
              return (
              <li key={stage.title} className={`rv d${(i % 3) + 1}`}>
                <ResponsiveImg
                  name={stepImgs[i] || "22-step1-source"}
                  alt={`${stage.title} – Korea to India import process`}
                  className="ph proc-ph"
                />
                <span className="dot">{i + 1}</span>
                <span className="where">{stage.where}</span>
                <h3>{stage.title}</h3>
                <p>{stage.desc}</p>
              </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="pad jade has-sec-bg">
        <div className="sec-bg" aria-hidden="true">
          <ResponsiveImg name="28-partnerships-background" alt="" />
        </div>
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="eyebrow" style={{ color: "#FFE3E8" }}>
                Business partnerships <span className="kr">파트너십</span>
              </span>
              <h2 className="rv" style={{ color: "#fff" }}>
                Grow with <em style={{ color: "#fff" }}>Korean</em> products.
              </h2>
              <p className="lead">
                For businesses across India that want a reliable source of
                Korean beauty and food.
              </p>
            </div>
            <Link className="btn btn-w" href="/partnerships">
              Partnership details <Icon name="arrow" />
            </Link>
          </div>

          <div className="aud">
            {AUDIENCE_TAGS.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="paths">
            {PATHS.map((p, i) => (
              <Link
                key={p.type}
                className={`path rv d${(i % 3) + 1}`}
                href={`/partnerships?type=${p.type}&go=form`}
              >
                <span className="ic">
                  <Icon name={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="tl">
                  Start <Icon name="arrow" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LatestInsights />
      <CtaBand />
    </>
  );
}
