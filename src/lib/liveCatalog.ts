import { CATS, type ArtKey, type CategoryKey } from "./catalog";
import { BASE_PATH } from "./config";

export interface LiveSubcategory {
  slug: string;
  name: string;
  kr: string;
  category: string;
  art: ArtKey;
  mockup?: string;
  desc: string;
  types: string[];
}

export interface LiveProduct {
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
}

export interface LiveCategory {
  slug: string;
  name: string;
  kr: string;
  tint: string;
  cls: string;
  lead: string;
  intro: string;
  image?: string;
  subs: LiveSubcategory[];
  products: LiveProduct[];
}

const VALID_ARTS = new Set<ArtKey>([
  "cleanser",
  "toner",
  "serum",
  "cream",
  "sunscreen",
  "mask",
  "care",
  "noodles",
  "snacks",
  "sauce",
  "seaweed",
  "drinks",
  "rte",
  "specialty",
  "jar",
]);

function toArtKey(raw?: string, fallback: ArtKey = "jar"): ArtKey {
  if (raw && VALID_ARTS.has(raw as ArtKey)) return raw as ArtKey;
  return fallback;
}

export function resolveCatalogImage(src?: string): string {
  if (!src) return "";
  return src.startsWith("/images/") ? `${BASE_PATH}${src}` : src;
}

function getStaticFallback(): LiveCategory[] {
  return (Object.keys(CATS) as CategoryKey[]).map((slug) => {
    const c = CATS[slug];
    return {
      slug,
      name: c.name,
      kr: c.kr,
      tint: c.tint,
      cls: c.cls,
      lead: c.lead,
      intro: c.intro,
      subs: c.subs.map((s) => ({
        slug: s.slug,
        name: s.name,
        kr: s.kr,
        category: slug,
        art: s.art,
        mockup: s.mockup,
        desc: s.desc,
        types: s.types,
      })),
      products: [],
    };
  });
}

interface ApiCatalogResponse {
  categories?: Array<{
    id?: string;
    slug: string;
    name: string;
    kr?: string;
    lead?: string;
    intro?: string;
    image?: string;
  }>;
  subcategories?: Array<{
    id?: string;
    slug: string;
    name: string;
    kr?: string;
    category: string;
    art?: string;
    mockup?: string;
    desc?: string;
    types?: string[];
  }>;
  products?: LiveProduct[];
}

export async function getLiveCatalog(): Promise<LiveCategory[]> {
  const apiUrl = (
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000"
  ).replace(/\/$/, "");

  try {
    const res = await fetch(`${apiUrl}/api/catalog`, {
      cache: "no-store",
    });
    if (!res.ok) return getStaticFallback();
    const data = (await res.json()) as ApiCatalogResponse;
    if (!Array.isArray(data.categories) || data.categories.length === 0) {
      return getStaticFallback();
    }

    const rawSubs = Array.isArray(data.subcategories) ? data.subcategories : [];
    const rawProds = Array.isArray(data.products) ? data.products : [];

    return data.categories.map((cat) => {
      const staticCat = (CATS as Record<string, (typeof CATS)[CategoryKey]>)[
        cat.slug
      ];
      const catSubs = rawSubs
        .filter((s) => s.category === cat.slug)
        .map((s) => {
          const staticSub = staticCat?.subs.find((x) => x.slug === s.slug);
          return {
            slug: s.slug,
            name: s.name,
            kr: s.kr || staticSub?.kr || "",
            category: cat.slug,
            art: toArtKey(s.art, staticSub?.art || "jar"),
            mockup: s.mockup || staticSub?.mockup,
            desc: s.desc || staticSub?.desc || "",
            types:
              Array.isArray(s.types) && s.types.length > 0
                ? s.types
                : staticSub?.types || [],
          };
        });

      return {
        slug: cat.slug,
        name: cat.name,
        kr: cat.kr || staticCat?.kr || "",
        tint: staticCat?.tint || "#F2F2F2",
        cls: staticCat?.cls || "beauty",
        lead: cat.lead || staticCat?.lead || "",
        intro: cat.intro || staticCat?.intro || "",
        image: cat.image || undefined,
        subs: catSubs,
        products: rawProds.filter((p) => p.category === cat.slug),
      };
    });
  } catch {
    return getStaticFallback();
  }
}

export async function getLiveCategory(
  slug: string
): Promise<{ category: LiveCategory | null; all: LiveCategory[] }> {
  const all = await getLiveCatalog();
  const category = all.find((c) => c.slug === slug) || null;
  return { category, all };
}
