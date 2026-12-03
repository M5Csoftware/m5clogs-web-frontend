"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Product,
  ProductCategory,
  ProductStockStatus,
  ComplianceStatus,
  ProductStatus,
  addProduct,
  updateProduct,
  getProducts,
} from "@/lib/productsStore";

interface ProductFormProps {
  productId?: string; // If provided, we're editing
}

export default function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const initialFormData = {
    name: "",
    koreanName: "",
    brand: "",
    category: "skincare-beauty" as ProductCategory,
    subCategory: "Serums & Essences",
    sku: "",
    hsnCode: "33049910",
    tradePrice: 500,
    mrp: 999,
    moq: "36 units",
    stock: 100,
    stockStatus: "in_stock" as ProductStockStatus,
    complianceStatus: "CDSCO Form 43 Registered" as ComplianceStatus,
    shelfLifeMonths: 36,
    status: "active" as ProductStatus,
    featured: false,
    description: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [existingProduct, setExistingProduct] = useState<Product | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (productId) {
      const products = getProducts();
      const found = products.find((p) => p.id === productId);
      if (found) {
        setExistingProduct(found);
        setFormData({
          name: found.name,
          koreanName: found.koreanName,
          brand: found.brand,
          category: found.category,
          subCategory: found.subCategory,
          sku: found.sku,
          hsnCode: found.hsnCode,
          tradePrice: found.tradePrice,
          mrp: found.mrp,
          moq: found.moq,
          stock: found.stock,
          stockStatus: found.stockStatus,
          complianceStatus: found.complianceStatus,
          shelfLifeMonths: found.shelfLifeMonths,
          status: found.status,
          featured: found.featured || false,
          description: found.description,
        });
      }
    }
    setLoaded(true);
  }, [productId]);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.brand.trim()) {
      alert("Product name and Brand are required.");
      return;
    }

    if (existingProduct) {
      updateProduct(existingProduct.id, formData);
      showToast(`Updated product "${formData.name}"`);
    } else {
      addProduct(formData);
      showToast(`Added new product "${formData.name}"`);
    }

    // Navigate back after a short delay so the toast is visible
    setTimeout(() => router.push("/admin/products"), 500);
  };

  const margin = Math.round(
    formData.mrp > 0 ? ((formData.mrp - formData.tradePrice) / formData.mrp) * 100 : 0
  );

  if (!loaded) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-3 border-[var(--persimmon)] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (productId && !existingProduct) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-lg font-bold text-[var(--ink)]">Product not found</p>
        <Link
          href="/admin/products"
          className="text-[var(--persimmon)] hover:underline font-semibold"
        >
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast */}
      {feedbackMsg && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-bold animate-fade-in">
          {feedbackMsg}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/admin/products"
            className="text-sm text-[var(--muted)] hover:text-[var(--persimmon)] font-semibold transition inline-flex items-center gap-1 mb-2"
          >
            ← Back to Products
          </Link>
          <h1 className="text-2xl font-black text-[var(--ink)]">
            {existingProduct ? "Edit Product" : "Add New Korean Product"}
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Enter wholesale trade rates, Indian regulatory compliance, and packaging specs.
          </p>
        </div>
      </div>

      {/* Form Card */}
      <form onSubmit={handleSave} className="bg-[var(--paper)] border border-[var(--line)] rounded-3xl shadow-xs overflow-hidden">
        <div className="p-6 sm:p-8 space-y-6">
          {/* Product Title & Korean Hangul */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Product Title *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Centella Soothing Ampoule 100ml"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-medium focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Korean Hangul Name
              </label>
              <input
                type="text"
                value={formData.koreanName}
                onChange={(e) => setFormData({ ...formData, koreanName: e.target.value })}
                placeholder="e.g. 마다가스카르 센텔라 앰플"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-kr font-medium focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>
          </div>

          {/* Brand, Category & SubCategory */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Brand Name *
              </label>
              <input
                type="text"
                required
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                placeholder="e.g. Skin1004, Samyang, COSRX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-medium focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as ProductCategory,
                    subCategory:
                      e.target.value === "skincare-beauty"
                        ? "Serums & Essences"
                        : "Korean Instant Noodles",
                    hsnCode: e.target.value === "skincare-beauty" ? "33049910" : "19023010",
                    complianceStatus:
                      e.target.value === "skincare-beauty"
                        ? "CDSCO Form 43 Registered"
                        : "FSSAI Green Dot (Veg)",
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-semibold focus:border-[var(--persimmon)] focus:outline-none cursor-pointer"
              >
                <option value="skincare-beauty">Korean Skincare & Beauty</option>
                <option value="food-beverages">Korean Food & Beverages</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Subcategory *
              </label>
              <input
                type="text"
                required
                value={formData.subCategory}
                onChange={(e) => setFormData({ ...formData, subCategory: e.target.value })}
                placeholder="e.g. Serums, Toners, Instant Noodles"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-medium focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>
          </div>

          {/* SKU & HSN Code */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                SKU Code
              </label>
              <input
                type="text"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value.toUpperCase() })}
                placeholder="e.g. SKN-1004-AMP"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-mono focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Indian Customs HSN Code
              </label>
              <input
                type="text"
                value={formData.hsnCode}
                onChange={(e) => setFormData({ ...formData, hsnCode: e.target.value })}
                placeholder="e.g. 33049910 or 19023010"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-mono focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>
          </div>

          {/* Pricing & MOQ */}
          <div className="p-5 rounded-2xl bg-[var(--hanji)]/60 border border-[var(--line)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-[var(--persimmon)]">
                Wholesale Pricing & MOQ
              </span>
              {formData.tradePrice > 0 && formData.mrp > 0 && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  {margin}% margin
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                  Trade Price (₹ / unit)
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={formData.tradePrice}
                  onChange={(e) => setFormData({ ...formData, tradePrice: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-bold focus:border-[var(--persimmon)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                  Retail MRP (₹)
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={formData.mrp}
                  onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-bold focus:border-[var(--persimmon)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                  Minimum Order (MOQ)
                </label>
                <input
                  type="text"
                  value={formData.moq}
                  onChange={(e) => setFormData({ ...formData, moq: e.target.value })}
                  placeholder="e.g. 48 units (1 carton)"
                  className="w-full px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-medium focus:border-[var(--persimmon)] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Inventory & Regulatory Compliance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Warehouse Units Stock
              </label>
              <input
                type="number"
                min={0}
                value={formData.stock}
                onChange={(e) => {
                  const units = Number(e.target.value);
                  const stockStatus: ProductStockStatus =
                    units <= 0 ? "out_of_stock" : units < 50 ? "low_stock" : "in_stock";
                  setFormData({ ...formData, stock: units, stockStatus });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-bold focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Stock Status
              </label>
              <select
                value={formData.stockStatus}
                onChange={(e) => setFormData({ ...formData, stockStatus: e.target.value as ProductStockStatus })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-semibold focus:border-[var(--persimmon)] focus:outline-none cursor-pointer"
              >
                <option value="in_stock">In Stock</option>
                <option value="low_stock">Low Stock (&lt; 50)</option>
                <option value="pre_order">Pre-Order</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Port Compliance
              </label>
              <select
                value={formData.complianceStatus}
                onChange={(e) => setFormData({ ...formData, complianceStatus: e.target.value as ComplianceStatus })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-semibold focus:border-[var(--persimmon)] focus:outline-none cursor-pointer"
              >
                <option value="CDSCO Form 43 Registered">CDSCO Form 43 Registered</option>
                <option value="FSSAI Green Dot (Veg)">FSSAI Green Dot (Veg)</option>
                <option value="FSSAI Brown Dot (Non-Veg)">FSSAI Brown Dot (Non-Veg)</option>
                <option value="Documentation Pending">Documentation Pending</option>
              </select>
            </div>
          </div>

          {/* Shelf Life & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Shelf Life (Months)
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={formData.shelfLifeMonths}
                onChange={(e) => setFormData({ ...formData, shelfLifeMonths: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-medium focus:border-[var(--persimmon)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                Publication Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as ProductStatus })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-semibold focus:border-[var(--persimmon)] focus:outline-none cursor-pointer"
              >
                <option value="active">Active (Available for B2B Orders)</option>
                <option value="draft">Draft (Under Review)</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1.5">
              Product Description & Ingredients
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Key features, formulation, packaging format, and storage recommendations..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] text-sm font-medium focus:border-[var(--persimmon)] focus:outline-none"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-6 sm:p-8 border-t border-[var(--line)] bg-[var(--hanji-2)]/30 flex items-center justify-between">
          <Link
            href="/admin/products"
            className="px-5 py-2.5 rounded-xl border border-[var(--line)] text-sm font-bold text-[var(--muted)] hover:bg-[var(--hanji)] transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[var(--persimmon)] hover:bg-[var(--persimmon-d)] text-white text-sm font-bold shadow-xs transition cursor-pointer"
          >
            {existingProduct ? "Save Changes" : "Create Product"}
          </button>
        </div>
      </form>
    </div>
  );
}
