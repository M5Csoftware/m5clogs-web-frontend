"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, List, MessageCircle } from "lucide-react";
import { ProductArt } from "@/components/ProductArt";
import type { ArtKey } from "@/lib/catalog";
import { getWhatsAppHref } from "@/lib/config";
import { resolveCatalogImage, type LiveProduct } from "@/lib/liveCatalog";

interface ProductCatalogViewProps {
  products: LiveProduct[];
  title: string;
  fallbackArt?: ArtKey;
}

export function ProductCatalogView({
  products,
  title,
  fallbackArt = "jar",
}: ProductCatalogViewProps) {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div>
      <div className="pc-toolbar">
        <div className="pc-toolbar-left">
          <h2 style={{ fontSize: "2.1rem", margin: 0 }}>{title}</h2>
          <span className="pc-count">
            {products.length} {products.length === 1 ? "product" : "products"}
          </span>
        </div>

        <div
          className="pc-view-toggle"
          role="group"
          aria-label="Product layout view"
        >
          <button
            type="button"
            className={view === "grid" ? "active" : undefined}
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
            title="Grid view"
          >
            <LayoutGrid size={16} aria-hidden="true" />
            <span>Grid</span>
          </button>
          <button
            type="button"
            className={view === "list" ? "active" : undefined}
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            title="List view"
          >
            <List size={16} aria-hidden="true" />
            <span>List</span>
          </button>
        </div>
      </div>

      <div className={view === "grid" ? "pc-grid" : "pc-list"}>
        {products.map((p) => {
          const pricingHref = `/partnerships?type=pricing&go=form&cat=${encodeURIComponent(p.name)}`;
          const waHref = getWhatsAppHref(
            `Hello M5C Logs, I'd like trade pricing & MOQ for ${p.name}${p.sku ? ` (SKU: ${p.sku})` : ""}.`
          );

          return (
            <article
              key={p.id}
              className={view === "grid" ? "pc-card" : "pc-row"}
            >
              <div className="pc-media">
                {p.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={resolveCatalogImage(p.image)}
                    alt={p.name}
                    className="pc-img"
                  />
                ) : (
                  <div className="pc-art-fallback" aria-hidden="true">
                    <ProductArt kind={fallbackArt} />
                  </div>
                )}
              </div>

              <div className="pc-body">
                {p.krName ? <span className="kr pc-kr">{p.krName}</span> : null}
                <h3 className="pc-title">{p.name}</h3>
                {p.description ? (
                  <p className="pc-desc">{p.description}</p>
                ) : null}

                {(p.brand || p.moq || p.sku) && (
                  <div className="pc-specs">
                    {p.brand ? <span>Brand: {p.brand}</span> : null}
                    {p.moq ? <span>MOQ: {p.moq}</span> : null}
                    {p.sku ? <span>SKU: {p.sku}</span> : null}
                  </div>
                )}

                {view === "grid" && (
                  <div className="pc-actions">
                    <Link className="btn btn-p btn-sm pc-btn-main" href={pricingHref}>
                      Request pricing
                    </Link>
                    <a
                      className="btn btn-o btn-sm pc-btn-wa"
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp inquiry for ${p.name}`}
                      title="Inquire on WhatsApp"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>

              {view === "list" && (
                <div className="pc-row-actions">
                  <Link className="btn btn-p btn-sm pc-btn-main" href={pricingHref}>
                    Request pricing
                  </Link>
                  <a
                    className="btn btn-o btn-sm pc-btn-wa"
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp inquiry for ${p.name}`}
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
