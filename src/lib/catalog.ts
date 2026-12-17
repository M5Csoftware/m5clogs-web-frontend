export type ArtKey =
  | "cleanser"
  | "toner"
  | "serum"
  | "cream"
  | "sunscreen"
  | "mask"
  | "care"
  | "noodles"
  | "snacks"
  | "sauce"
  | "seaweed"
  | "drinks"
  | "rte"
  | "specialty"
  | "jar";

export type CategoryKey = "skincare-beauty" | "food-beverages";

export interface Subcategory {
  slug: string;
  name: string;
  kr: string;
  art: ArtKey;
  mockup?: string;
  desc: string;
  types: string[];
}

export interface CategoryData {
  name: string;
  kr: string;
  tint: string;
  cls: string;
  lead: string;
  intro: string;
  subs: Subcategory[];
}

export const CATS: Record<CategoryKey, CategoryData> = {
  "skincare-beauty": {
    name: "Korean Skincare & Beauty",
    kr: "뷰티",
    tint: "#F2F2F2",
    cls: "beauty",
    lead: "Cleansers, toners, serums, moisturisers, sunscreens, sheet masks and personal care from South Korea, for India's retailers, salons and online sellers.",
    intro:
      "Korean skincare is known for layered routines, gentle textures and lightweight sun protection. We source and procure products suited to Indian climates and shoppers, and handle the import from Korea end to end.",
    subs: [
      {
        slug: "cleansers",
        name: "Face Cleansers",
        kr: "클렌저",
        art: "cleanser",
        mockup: "/images/products/clean-it-zero-balm.png",
        desc: "Foam, gel and oil cleansers, including the double-cleanse step K-beauty is known for.",
        types: [
          "Foam cleansers",
          "Gel cleansers",
          "Cleansing oils",
          "Cleansing balms",
        ],
      },
      {
        slug: "toners",
        name: "Toners",
        kr: "토너",
        art: "toner",
        mockup: "/images/products/dive-in-toner.png",
        desc: "Hydrating and balancing toners that prep skin after cleansing.",
        types: ["Hydrating toners", "Exfoliating toners", "Toner pads"],
      },
      {
        slug: "serums",
        name: "Serums & Essences",
        kr: "세럼",
        art: "serum",
        mockup: "/images/products/snail-96-essence.png",
        desc: "Lightweight, targeted treatments, often the step shoppers come to Korean skincare for.",
        types: ["Essences", "Serums", "Ampoules"],
      },
      {
        slug: "moisturisers",
        name: "Moisturisers",
        kr: "크림",
        art: "cream",
        mockup: "/images/products/zero-pore-cream.jpg",
        desc: "Gel creams for humid weather and richer creams for dry seasons.",
        types: ["Gel creams", "Barrier creams", "Sleeping masks"],
      },
      {
        slug: "sunscreens",
        name: "Sunscreens",
        kr: "선크림",
        art: "sunscreen",
        desc: "Lightweight sun creams, gels and sticks that sit comfortably in Indian weather.",
        types: ["Sun creams", "Sun gels", "Sun sticks"],
      },
      {
        slug: "sheet-masks",
        name: "Sheet Masks",
        kr: "마스크",
        art: "mask",
        mockup: "/images/products/bio-collagen-mask.png",
        desc: "Single-use masks that work well for gifting, trial packs and impulse buys.",
        types: ["Sheet masks", "Wash-off masks", "Patches"],
      },
      {
        slug: "personal-care",
        name: "Beauty & Personal Care",
        kr: "쿠션",
        art: "care",
        mockup: "/images/products/pdrn-facial-mist.jpg",
        desc: "Cushion compacts, facial mists, lip care, hair and body care.",
        types: ["Cushion compacts", "Facial mists", "Lip care", "Hair care", "Body care"],
      },
    ],
  },
  "food-beverages": {
    name: "Korean Food & Beverages",
    kr: "식품",
    tint: "#F2F2F2",
    cls: "food",
    lead: "Ramyeon, snacks, sauces, seaweed, drinks, ready-to-eat meals and frozen specialty foods from South Korea, for supermarkets, food retailers, cafés and online stores.",
    intro:
      "K-dramas, K-pop and food content have made Korean flavours familiar to Indian shoppers. We focus on products that travel well, keep well and suit Indian tastes, with vegetarian options where available.",
    subs: [
      {
        slug: "instant-noodles",
        name: "Korean Instant Noodles",
        kr: "라면",
        art: "noodles",
        desc: "Ramyeon in packs and cups, from mild to famously spicy, including vegetarian options.",
        types: ["Packet ramyeon", "Cup noodles", "Stir-fry noodles"],
      },
      {
        slug: "snacks",
        name: "Korean Snacks",
        kr: "과자",
        art: "snacks",
        desc: "Crisps, crackers, biscuits and sweets for modern retail and online stores.",
        types: ["Crisps", "Biscuits", "Confectionery"],
      },
      {
        slug: "sauces",
        name: "Sauces & Condiments",
        kr: "고추장",
        art: "sauce",
        desc: "Gochujang, doenjang, soy-based and barbecue sauces for home cooks and restaurants.",
        types: ["Gochujang", "Doenjang", "Marinades", "Dressings"],
      },
      {
        slug: "seaweed",
        name: "Seaweed Products",
        kr: "김",
        art: "seaweed",
        desc: "Roasted seaweed snacks and sheets for kimbap and sushi.",
        types: ["Seaweed snacks", "Kimbap sheets"],
      },
      {
        slug: "beverages",
        name: "Korean Beverages",
        kr: "음료",
        art: "drinks",
        desc: "Flavoured milk, fruit drinks, teas and sparkling drinks.",
        types: ["Flavoured milk", "Fruit drinks", "Teas", "Sparkling drinks"],
      },
      {
        slug: "ready-to-eat",
        name: "Ready-to-Eat Products",
        kr: "즉석밥",
        art: "rte",
        desc: "Microwave rice, tteokbokki kits and ready meals.",
        types: ["Instant rice", "Tteokbokki", "Ready meals"],
      },
      {
        slug: "specialty",
        name: "Korean Frozen & Specialty Food",
        kr: "김치",
        art: "specialty",
        desc: "Frozen specialty foods, mandu dumplings, kimchi, rice cakes, teas and pantry staples for specialty stores.",
        types: [
          "Frozen specialty foods",
          "Mandu & dumplings",
          "Kimchi",
          "Rice cakes",
          "Teas",
          "Pantry staples",
        ],
      },
    ],
  },
};

