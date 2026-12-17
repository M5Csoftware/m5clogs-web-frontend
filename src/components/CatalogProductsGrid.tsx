"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BASE_PATH } from "@/lib/config";

interface LiveProduct {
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

export function CatalogProductsGrid({ category }: { category: string }) {
  const [products, setProducts] = useState<LiveProduct[]>([]);

  useEffect(() => {
    const apiUrl = (
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
    ).replace(/\/$/, "");
    fetch(`${apiUrl}/api/catalog`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { products?: LiveProduct[] } | null) => {
        if (data?.products) {
          setProducts(data.products.filter((p) => p.category === category));
        }
      })
      .catch(() => {});
  }, [category]);

  if (!products.length) return null;

  return (
    <div style={{ marginTop: "56px" }}>
      <h2 style={{ fontSize: "2.2rem", marginBottom: "20px" }}>
        Featured catalogue items
      </h2>
      <div className="cards2">
        {products.map((p) => (
          <div key={p.id}>
            {p.image ? (
              <div
                style={{
                  height: "140px",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "14px",
                  background: "#fff",
                  borderRadius: "8px",
                  padding: "10px",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    p.image.startsWith("/images/")
                      ? `${BASE_PATH}${p.image}`
                      : p.image
                  }
                  alt={p.name}
                  style={{
                    maxHeight: "120px",
                    maxWidth: "100%",
                    objectFit: "contain",
                    mixBlendMode: "multiply",
                  }}
                />
              </div>
            ) : null}
            {p.krName ? (
              <span
                className="kr"
                style={{ fontSize: ".82rem", color: "var(--persimmon)" }}
              >
                {p.krName}
              </span>
            ) : null}
            <h3 style={{ marginTop: "2px" }}>{p.name}</h3>
            <p>{p.description}</p>
            <div
              className="muted"
              style={{ fontSize: ".82rem", marginTop: "10px" }}
            >
              {p.moq ? `MOQ: ${p.moq}` : ""}
              {p.moq && p.sku ? " · " : ""}
              {p.sku ? `SKU: ${p.sku}` : ""}
            </div>
            <div style={{ marginTop: "12px" }}>
              <Link
                className="tl"
                href={`/partnerships?type=pricing&go=form&cat=${encodeURIComponent(p.name)}`}
              >
                Request trade pricing →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
