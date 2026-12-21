import fs from "fs";
import path from "path";
import { BRANDS, CONFIG, type Brand } from "./config";
import { POSTS, type Post } from "./insights";

export type SubmissionKind = "enquiry" | "contact" | "availability";
export type SubmissionStatus = "new" | "in_review" | "replied" | "archived";

export interface Submission {
  id: string;
  kind: SubmissionKind;
  status: SubmissionStatus;
  createdAt: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  enquiryType?: string;
  businessType?: string;
  city?: string;
  categories?: string[];
  topic?: string;
  product?: string;
  message?: string;
  notes?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface SiteConfigState {
  siteUrl: string;
  whatsapp: string;
  email: string;
  phone: string;
  address: string;
  responseTime: string;
  directToConsumer: boolean;
}

export interface AdminCategory {
  id: string;
  slug: string;
  name: string;
  kr?: string;
  lead?: string;
  intro?: string;
  image?: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminSubcategory {
  id: string;
  slug: string;
  name: string;
  kr?: string;
  category: string;
  art?: string;
  mockup?: string;
  desc?: string;
  types: string[];
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminProduct {
  id: string;
  name: string;
  krName?: string;
  category: string;
  subcategory: string;
  brand?: string;
  sku?: string;
  moq?: string;
  image?: string;
  description: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminStoreData {
  cloudinaryConfigured?: boolean;
  config: SiteConfigState;
  brands: Brand[];
  posts: Post[];
  categories: AdminCategory[];
  subcategories?: AdminSubcategory[];
  products: AdminProduct[];
  submissions: Submission[];
  subscribers: Subscriber[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "m5c-admin.json");

function createInitialStore(): AdminStoreData {
  return {
    config: {
      siteUrl: CONFIG.siteUrl,
      whatsapp: CONFIG.whatsapp || "",
      email: CONFIG.email || "",
      phone: CONFIG.phone || "",
      address: CONFIG.address || "",
      responseTime: CONFIG.responseTime,
      directToConsumer: CONFIG.directToConsumer,
    },
    brands: [...BRANDS],
    posts: [...POSTS],
    categories: [
      {
        id: "cat-skincare",
        slug: "skincare-beauty",
        name: "Korean Skincare & Beauty",
        kr: "뷰티",
        lead: "Cleansers, toners, serums, moisturisers, sunscreens, sheet masks and personal care.",
        intro: "",
        enabled: true,
        createdAt: "2026-10-15T10:00:00.000Z",
        updatedAt: "2026-10-15T10:00:00.000Z",
      },
      {
        id: "cat-food",
        slug: "food-beverages",
        name: "Korean Food & Beverages",
        kr: "식품",
        lead: "Ramyeon, snacks, sauces, seaweed, drinks and ready-to-eat meals.",
        intro: "",
        enabled: true,
        createdAt: "2026-10-15T10:00:00.000Z",
        updatedAt: "2026-10-15T10:00:00.000Z",
      },
    ],
    products: [
      {
        id: "prod-1",
        name: "Hydrating Gel Cleanser",
        krName: "하이드레이팅 젤 클렌저",
        category: "skincare-beauty",
        subcategory: "cleansers",
        brand: "To confirm",
        sku: "KBEAUTY-CLN-01",
        moq: "24 units",
        description:
          "Gentle pH-balanced gel cleanser suited for daily double-cleansing routines.",
        enabled: true,
        createdAt: "2026-10-15T10:00:00.000Z",
        updatedAt: "2026-10-15T10:00:00.000Z",
      },
      {
        id: "prod-2",
        name: "Daily Lightweight Sunscreen SPF50+",
        krName: "데일리 선크림",
        category: "skincare-beauty",
        subcategory: "sunscreens",
        brand: "To confirm",
        sku: "KBEAUTY-SUN-02",
        moq: "24 units",
        description:
          "No white-cast, breathable sun cream formulated for humid Indian weather.",
        enabled: true,
        createdAt: "2026-10-15T10:00:00.000Z",
        updatedAt: "2026-10-15T10:00:00.000Z",
      },
      {
        id: "prod-3",
        name: "Korean Stir-Fry Ramyeon (Pack)",
        krName: "볶음 라면",
        category: "food-beverages",
        subcategory: "instant-noodles",
        brand: "To confirm",
        sku: "KFOOD-RAM-01",
        moq: "10 cartons",
        description:
          "Popular Korean instant noodles in retail multipacks and single cups.",
        enabled: true,
        createdAt: "2026-10-15T10:00:00.000Z",
        updatedAt: "2026-10-15T10:00:00.000Z",
      },
    ],
    submissions: [],
    subscribers: [],
  };
}

let memoryStore: AdminStoreData | null = null;

export function readAdminStore(): AdminStoreData {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw) as Partial<AdminStoreData>;
      const fallback = createInitialStore();
      memoryStore = {
        ...fallback,
        ...parsed,
        categories: parsed.categories ?? fallback.categories,
        products: parsed.products ?? fallback.products,
      };
      return memoryStore;
    }
  } catch {
    // Fallback to initial store
  }
  memoryStore = createInitialStore();
  return memoryStore;
}

export function writeAdminStore(next: AdminStoreData): AdminStoreData {
  memoryStore = next;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2), "utf8");
  } catch {
    // Read-only filesystem fallback: memoryStore remains updated
  }
  return next;
}