export interface ProcessStage {
  where: string;
  title: string;
  desc: string;
  confirm?: boolean;
}

export const PROCESS: ProcessStage[] = [
  {
    where: "한국 · Korea",
    title: "Source",
    desc: "Shortlist products and suppliers in Korea.",
  },
  {
    where: "한국 · Korea",
    title: "Procure",
    desc: "Place, check and consolidate orders with suppliers.",
  },
  {
    where: "→ India",
    title: "Ship",
    desc: "Goods shipped from Korea to India.",
  },
  {
    where: "→ India",
    title: "Clear",
    desc: "Customs clearance coordinated with customs brokers.",
  },
  {
    where: "인도 · India",
    title: "Store",
    desc: "Warehousing and inventory.",
  },
  {
    where: "인도 · India",
    title: "Distribute",
    desc: "Supply to retailers, wholesalers, distributors and online sellers.",
  },
];

export type IconKey =
  | "arrow"
  | "left"
  | "ne"
  | "search"
  | "source"
  | "handshake"
  | "doc"
  | "shield"
  | "customs"
  | "box"
  | "truck"
  | "store"
  | "tag"
  | "book"
  | "globe"
  | "star"
  | "person"
  | "wa"
  | "li"
  | "fb"
  | "x"
  | "copy";

export interface PartnershipPath {
  type: string;
  icon: IconKey;
  title: string;
  desc: string;
}

export const PATHS: PartnershipPath[] = [
  {
    type: "catalogue",
    icon: "book",
    title: "Request a Wholesale Catalogue",
    desc: "Product lists and specifications.",
  },
  {
    type: "distributor",
    icon: "truck",
    title: "Become a Distribution Partner",
    desc: "Regional or category distribution.",
  },
  {
    type: "bulk",
    icon: "box",
    title: "Bulk Purchase Enquiry",
    desc: "Larger volumes for your business.",
  },
  {
    type: "brand",
    icon: "globe",
    title: "Brand Partnership Enquiry",
    desc: "For Korean manufacturers and brands.",
  },
  {
    type: "pricing",
    icon: "tag",
    title: "Request Product Pricing",
    desc: "Price lists and trade terms.",
  },
];

export interface Capability {
  icon: IconKey;
  title: string;
  desc: string;
  confirm?: boolean;
}

export const CAPABILITIES: Capability[] = [
  {
    icon: "source",
    title: "Korean product sourcing",
    desc: "Products identified and sourced with manufacturers and brands in South Korea.",
  },
  {
    icon: "tag",
    title: "Procurement",
    desc: "We buy from Korean suppliers on your behalf and consolidate orders into one shipment.",
  },
  {
    icon: "handshake",
    title: "Supplier coordination",
    desc: "Specifications, packaging, quantities and production timelines agreed with suppliers.",
  },
  {
    icon: "customs",
    title: "Import documentation & customs",
    desc: "Shipping documents prepared and clearance coordinated with customs brokers.",
  },
  {
    icon: "globe",
    title: "Export from India",
    desc: "Indian goods shipped to buyers overseas.",
  },
  {
    icon: "truck",
    title: "Warehousing & distribution",
    desc: "Storage, inventory and delivery to partners across India.",
  },
];

export const ENQ_TYPES = [
  ["catalogue", "Wholesale catalogue"],
  ["distributor", "Distribution partner"],
  ["bulk", "Bulk purchase"],
  ["brand", "Brand partnership"],
  ["pricing", "Product pricing"],
] as const;
