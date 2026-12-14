export interface Brand {
  name: string;
  logo: string;
  country: string;
  cats: string[];
  about: string;
  featured: string[];
}

export const BASE_PATH = "/korea";

export const CONFIG = {
  siteUrl: "https://www.m5clogs.in",
  whatsapp: null as string | null, // e.g. "919800000000" — WhatsApp buttons go to Contact until set
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  responseTime: "1 business day", // [confirm]
  directToConsumer: false, // set true once direct consumer sales are confirmed
};

/* Only brands M5C Logs is authorised to represent. Leave empty until confirmed. */
export const BRANDS: Brand[] = [];

export function getWhatsAppHref(message?: string): string {
  if (!CONFIG.whatsapp) return "/contact";
  const text =
    message ||
    "Hello M5C Logs, I'd like to know more about your Korean products.";
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function trackEvent(
  event: string,
  data: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;
  const win = window as Window & { dataLayer?: Record<string, unknown>[] };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event, ...data });
}

export function fmtDate(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function countWords(html: string): number {
  return html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(html: string): number {
  return Math.max(2, Math.round(countWords(html) / 220));
}
