import type { Metadata, Viewport } from "next";
import { Jost, Noto_Sans_KR } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { PreviewBanner } from "@/components/PreviewBanner";
import { RevealObserver } from "@/components/RevealObserver";
import { BASE_PATH, CONFIG } from "@/lib/config";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jost",
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-kr",
  display: "swap",
});

const faviconSvg =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%23EA1B40'/%3E%3Ctext x='32' y='41' text-anchor='middle' font-family='Arial' font-weight='900' font-size='20' fill='white'%3EM5C%3C/text%3E%3C/svg%3E";

export const viewport: Viewport = {
  themeColor: "#111111",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${CONFIG.siteUrl}${BASE_PATH}`),
  title:
    "Korean Skincare & Food Importer and Distributor in India | M5C Logistics",
  description:
    "M5C Logistics imports Korean skincare, beauty, food and beverages into India and supplies retailers, wholesalers, distributors and e-commerce sellers.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "M5C Logistics — Korea to India",
    description:
      "Korean skincare, beauty, food and beverages, sourced in Korea and distributed across India.",
  },
  icons: {
    icon: faviconSvg,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "M5C Logistics",
  legalName: "M 5 Continent Logistics Solution Pvt Ltd",
  url: "https://www.m5clogs.in/",
  description:
    "Importer and distributor of Korean skincare, beauty, food and beverage products in India.",
  areaServed: "IN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${jost.variable} ${notoSansKr.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js");',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <a className="skip" href="#app">
          Skip to content
        </a>
        <Header />
        <main id="app" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MobileBar />
        <PreviewBanner />
        <RevealObserver />
        <ToastContainer
          position="top-right"
          autoClose={3200}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}
