import type { ArtKey } from "./catalog";

export const BCATS = [
  ["skincare-trends", "Korean Skincare Trends"],
  ["beauty-brands", "Korean Beauty Brands"],
  ["food-snacks", "Korean Food & Snacks"],
  ["korea-india-imports", "South Korea to India Imports"],
  ["international-trade", "International Trade"],
  ["market-insights", "Korean Product Market Insights"],
] as const;

export function getBcatLabel(slug: string): string {
  const found = BCATS.find(([s]) => s === slug);
  return found ? found[1] : slug;
}

export interface Post {
  slug: string;
  cat: string;
  date: string;
  featured?: boolean;
  cover: ArtKey;
  bg: string;
  title: string;
  desc: string;
  links: string[];
  body: string;
  sources: [string, string][];
}

const RAW_POSTS: Post[] = [
  {
    slug: "korean-skincare-steps-explained",
    cat: "skincare-trends",
    date: "2026-10-29",
    featured: true,
    cover: "toner",
    bg: "#E7EFEA",
    title: "Korean skincare steps explained for Indian retailers",
    desc: "Cleanse, tone, treat, moisturise, protect: how Korean routines are built and how to merchandise them for Indian shoppers.",
    links: ["skincare-beauty", "partnerships"],
    body: `<p>Korean skincare is often described as a "10-step routine", but most shoppers build a simpler version around a few core steps. Understanding them helps retailers plan ranges, displays and staff advice.</p>
<h2>Cleanse</h2><p>Many routines use a double cleanse: an oil or balm to remove sunscreen and make-up, then a gentle foam or gel cleanser.</p>
<h2>Tone</h2><p>Korean toners are usually hydrating rather than astringent, preparing skin for the next steps.</p>
<h2>Treat</h2><p>Essences, serums and ampoules are the targeted step, and often the products customers ask for by name.</p>
<h2>Moisturise</h2><p>Gel creams suit humid Indian summers; richer creams sell in drier months and northern winters.</p>
<h2>Protect</h2><p>Lightweight sunscreens are one of the strongest entry points into Korean beauty for Indian shoppers who dislike heavy, white-cast formulas.</p>
<h2>Merchandising tips</h2><ul><li>Group products by step, not only by brand</li><li>Offer sheet masks and minis near the till for trial</li><li>Train staff to recommend a simple three-step starter routine</li><li>Use shelf talkers to explain what each step does</li></ul>`,
    sources: [],
  },
  {
    slug: "korean-ramyeon-snacks-guide-retailers",
    cat: "food-snacks",
    date: "2026-10-22",
    cover: "snacks",
    bg: "#FBF0D2",
    title: "A retailer's guide to Korean ramyeon and snacks in India",
    desc: "Spice levels, vegetarian options, shelf life and display: what to know before stocking Korean noodles and snacks.",
    links: ["food-beverages", "partnerships"],
    body: `<p>Korean instant noodles and snacks are often a shopper's first Korean purchase. They're also where range planning matters most.</p>
<h2>Plan a range by spice level</h2><p>Offer a ladder from mild to very spicy. Clear shelf labels help shoppers choose and come back for the next level.</p>
<h2>Vegetarian and non-vegetarian</h2><p>Many ramyeon soups and seasonings use beef, chicken or seafood extracts. Check the ingredients before you promote a product as vegetarian, and ask us for our vegetarian options.</p>
<h2>Shelf life and stock rotation</h2><p>Stock ages on your shelves, so check expiry dates on delivery. Order in quantities you can sell through and rotate first-expiry-first-out.</p>
<h2>Display ideas</h2><ul><li>A "Korean corner" combining noodles, sauces, seaweed and drinks</li><li>Meal bundles such as ramyeon plus seaweed snacks</li><li>Cup noodles near the till for impulse purchases</li></ul>`,
    sources: [],
  },
  {
    slug: "questions-to-ask-korean-product-importer",
    cat: "korea-india-imports",
    date: "2026-10-15",
    cover: "jar",
    bg: "#EEE5D6",
    title: "Seven questions to ask before working with a Korean product importer",
    desc: "Sourcing, shelf life, pricing and supply: how to judge an importer before you stock Korean products.",
    links: ["partnerships", "import-distribution"],
    body: `<p>Choosing the right import partner protects your shelves, your margins and your customers. These questions apply whether you're a beauty retailer, a supermarket or an online seller.</p>
<h2>The questions</h2><ol><li><b>Where do the products come from?</b> Ask how and from whom the importer sources in Korea.</li><li><b>How much shelf life will I receive?</b> Ask for a minimum remaining shelf life on delivery.</li><li><b>What are the minimum order quantities and pricing tiers?</b></li><li><b>What are the lead times?</b> How long it takes from order to delivery.</li><li><b>Can I mix products in one order?</b></li><li><b>How are damages and returns handled?</b></li><li><b>Who is my point of contact?</b> One person who follows your order from Korea to your door.</li></ol>
<h2>Red flags</h2><ul><li>No clear answer on where products are sourced</li><li>Prices far below other suppliers with no explanation</li><li>Unwillingness to share invoices or order details</li></ul>
<p>At M5C Logs we're happy to answer each of these. <a href="/korea/partnerships?go=form">Start a business enquiry</a>.</p>`,
    sources: [],
  },
  {
    slug: "why-korean-products-are-growing-in-india",
    cat: "market-insights",
    date: "2026-10-08",
    cover: "drinks",
    bg: "#DCEBE3",
    title: "Why Korean products are finding a place on Indian shelves",
    desc: "Culture, curiosity and convenience: the drivers behind Korean beauty and food in India, and what they mean for retailers.",
    links: ["skincare-beauty", "food-beverages"],
    body: `<p>Korean entertainment has introduced a generation of Indian viewers to Korean food, beauty and lifestyle. Retailers are seeing that curiosity turn into repeat purchases.</p>
<h2>What's driving demand</h2><ul><li><b>Culture:</b> K-dramas and K-pop put Korean products on screen</li><li><b>Social media:</b> creators review sunscreens, serums and ramyeon challenges</li><li><b>Product fit:</b> lightweight skincare suits humid climates; spicy flavours suit Indian palates</li><li><b>Brand investment:</b> Korean food companies have been launching products for Indian consumers, such as Nongshim's online-exclusive Shin Ramyun variant</li></ul>
<h2>What it means for retailers</h2><p>Shoppers increasingly know what they're looking for. Range credibility and reliable availability matter more than novelty.</p>
<h2>Where M5C Logs fits</h2><p>We connect Korean manufacturers with Indian retailers, wholesalers and distributors, so shoppers can find Korean products through stores they already trust. <a href="/korea/partnerships">See partnership options</a>.</p>`,
    sources: [
      [
        "The Tribune: Nongshim's India launch",
        "https://www.tribuneindia.com/news/business/south-korean-food-giant-nongshim-makes-a-bold-india-play-with-launch-of-online-exclusive-shin-ramyun-kimchi-stir-fry/",
      ],
    ],
  },
];

export const POSTS: Post[] = [...RAW_POSTS].sort((a, b) =>
  b.date.localeCompare(a.date)
);
