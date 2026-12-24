"use client";

import { useState } from "react";
import Link from "next/link";
import { toast as notify } from "react-toastify";
import {
  Menu,
  ExternalLink,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Package,
  Image as ImageIcon,
  Tags,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import type {
  AdminCategory,
  AdminProduct,
  AdminStoreData,
  AdminSubcategory,
  SiteConfigState,
  Submission,
  SubmissionStatus,
} from "@/lib/adminStore";
import { BASE_PATH } from "@/lib/config";
import { CATS, type ArtKey, type CategoryKey } from "@/lib/catalog";
import { AdminSidebar, type AdminTab } from "./AdminSidebar";
import { BlogManager } from "./BlogManager";
import { BrandLogo, Icon } from "./Icons";

const STATUS_LABELS: Record<SubmissionStatus, string> = {
  new: "New",
  in_review: "In Review",
  replied: "Replied",
  archived: "Archived",
};

const TAB_TITLES: Record<AdminTab, string> = {
  dashboard: "Dashboard",
  forms: "Forms",
  leads: "Leads",
  "products-all": "All Products",
  "products-add": "Add Product",
  "products-edit": "Edit Product",
  "products-assign": "Assign Category",
  "products-manage": "Disable or Delete Products",
  "categories-all": "All Categories",
  "categories-create": "Create Category",
  "categories-edit": "Edit Categories",
  "categories-assign": "Assign Products",
  "categories-delete": "Delete Categories",
  blogs: "Blogs",
  settings: "Settings",
};

export function AdminDashboard({
  initialAuthenticated,
  initialUsername,
  initialData,
}: {
  initialAuthenticated: boolean;
  initialUsername?: string;
  initialData: AdminStoreData | null;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState(initialUsername || "");
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [data, setData] = useState<AdminStoreData | null>(initialData);
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // Forms filters & selection
  const [formKindFilter, setFormKindFilter] = useState<
    "all" | "contact" | "enquiry" | "newsletter"
  >("all");
  const [formSearch, setFormSearch] = useState("");
  const [selectedForm, setSelectedForm] = useState<Submission | null>(null);
  const [formNoteDraft, setFormNoteDraft] = useState("");

  // Leads filters & selection
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>("all");
  const [leadSearch, setLeadSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<Submission | null>(null);
  const [leadNoteDraft, setLeadNoteDraft] = useState("");

  // Add Product state
  const [newProdName, setNewProdName] = useState("");
  const [newProdKr, setNewProdKr] = useState("");
  const [newProdCat, setNewProdCat] = useState<string>(
    initialData?.categories?.[0]?.slug || "skincare-beauty"
  );
  const [newProdSub, setNewProdSub] = useState(
    CATS["skincare-beauty"].subs[0].slug
  );
  const [newProdBrand, setNewProdBrand] = useState("");
  const [newProdSku, setNewProdSku] = useState("");
  const [newProdMoq, setNewProdMoq] = useState("");
  const [newProdImage, setNewProdImage] = useState("");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdEnabled, setNewProdEnabled] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Category management state
  const [catMode, setCatMode] = useState<"main" | "sub">("main");
  const [catEditingId, setCatEditingId] = useState<string | null>(null);
  const [catName, setCatName] = useState("");
  const [catKr, setCatKr] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catLead, setCatLead] = useState("");
  const [catIntro, setCatIntro] = useState("");
  const [catImage, setCatImage] = useState("");
  const [catEnabled, setCatEnabled] = useState(true);

  // Subcategory management state
  const [subEditingId, setSubEditingId] = useState<string | null>(null);
  const [subName, setSubName] = useState("");
  const [subKr, setSubKr] = useState("");
  const [subSlug, setSubSlug] = useState("");
  const [subParentCat, setSubParentCat] = useState<string>(
    initialData?.categories?.[0]?.slug || "skincare-beauty"
  );
  const [subDesc, setSubDesc] = useState("");
  const [subArt, setSubArt] = useState<string>("jar");
  const [subMockup, setSubMockup] = useState("");
  const [subTypes, setSubTypes] = useState("");
  const [subEnabled, setSubEnabled] = useState(true);
  const [subSearch, setSubSearch] = useState("");
  const [subParentFilter, setSubParentFilter] = useState<string>("all");
  const [subStatusFilter, setSubStatusFilter] = useState<
    "all" | "active" | "disabled"
  >("all");
  const [confirmDeleteSubId, setConfirmDeleteSubId] = useState<string | null>(
    null
  );
  const [assignSubId, setAssignSubId] = useState<string>(
    initialData?.subcategories?.[0]?.id || ""
  );

  // Edit Product state
  const [editProd, setEditProd] = useState<AdminProduct | null>(
    initialData?.products?.[0] || null
  );

  // Manage / All Products filters & UI state
  const [manageCatFilter, setManageCatFilter] = useState<string>("all");
  const [manageStatusFilter, setManageStatusFilter] = useState<
    "all" | "active" | "disabled"
  >("all");
  const [manageSearch, setManageSearch] = useState("");
  const [editProdSearch, setEditProdSearch] = useState("");
  const [catSearch, setCatSearch] = useState("");
  const [catStatusFilter, setCatStatusFilter] = useState<
    "all" | "active" | "disabled"
  >("all");
  const [imgMode, setImgMode] = useState<"upload" | "url" | "preset">("upload");
  const [confirmDeleteProdId, setConfirmDeleteProdId] = useState<string | null>(
    null
  );
  const [confirmDeleteCatId, setConfirmDeleteCatId] = useState<string | null>(
    null
  );

  // Assign Category (products-assign) & Assign Products (categories-assign) state
  const [assignSelectedProdIds, setAssignSelectedProdIds] = useState<string[]>(
    []
  );
  const [assignTargetCat, setAssignTargetCat] = useState<string>(
    initialData?.categories?.[0]?.slug || "skincare-beauty"
  );
  const [assignTargetSub, setAssignTargetSub] = useState<string>(
    CATS["skincare-beauty"].subs[0]?.slug || "general"
  );
  const [assignCatSlug, setAssignCatSlug] = useState<string>(
    initialData?.categories?.[0]?.slug || ""
  );
  const [assignProdFilterMode, setAssignProdFilterMode] = useState<
    "all" | "assigned" | "unassigned"
  >("all");
  const [assignProdSearch, setAssignProdSearch] = useState("");

  // Settings form
  const [cfg, setCfg] = useState<SiteConfigState>(
    initialData?.config || {
      siteUrl: "https://www.m5clogs.in",
      whatsapp: "918796200588",
      email: "korea@m5clogs.com",
      phone: "+91 87962 00588",
      address: "",
      responseTime: "as soon as possible",
      directToConsumer: false,
    }
  );

  // Change password form
  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passMsg, setPassMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [passSaving, setPassSaving] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    if (!curPass) {
      setPassMsg({ type: "err", text: "Enter your current password." });
      return;
    }
    if (newPass.length < 6) {
      setPassMsg({ type: "err", text: "New password must be at least 6 characters." });
      return;
    }
    if (newPass !== confirmPass) {
      setPassMsg({ type: "err", text: "New passwords do not match." });
      return;
    }
    setPassSaving(true);
    try {
      const res = await fetch(`${BASE_PATH}/api/admin/change-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: curPass,
          newPassword: newPass,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        const err = json.error || "Unable to update password.";
        setPassMsg({ type: "err", text: err });
        notify.error(err);
        return;
      }
      setCurPass("");
      setNewPass("");
      setConfirmPass("");
      setPassMsg({ type: "ok", text: "Password updated successfully." });
      showToast("Admin password updated.");
    } catch {
      setPassMsg({ type: "err", text: "Unable to reach server." });
      notify.error("Unable to reach server.");
    } finally {
      setPassSaving(false);
    }
  };

  const showToast = (msg: string) => {
    const isErr = /fail|error|unable|invalid|incorrect|missing/i.test(msg);
    if (isErr) {
      notify.error(msg);
    } else {
      notify.success(msg);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch(`${BASE_PATH}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setLoginError(err.error || "Invalid credentials.");
        setLoginLoading(false);
        return;
      }
      const dataRes = await fetch(`${BASE_PATH}/api/admin/data`);
      const store = (await dataRes.json()) as AdminStoreData;
      setData(store);
      setCfg(store.config);
      setEditProd(store.products?.[0] || null);
      setUsername(loginUser);
      setAuthenticated(true);
    } catch {
      setLoginError("Unable to sign in. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch(`${BASE_PATH}/api/admin/logout`, { method: "POST" });
    setAuthenticated(false);
    setData(null);
    setLoginPass("");
  };

  const patchStore = async (payload: Record<string, unknown>, msg: string) => {
    setSaving(true);
    try {
      const res = await fetch(`${BASE_PATH}/api/admin/data`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        showToast("Failed to save changes.");
        return null;
      }
      const updated = (await res.json()) as AdminStoreData;
      setData(updated);
      showToast(msg);
      return updated;
    } finally {
      setSaving(false);
    }
  };

  if (!authenticated || !data) {
    return (
      <div className="adm-login-wrap">
        <div className="adm-login-card">
          <div className="adm-login-head">
            <Link className="logo" href="/" aria-label="M5C Logistics home">
              <BrandLogo />
            </Link>
            <span className="adm-badge">Admin Portal</span>
          </div>

          <h1>Sign in</h1>
          <p className="muted" style={{ marginBottom: "24px" }}>
            Manage forms, leads, products and site settings.
          </p>

          <form className="fs" onSubmit={handleLogin}>
            <div>
              <label htmlFor="admUser">Username</label>
              <input
                id="admUser"
                type="text"
                autoComplete="username"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="admin"
              />
            </div>
            <div>
              <label htmlFor="admPass">Password</label>
              <input
                id="admPass"
                type="password"
                autoComplete="current-password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {loginError ? (
              <p className="err show" role="alert">
                {loginError}
              </p>
            ) : null}

            <button
              className="btn btn-p"
              type="submit"
              disabled={loginLoading}
              style={{ width: "100%" }}
            >
              {loginLoading ? "Signing in..." : "Sign in to Admin"}{" "}
              <Icon name="arrow" />
            </button>
          </form>

          <p
            className="muted"
            style={{ fontSize: ".85rem", marginTop: "20px", marginBottom: 0 }}
          >
            <Link href="/">← Back to M5C Logistics</Link>
          </p>
        </div>
      </div>
    );
  }

  const leadsList = data.submissions.filter((s) => s.kind === "enquiry");
  const formsList = data.submissions.filter(
    (s) => s.kind === "contact" || s.kind === "enquiry"
  );
  const newLeadsCount = leadsList.filter((s) => s.status === "new").length;
  const activeProductsCount = data.products.filter((p) => p.enabled).length;

  const filteredLeads = leadsList.filter((s) => {
    if (leadStatusFilter !== "all" && s.status !== leadStatusFilter)
      return false;
    if (leadSearch.trim()) {
      const q = leadSearch.trim().toLowerCase();
      const hay =
        `${s.name} ${s.company || ""} ${s.email} ${s.city || ""} ${s.businessType || ""} ${s.message || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const filteredForms = formsList.filter((s) => {
    if (formKindFilter !== "all" && s.kind !== formKindFilter) return false;
    if (formSearch.trim()) {
      const q = formSearch.trim().toLowerCase();
      const hay =
        `${s.name} ${s.email} ${s.topic || ""} ${s.product || ""} ${s.city || ""} ${s.message || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const filteredProducts = data.products.filter((p) => {
    if (manageCatFilter !== "all" && p.category !== manageCatFilter)
      return false;
    if (manageStatusFilter === "active" && !p.enabled) return false;
    if (manageStatusFilter === "disabled" && p.enabled) return false;
    if (manageSearch.trim()) {
      const q = manageSearch.trim().toLowerCase();
      const hay =
        `${p.name} ${p.krName || ""} ${p.sku || ""} ${p.brand || ""} ${p.subcategory}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const filteredEditProducts = data.products.filter((p) => {
    if (!editProdSearch.trim()) return true;
    const q = editProdSearch.trim().toLowerCase();
    return `${p.name} ${p.krName || ""} ${p.sku || ""} ${p.brand || ""}`
      .toLowerCase()
      .includes(q);
  });

  const filteredCategories = (data.categories || []).filter((c) => {
    if (catStatusFilter === "active" && !c.enabled) return false;
    if (catStatusFilter === "disabled" && c.enabled) return false;
    if (!catSearch.trim()) return true;
    const q = catSearch.trim().toLowerCase();
    return `${c.name} ${c.kr || ""} ${c.slug}`.toLowerCase().includes(q);
  });

  const allSubcategories = data.subcategories || [];
  const filteredSubcategories = allSubcategories.filter((s) => {
    if (subParentFilter !== "all" && s.category !== subParentFilter)
      return false;
    if (subStatusFilter === "active" && !s.enabled) return false;
    if (subStatusFilter === "disabled" && s.enabled) return false;
    if (!subSearch.trim()) return true;
    const q = subSearch.trim().toLowerCase();
    return `${s.name} ${s.kr || ""} ${s.slug} ${s.category} ${(s.types || []).join(" ")}`
      .toLowerCase()
      .includes(q);
  });

  const resolveImageSrc = (img?: string) => {
    if (!img) return "";
    return img.startsWith("/images/") ? `${BASE_PATH}${img}` : img;
  };

  const MOCKUP_PRESETS: [string, string][] = [
    ["/images/products/snail-96-essence.png", "Snail 96 Mucin Essence"],
    ["/images/products/dive-in-toner.png", "DIVE IN Toner"],
    ["/images/products/zero-pore-cream.jpg", "Zero Pore Cream 2.0"],
    ["/images/products/collagen-jelly-cream.jpg", "Collagen Jelly Cream"],
    ["/images/products/bio-collagen-mask.png", "Bio-Collagen Deep Mask"],
    ["/images/products/collagen-night-mask.jpg", "Collagen Night Wrapping Mask"],
    ["/images/products/clean-it-zero-balm.png", "Clean It Zero Balm"],
    ["/images/products/good-morning-cleanser.jpg", "Good Morning Gel Cleanser"],
    ["/images/products/pdrn-facial-mist.jpg", "PDRN Facial Mist"],
  ];

  const handleImageUpload = (
    file: File | undefined,
    onDone: (url: string) => void,
    folder?: string
  ) => {
    if (!file) return;
    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch(`${BASE_PATH}/api/admin/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            dataUri: String(reader.result || ""),
            ...(folder ? { folder } : {}),
          }),
        });
        const json = (await res.json()) as {
          url?: string;
          error?: string;
        };
        if (!res.ok || !json.url) {
          showToast(json.error || "Upload failed.");
          return;
        }
        onDone(json.url);
        showToast("Image uploaded to Cloudinary.");
      } catch {
        showToast("Unable to upload image.");
      } finally {
        setUploadingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const getCategoryName = (slug: string) => {
    const found = (data.categories || []).find((c) => c.slug === slug);
    if (found) return found.name;
    return (CATS as Record<string, { name: string }>)[slug]?.name || slug;
  };

  const getSubOptions = (catSlugValue: string) => {
    const live = (data.subcategories || []).filter(
      (s) => s.category === catSlugValue
    );
    if (live.length > 0) {
      return live.map((s) => ({ slug: s.slug, name: s.name }));
    }
    return (
      (CATS as Record<string, (typeof CATS)[CategoryKey]>)[catSlugValue]
        ?.subs || []
    );
  };

  const getSubcategoryName = (catSlugValue: string, subSlugValue: string) => {
    const live = (data.subcategories || []).find(
      (s) => s.category === catSlugValue && s.slug === subSlugValue
    );
    if (live) return live.name;
    const fallback = (CATS as Record<string, (typeof CATS)[CategoryKey]>)[
      catSlugValue
    ]?.subs.find((s) => s.slug === subSlugValue);
    return fallback?.name || subSlugValue;
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    const now = new Date().toISOString();
    const product: AdminProduct = {
      id: `prod-${Date.now()}`,
      name: newProdName.trim(),
      krName: newProdKr.trim() || undefined,
      category: newProdCat,
      subcategory: newProdSub.trim() || "general",
      brand: newProdBrand.trim() || undefined,
      sku: newProdSku.trim() || undefined,
      moq: newProdMoq.trim() || undefined,
      image: newProdImage.trim() || undefined,
      description: newProdDesc.trim(),
      enabled: newProdEnabled,
      createdAt: now,
      updatedAt: now,
    };
    const updated = await patchStore(
      { action: "save_product", product },
      "Product added."
    );
    if (updated) {
      setNewProdName("");
      setNewProdKr("");
      setNewProdBrand("");
      setNewProdSku("");
      setNewProdMoq("");
      setNewProdImage("");
      setNewProdDesc("");
      setNewProdEnabled(true);
      setEditProd(updated.products[0] || product);
    }
  };

  const resetCategoryForm = () => {
    setCatEditingId(null);
    setCatName("");
    setCatKr("");
    setCatSlug("");
    setCatLead("");
    setCatIntro("");
    setCatImage("");
    setCatEnabled(true);
  };

  const loadCategoryForEdit = (cat: AdminCategory) => {
    setCatEditingId(cat.id);
    setCatName(cat.name);
    setCatKr(cat.kr || "");
    setCatSlug(cat.slug);
    setCatLead(cat.lead || "");
    setCatIntro(cat.intro || "");
    setCatImage(cat.image || "");
    setCatEnabled(cat.enabled);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const updated = await patchStore(
      {
        action: "save_category",
        category: {
          ...(catEditingId ? { id: catEditingId } : {}),
          name: catName.trim(),
          kr: catKr.trim() || undefined,
          slug: catSlug.trim() || undefined,
          lead: catLead.trim(),
          intro: catIntro.trim(),
          image: catImage.trim() || undefined,
          enabled: catEnabled,
        },
      },
      catEditingId ? "Category updated." : "Category created."
    );
    if (updated) {
      resetCategoryForm();
    }
  };

  const resetSubcategoryForm = () => {
    setSubEditingId(null);
    setSubName("");
    setSubKr("");
    setSubSlug("");
    setSubParentCat((data.categories || [])[0]?.slug || "skincare-beauty");
    setSubDesc("");
    setSubArt("jar");
    setSubMockup("");
    setSubTypes("");
    setSubEnabled(true);
  };

  const loadSubcategoryForEdit = (sub: AdminSubcategory) => {
    setSubEditingId(sub.id);
    setSubName(sub.name);
    setSubKr(sub.kr || "");
    setSubSlug(sub.slug);
    setSubParentCat(sub.category);
    setSubDesc(sub.desc || "");
    setSubArt(sub.art || "jar");
    setSubMockup(sub.mockup || "");
    setSubTypes((sub.types || []).join(", "));
    setSubEnabled(sub.enabled);
  };

  const handleSaveSubcategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim() || !subParentCat.trim()) return;
    const typesArr = subTypes
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const updated = await patchStore(
      {
        action: "save_subcategory",
        subcategory: {
          ...(subEditingId ? { id: subEditingId } : {}),
          name: subName.trim(),
          kr: subKr.trim() || undefined,
          slug: subSlug.trim() || undefined,
          category: subParentCat,
          art: subArt || "jar",
          mockup: subMockup.trim() || undefined,
          desc: subDesc.trim(),
          types: typesArr,
          enabled: subEnabled,
        },
      },
      subEditingId ? "Subcategory updated." : "Subcategory created."
    );
    if (updated) {
      resetSubcategoryForm();
    }
  };

  const handleSaveEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProd || !editProd.name.trim()) return;
    await patchStore(
      { action: "save_product", product: editProd },
      "Product updated."
    );
  };

  const assignProductsToCategory = async (
    productIds: string[],
    targetCategorySlug: string,
    targetSubcategory?: string
  ) => {
    if (!productIds.length || !targetCategorySlug) return;
    setSaving(true);
    try {
      const subs = getSubOptions(targetCategorySlug);
      const fallbackSub = subs[0]?.slug || "general";
      let latestStore: AdminStoreData | null = null;
      for (const pid of productIds) {
        const prod = data.products.find((p) => p.id === pid);
        if (!prod) continue;
        const nextSub =
          targetSubcategory?.trim() ||
          (prod.category === targetCategorySlug ? prod.subcategory : fallbackSub);
        const res = await fetch(`${BASE_PATH}/api/admin/data`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "save_product",
            product: {
              ...prod,
              category: targetCategorySlug,
              subcategory: nextSub,
              updatedAt: new Date().toISOString(),
            },
          }),
        });
        if (res.ok) {
          latestStore = (await res.json()) as AdminStoreData;
        }
      }
      if (latestStore) {
        setData(latestStore);
        showToast(
          `Assigned ${productIds.length} ${productIds.length === 1 ? "product" : "products"} to ${getCategoryName(targetCategorySlug)}.`
        );
      } else {
        showToast("Failed to assign category.");
      }
    } finally {
      setSaving(false);
    }
  };

  const renderProductForm = (opts: {
    prefix: string;
    values: {
      name: string;
      krName: string;
      category: string;
      subcategory: string;
      brand: string;
      sku: string;
      moq: string;
      image: string;
      description: string;
      enabled: boolean;
    };
    onChange: (patch: Partial<typeof opts.values>) => void;
    onSubmit: (e: React.FormEvent) => void;
    submitLabel: string;
    extraActions?: React.ReactNode;
  }) => {
    const { prefix, values, onChange, onSubmit, submitLabel, extraActions } =
      opts;
    const subs = getSubOptions(values.category);
    const previewSrc = resolveImageSrc(values.image);

    return (
      <form className="adm-form-layout" onSubmit={onSubmit}>
        <div className="card fs">
          <div className="adm-section-head">
            <div>
              <h3>Product Details</h3>
              <small>Core catalog information shown to wholesale buyers</small>
            </div>
          </div>

          <div className="f2">
            <div>
              <label htmlFor={`${prefix}Name`}>Product name</label>
              <input
                id={`${prefix}Name`}
                required
                value={values.name}
                onChange={(e) => onChange({ name: e.target.value })}
                placeholder="e.g. Centella Soothing Serum"
              />
            </div>
            <div>
              <label htmlFor={`${prefix}Kr`}>
                Korean name <span className="hint">(optional)</span>
              </label>
              <input
                id={`${prefix}Kr`}
                value={values.krName}
                onChange={(e) => onChange({ krName: e.target.value })}
                placeholder="e.g. 센텔라 세럼"
              />
            </div>
          </div>

          <div className="f2">
            <div>
              <label htmlFor={`${prefix}Cat`}>Category</label>
              <select
                id={`${prefix}Cat`}
                value={values.category}
                onChange={(e) => {
                  const c = e.target.value;
                  const nextSubs = getSubOptions(c);
                  onChange({
                    category: c,
                    subcategory: nextSubs[0]?.slug || "general",
                  });
                }}
              >
                {(data.categories || []).map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${prefix}Sub`}>Subcategory</label>
              {subs.length > 0 ? (
                <select
                  id={`${prefix}Sub`}
                  value={values.subcategory}
                  onChange={(e) => onChange({ subcategory: e.target.value })}
                >
                  {subs.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={`${prefix}Sub`}
                  value={values.subcategory}
                  onChange={(e) => onChange({ subcategory: e.target.value })}
                  placeholder="e.g. general"
                />
              )}
            </div>
          </div>

          <div className="f2">
            <div>
              <label htmlFor={`${prefix}Brand`}>Brand</label>
              <input
                id={`${prefix}Brand`}
                value={values.brand}
                onChange={(e) => onChange({ brand: e.target.value })}
                placeholder="Korean brand name"
              />
            </div>
            <div>
              <label htmlFor={`${prefix}Sku`}>SKU / Code</label>
              <input
                id={`${prefix}Sku`}
                value={values.sku}
                onChange={(e) => onChange({ sku: e.target.value })}
                placeholder="e.g. KBEAUTY-SER-01"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${prefix}Moq`}>Minimum Order Quantity (MOQ)</label>
            <input
              id={`${prefix}Moq`}
              value={values.moq}
              onChange={(e) => onChange({ moq: e.target.value })}
              placeholder="e.g. 24 units / 10 cartons"
            />
          </div>

          <div>
            <label htmlFor={`${prefix}Desc`}>Description</label>
            <textarea
              id={`${prefix}Desc`}
              rows={4}
              value={values.description}
              onChange={(e) => onChange({ description: e.target.value })}
              placeholder="Key product details, pack size, shelf life..."
            />
          </div>
        </div>

        <div style={{ display: "grid", gap: "18px" }}>
          <div className="card fs">
            <div className="adm-section-head">
              <div>
                <h3>Product Media</h3>
                <small>Upload, paste URL, or pick a mockup</small>
              </div>
              {values.image ? (
                <button
                  type="button"
                  className="adm-icon-btn"
                  onClick={() => onChange({ image: "" })}
                >
                  Clear
                </button>
              ) : null}
            </div>

            <div className="adm-img-preview">
              {previewSrc ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={previewSrc} alt="Product preview" />
              ) : (
                <>
                  <ImageIcon size={28} style={{ color: "var(--muted)" }} />
                  <span className="muted" style={{ fontSize: ".84rem" }}>
                    No product image selected
                  </span>
                </>
              )}
            </div>

            <div className="adm-seg" role="tablist" aria-label="Image source">
              <button
                type="button"
                className={imgMode === "upload" ? "active" : ""}
                onClick={() => setImgMode("upload")}
              >
                Upload
              </button>
              <button
                type="button"
                className={imgMode === "url" ? "active" : ""}
                onClick={() => setImgMode("url")}
              >
                Image URL
              </button>
              <button
                type="button"
                className={imgMode === "preset" ? "active" : ""}
                onClick={() => setImgMode("preset")}
              >
                Mockup
              </button>
            </div>

            {imgMode === "upload" && (
              <div>
                <label htmlFor={`${prefix}Upload`}>
                  Upload image{" "}
                  <span className="hint">
                    (
                    {data.cloudinaryConfigured
                      ? "Cloudinary ready"
                      : "Cloudinary env vars not set"}
                    )
                  </span>
                </label>
                <input
                  id={`${prefix}Upload`}
                  type="file"
                  accept="image/*"
                  disabled={uploadingImage}
                  onChange={(e) => {
                    handleImageUpload(e.target.files?.[0], (url) =>
                      onChange({ image: url })
                    );
                    e.currentTarget.value = "";
                  }}
                />
              </div>
            )}

            {imgMode === "url" && (
              <div>
                <label htmlFor={`${prefix}ImgUrl`}>Image URL or path</label>
                <input
                  id={`${prefix}ImgUrl`}
                  value={values.image}
                  onChange={(e) => onChange({ image: e.target.value })}
                  placeholder="/images/products/... or https://..."
                />
              </div>
            )}

            {imgMode === "preset" && (
              <div>
                <label htmlFor={`${prefix}Preset`}>Built-in mockup</label>
                <select
                  id={`${prefix}Preset`}
                  value={
                    MOCKUP_PRESETS.some(([u]) => u === values.image)
                      ? values.image
                      : ""
                  }
                  onChange={(e) => {
                    if (e.target.value) onChange({ image: e.target.value });
                  }}
                >
                  <option value="">Select mockup...</option>
                  {MOCKUP_PRESETS.map(([u, label]) => (
                    <option key={u} value={u}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="card fs">
            <div className="adm-section-head">
              <div>
                <h3>Visibility & Save</h3>
                <small>Control whether this item appears in the catalog</small>
              </div>
            </div>

            <label className="adm-toggle-card">
              <div>
                <b>Active in catalog</b>
                <small>
                  {values.enabled
                    ? "Visible on public product pages"
                    : "Hidden from public catalog"}
                </small>
              </div>
              <input
                type="checkbox"
                checked={values.enabled}
                onChange={(e) => onChange({ enabled: e.target.checked })}
              />
            </label>

            <div className="adm-actions-row">
              <button className="btn btn-p" type="submit" disabled={saving}>
                {submitLabel}
              </button>
              {extraActions}
            </div>
          </div>
        </div>
      </form>
    );
  };

  const renderCategoryModeToggle = () => (
    <div
      className="adm-seg"
      role="radiogroup"
      aria-label="Category level"
      style={{ padding: "4px", gap: "4px", flexShrink: 0 }}
    >
      {(
        [
          ["main", "Main Category"],
          ["sub", "Subcategory"],
        ] as const
      ).map(([mode, label]) => {
        const active = catMode === mode;
        return (
          <label
            key={mode}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "6px",
              font: "600 .82rem var(--sans)",
              cursor: "pointer",
              background: active ? "#fff" : "transparent",
              color: active ? "var(--ink)" : "var(--muted)",
              boxShadow: active ? "0 1px 3px rgba(0,0,0,.08)" : "none",
              userSelect: "none",
              whiteSpace: "nowrap",
              margin: 0,
              width: "auto",
            }}
          >
            <input
              type="radio"
              name={`cat-mode-${tab}`}
              value={mode}
              checked={active}
              onChange={() => {
                setCatMode(mode);
                setAssignSelectedProdIds([]);
              }}
              style={{
                accentColor: "var(--persimmon)",
                margin: 0,
                width: "auto",
                flexShrink: 0,
              }}
            />
            {label}
          </label>
        );
      })}
    </div>
  );

  const renderSubcategoryForm = (mode: "create" | "edit") => (
    <form className="card fs" onSubmit={handleSaveSubcategory}>
      <div className="adm-section-head">
        <div>
          <h3>{mode === "edit" ? "Edit Subcategory" : "Subcategory Details"}</h3>
          <small>
            {mode === "edit"
              ? "Update subcategory details, parent category, and visibility"
              : "Add a new subcategory under a main category"}
          </small>
        </div>
        {mode === "edit" && subEditingId ? (
          <button
            type="button"
            className="adm-icon-btn"
            onClick={resetSubcategoryForm}
          >
            Clear selection
          </button>
        ) : null}
      </div>

      <div>
        <label htmlFor={`subParent-${mode}`}>Parent main category</label>
        <select
          id={`subParent-${mode}`}
          required
          value={subParentCat}
          onChange={(e) => setSubParentCat(e.target.value)}
        >
          {(data.categories || []).map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name} ({c.slug})
            </option>
          ))}
        </select>
      </div>

      <div className="f2">
        <div>
          <label htmlFor={`subName-${mode}`}>Subcategory name</label>
          <input
            id={`subName-${mode}`}
            required
            value={subName}
            onChange={(e) => setSubName(e.target.value)}
            placeholder="e.g. Eye Creams"
          />
        </div>
        <div>
          <label htmlFor={`subKr-${mode}`}>
            Korean label <span className="hint">(optional)</span>
          </label>
          <input
            id={`subKr-${mode}`}
            value={subKr}
            onChange={(e) => setSubKr(e.target.value)}
            placeholder="e.g. 아이크림"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`subSlug-${mode}`}>
          Slug <span className="hint">(auto-generated if empty)</span>
        </label>
        <input
          id={`subSlug-${mode}`}
          value={subSlug}
          onChange={(e) => setSubSlug(e.target.value)}
          placeholder="e.g. eye-creams"
        />
      </div>

      <div>
        <label htmlFor={`subDesc-${mode}`}>Description</label>
        <textarea
          id={`subDesc-${mode}`}
          rows={2}
          value={subDesc}
          onChange={(e) => setSubDesc(e.target.value)}
          placeholder="Short description of this subcategory..."
        />
      </div>

      <div>
        <label htmlFor={`subTypes-${mode}`}>
          Product types <span className="hint">(comma-separated, optional)</span>
        </label>
        <input
          id={`subTypes-${mode}`}
          value={subTypes}
          onChange={(e) => setSubTypes(e.target.value)}
          placeholder="e.g. Gel creams, Peptide creams, Patches"
        />
      </div>

      <div className="f2">
        <div>
          <label htmlFor={`subArt-${mode}`}>
            Fallback illustration <span className="hint">(if no image)</span>
          </label>
          <select
            id={`subArt-${mode}`}
            value={subArt}
            onChange={(e) => setSubArt(e.target.value)}
          >
            {(
              [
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
              ] as ArtKey[]
            ).map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`subMockup-${mode}`}>
            Subcategory image <span className="hint">(Cloudinary or URL)</span>
          </label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              id={`subMockup-${mode}`}
              value={subMockup}
              onChange={(e) => setSubMockup(e.target.value)}
              placeholder="/images/products/... or https://..."
              style={{ flex: 1, minWidth: 0 }}
            />
            <label
              className="btn btn-o btn-sm"
              style={{
                cursor: uploadingImage ? "wait" : "pointer",
                margin: 0,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {uploadingImage ? "Uploading..." : "Upload"}
              <input
                type="file"
                accept="image/*"
                disabled={uploadingImage}
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  handleImageUpload(
                    file,
                    (url) => setSubMockup(url),
                    "m5clogs-subcategories"
                  );
                }}
              />
            </label>
          </div>
          {subMockup ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "8px",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveImageSrc(subMockup)}
                alt={subName || "Subcategory preview"}
                style={{
                  width: "52px",
                  height: "52px",
                  objectFit: "contain",
                  borderRadius: "6px",
                  border: "1px solid var(--line)",
                  background: "#fff",
                  padding: "4px",
                }}
              />
              <button
                type="button"
                className="adm-icon-btn danger"
                onClick={() => setSubMockup("")}
              >
                Remove
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <label className="adm-toggle-card">
        <div>
          <b>Active subcategory</b>
          <small>
            {subEnabled
              ? "Visible for product assignment and catalog"
              : "Hidden from public catalog"}
          </small>
        </div>
        <input
          type="checkbox"
          checked={subEnabled}
          onChange={(e) => setSubEnabled(e.target.checked)}
        />
      </label>

      <div className="adm-actions-row">
        <button className="btn btn-p" type="submit" disabled={saving}>
          {mode === "edit" ? "Update Subcategory" : "Create Subcategory"}
        </button>
        {mode === "edit" && subEditingId ? (
          <button
            type="button"
            className="btn btn-o"
            onClick={resetSubcategoryForm}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );

  const renderCategoryForm = (mode: "create" | "edit") => (
    <form className="card fs" onSubmit={handleSaveCategory}>
      <div className="adm-section-head">
        <div>
          <h3>{mode === "edit" ? "Edit Category" : "Category Details"}</h3>
          <small>
            {mode === "edit"
              ? "Update category details, slug, and visibility"
              : "Add a new product group to the catalog"}
          </small>
        </div>
        {mode === "edit" && catEditingId ? (
          <button
            type="button"
            className="adm-icon-btn"
            onClick={resetCategoryForm}
          >
            Clear selection
          </button>
        ) : null}
      </div>

      <div className="f2">
        <div>
          <label htmlFor={`catName-${mode}`}>Category name</label>
          <input
            id={`catName-${mode}`}
            required
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            placeholder="e.g. Korean Home & Lifestyle"
          />
        </div>
        <div>
          <label htmlFor={`catKr-${mode}`}>
            Korean label <span className="hint">(optional)</span>
          </label>
          <input
            id={`catKr-${mode}`}
            value={catKr}
            onChange={(e) => setCatKr(e.target.value)}
            placeholder="e.g. 리빙"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`catSlug-${mode}`}>
          Slug <span className="hint">(auto-generated if empty)</span>
        </label>
        <input
          id={`catSlug-${mode}`}
          value={catSlug}
          onChange={(e) => setCatSlug(e.target.value)}
          placeholder="e.g. home-lifestyle"
        />
      </div>

      <div>
        <label htmlFor={`catLead-${mode}`}>Lead summary</label>
        <textarea
          id={`catLead-${mode}`}
          rows={2}
          value={catLead}
          onChange={(e) => setCatLead(e.target.value)}
          placeholder="Short description of this category..."
        />
      </div>

      <div>
        <label htmlFor={`catIntro-${mode}`}>
          Intro <span className="hint">(optional)</span>
        </label>
        <textarea
          id={`catIntro-${mode}`}
          rows={2}
          value={catIntro}
          onChange={(e) => setCatIntro(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor={`catImage-${mode}`}>
          Category hero image{" "}
          <span className="hint">(Cloudinary upload or URL, optional)</span>
        </label>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <input
            id={`catImage-${mode}`}
            value={catImage}
            onChange={(e) => setCatImage(e.target.value)}
            placeholder="/images/products/... or https://res.cloudinary.com/..."
            style={{ flex: 1, minWidth: 0 }}
          />
          <label
            className="btn btn-o btn-sm"
            style={{
              cursor: uploadingImage ? "wait" : "pointer",
              margin: 0,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {uploadingImage ? "Uploading..." : "Upload Image"}
            <input
              type="file"
              accept="image/*"
              disabled={uploadingImage}
              style={{ display: "none" }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                handleImageUpload(
                  file,
                  (url) => setCatImage(url),
                  "m5clogs-categories"
                );
              }}
            />
          </label>
        </div>
        {catImage ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "8px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveImageSrc(catImage)}
              alt={catName || "Category preview"}
              style={{
                width: "64px",
                height: "64px",
                objectFit: "contain",
                borderRadius: "6px",
                border: "1px solid var(--line)",
                background: "#fff",
                padding: "4px",
              }}
            />
            <button
              type="button"
              className="adm-icon-btn danger"
              onClick={() => setCatImage("")}
            >
              Remove image
            </button>
          </div>
        ) : null}
      </div>

      <label className="adm-toggle-card">
        <div>
          <b>Active category</b>
          <small>
            {catEnabled
              ? "Visible in catalog navigation"
              : "Hidden from public catalog"}
          </small>
        </div>
        <input
          type="checkbox"
          checked={catEnabled}
          onChange={(e) => setCatEnabled(e.target.checked)}
        />
      </label>

      <div className="adm-actions-row">
        <button className="btn btn-p" type="submit" disabled={saving}>
          {mode === "edit" ? "Update Category" : "Create Category"}
        </button>
        {mode === "edit" && catEditingId ? (
          <button
            type="button"
            className="btn btn-o"
            onClick={resetCategoryForm}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );

  return (
    <div className="adm-layout">
      <AdminSidebar
        activeTab={tab}
        setActiveTab={setTab}
        onLogout={handleLogout}
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        counts={{
          forms: formsList.length + data.subscribers.length,
          leads: leadsList.length,
          newLeads: newLeadsCount,
          products: data.products.length,
          categories: (data.categories || []).length,
        }}
      />

      <div className="adm-col">
        <header className="adm-topbar">
          <div className="adm-topbar-l">
            <button
              type="button"
              className="adm-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={18} />
            </button>
            <span className="adm-sys-tag">M5C System</span>
            <h1 className="adm-topbar-title">{TAB_TITLES[tab]}</h1>
          </div>

          <div className="adm-topbar-r">
            <span className="adm-session-pill">
              <span className="adm-session-dot" />
              <span className="adm-session-full">
                Admin Session Active ({username})
              </span>
              <span className="adm-session-short">Active</span>
            </span>
            <Link className="btn btn-o btn-sm" href="/" target="_blank">
              View site <ExternalLink size={14} />
            </Link>
          </div>
        </header>

        <div className="adm-scroll">
          <div className="adm-main">

            {tab === "dashboard" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">
                      Dashboard <span className="kr">관리자</span>
                    </span>
                    <h2>M5C Logistics Overview</h2>
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("products-add")}
                    >
                      + Add product
                    </button>
                    <button
                      type="button"
                      className="btn btn-p btn-sm"
                      onClick={() => setTab("leads")}
                    >
                      Review leads <Icon name="arrow" />
                    </button>
                  </div>
                </div>

                <div className="adm-kpis">
                  <div className="adm-kpi">
                    <span>Business Leads</span>
                    <b>{leadsList.length}</b>
                    <small>{newLeadsCount} new awaiting review</small>
                  </div>
                  <div className="adm-kpi">
                    <span>Form Submissions</span>
                    <b>{formsList.length}</b>
                    <small>Contact &amp; business enquiry forms</small>
                  </div>
                  <div className="adm-kpi">
                    <span>Products</span>
                    <b>{data.products.length}</b>
                    <small>{activeProductsCount} active in catalog</small>
                  </div>
                  <div className="adm-kpi">
                    <span>Subscribers</span>
                    <b>{data.subscribers.length}</b>
                    <small>Newsletter sign-ups</small>
                  </div>
                </div>

                <div className="adm-grid2">
                  <div className="card">
                    <h3 style={{ marginBottom: "14px" }}>Recent Leads</h3>
                    {leadsList.length === 0 ? (
                      <p className="muted" style={{ margin: 0 }}>
                        No business leads yet. Wholesale &amp; partnership
                        enquiries appear here automatically.
                      </p>
                    ) : (
                      <div className="adm-list">
                        {leadsList.slice(0, 5).map((s) => (
                          <div key={s.id} className="adm-list-row">
                            <div>
                              <b>{s.name}</b>{" "}
                              <span className="muted">
                                {s.company ? `· ${s.company}` : ""}
                              </span>
                              <div
                                className="muted"
                                style={{ fontSize: ".85rem" }}
                              >
                                {s.enquiryType || "Enquiry"} · {s.email}
                              </div>
                            </div>
                            <span className={`adm-pill st-${s.status}`}>
                              {STATUS_LABELS[s.status]}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="card">
                    <h3 style={{ marginBottom: "14px" }}>
                      Recent Form Submissions
                    </h3>
                    {formsList.length === 0 ? (
                      <p className="muted" style={{ margin: 0 }}>
                        No form submissions yet.
                      </p>
                    ) : (
                      <div className="adm-list">
                        {formsList.slice(0, 5).map((s) => (
                          <div key={s.id} className="adm-list-row">
                            <div>
                              <b>{s.name}</b>
                              <div
                                className="muted"
                                style={{ fontSize: ".85rem" }}
                              >
                                {s.kind.toUpperCase()} ·{" "}
                                {s.topic || s.product || s.email}
                              </div>
                            </div>
                            <span className={`adm-pill st-${s.status}`}>
                              {STATUS_LABELS[s.status]}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {tab === "forms" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Submissions</span>
                    <h2>Forms &amp; Newsletter</h2>
                  </div>
                </div>

                <div className="bfilter">
                  <div className="chips">
                    {(
                      [
                        ["all", "All Forms"],
                        ["contact", "Contact"],
                        ["enquiry", "Business Enquiry"],
                        ["newsletter", `Newsletter (${data.subscribers.length})`],
                      ] as const
                    ).map(([k, lbl]) => (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={formKindFilter === k}
                        onClick={() => setFormKindFilter(k)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                  {formKindFilter !== "newsletter" ? (
                    <input
                      type="search"
                      placeholder="Search forms..."
                      value={formSearch}
                      onChange={(e) => setFormSearch(e.target.value)}
                      style={{ width: "240px", padding: "9px 14px" }}
                    />
                  ) : null}
                </div>

                {formKindFilter === "newsletter" ? (
                  <div className="card">
                    <h3 style={{ marginBottom: "14px" }}>
                      Newsletter Subscribers
                    </h3>
                    {data.subscribers.length === 0 ? (
                      <p className="muted" style={{ margin: 0 }}>
                        No newsletter subscribers yet.
                      </p>
                    ) : (
                      <div className="adm-list">
                        {data.subscribers.map((sub) => (
                          <div key={sub.id} className="adm-list-row">
                            <div>
                              <b>{sub.email}</b>
                              <div
                                className="muted"
                                style={{ fontSize: ".84rem" }}
                              >
                                Joined{" "}
                                {new Date(sub.createdAt).toLocaleDateString(
                                  "en-IN"
                                )}
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-o btn-sm"
                              onClick={() =>
                                patchStore(
                                  { action: "delete_subscriber", id: sub.id },
                                  "Subscriber removed."
                                )
                              }
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="adm-split">
                    <div
                      className="card"
                      style={{ padding: 0, overflow: "auto" }}
                    >
                      {filteredForms.length === 0 ? (
                        <div style={{ padding: "36px", textAlign: "center" }}>
                          <p className="muted" style={{ margin: 0 }}>
                            No form submissions found.
                          </p>
                        </div>
                      ) : (
                        <table className="adm-table">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Form</th>
                              <th>Name</th>
                              <th>Topic / Product</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredForms.map((s) => (
                              <tr
                                key={s.id}
                                className={
                                  selectedForm?.id === s.id
                                    ? "selected"
                                    : undefined
                                }
                                onClick={() => {
                                  setSelectedForm(s);
                                  setFormNoteDraft(s.notes || "");
                                }}
                              >
                                <td>
                                  {new Date(s.createdAt).toLocaleDateString(
                                    "en-IN",
                                    { day: "numeric", month: "short" }
                                  )}
                                </td>
                                <td>
                                  <span className="adm-kind">{s.kind}</span>
                                </td>
                                <td>
                                  <b>{s.name}</b>
                                  <div
                                    className="muted"
                                    style={{ fontSize: ".82rem" }}
                                  >
                                    {s.email}
                                  </div>
                                </td>
                                <td style={{ fontSize: ".88rem" }}>
                                  {s.topic || s.product || "—"}
                                </td>
                                <td>
                                  <span className={`adm-pill st-${s.status}`}>
                                    {STATUS_LABELS[s.status]}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>

                    <div className="card">
                      {selectedForm ? (
                        <div className="fs">
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <h3 style={{ margin: 0 }}>{selectedForm.name}</h3>
                            <span
                              className={`adm-pill st-${selectedForm.status}`}
                            >
                              {STATUS_LABELS[selectedForm.status]}
                            </span>
                          </div>
                          <div className="adm-meta-grid">
                            <div>
                              <small>Email</small>
                              <b>{selectedForm.email}</b>
                            </div>
                            {selectedForm.phone ? (
                              <div>
                                <small>Phone</small>
                                <b>{selectedForm.phone}</b>
                              </div>
                            ) : null}
                            {selectedForm.city ? (
                              <div>
                                <small>City</small>
                                <b>{selectedForm.city}</b>
                              </div>
                            ) : null}
                            {selectedForm.product ? (
                              <div>
                                <small>Product</small>
                                <b>{selectedForm.product}</b>
                              </div>
                            ) : null}
                          </div>
                          {selectedForm.message ? (
                            <div>
                              <small className="muted">Message</small>
                              <p style={{ margin: "4px 0 0" }}>
                                {selectedForm.message}
                              </p>
                            </div>
                          ) : null}
                          <div>
                            <label htmlFor="fStatus">Status</label>
                            <select
                              id="fStatus"
                              value={selectedForm.status}
                              onChange={(e) => {
                                const status = e.target
                                  .value as SubmissionStatus;
                                setSelectedForm({ ...selectedForm, status });
                                patchStore(
                                  {
                                    action: "update_submission",
                                    id: selectedForm.id,
                                    status,
                                  },
                                  "Status updated."
                                );
                              }}
                            >
                              <option value="new">New</option>
                              <option value="in_review">In Review</option>
                              <option value="replied">Replied</option>
                              <option value="archived">Archived</option>
                            </select>
                          </div>
                          <div>
                            <label htmlFor="fNotes">Internal notes</label>
                            <textarea
                              id="fNotes"
                              rows={3}
                              value={formNoteDraft}
                              onChange={(e) => setFormNoteDraft(e.target.value)}
                            />
                          </div>
                          <div style={{ display: "flex", gap: "10px" }}>
                            <button
                              type="button"
                              className="btn btn-p btn-sm"
                              disabled={saving}
                              onClick={() =>
                                patchStore(
                                  {
                                    action: "update_submission",
                                    id: selectedForm.id,
                                    notes: formNoteDraft,
                                  },
                                  "Notes saved."
                                )
                              }
                            >
                              Save notes
                            </button>
                            <button
                              type="button"
                              className="btn btn-o btn-sm"
                              disabled={saving}
                              onClick={() => {
                                patchStore(
                                  {
                                    action: "delete_submission",
                                    id: selectedForm.id,
                                  },
                                  "Submission deleted."
                                );
                                setSelectedForm(null);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="muted" style={{ margin: 0 }}>
                          Select a form submission to view details, update
                          status, or add notes.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </section>
            )}

            {tab === "leads" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">B2B Pipeline</span>
                    <h2>Business &amp; Wholesale Leads</h2>
                  </div>
                </div>

                <div className="bfilter">
                  <div className="chips">
                    {[
                      ["all", "All Leads"],
                      ["new", "New"],
                      ["in_review", "In Review"],
                      ["replied", "Replied"],
                      ["archived", "Archived"],
                    ].map(([k, lbl]) => (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={leadStatusFilter === k}
                        onClick={() => setLeadStatusFilter(k)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                  <input
                    type="search"
                    placeholder="Search lead, company, city..."
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    style={{ width: "260px", padding: "9px 14px" }}
                  />
                </div>

                <div className="adm-split">
                  <div className="card" style={{ padding: 0, overflow: "auto" }}>
                    {filteredLeads.length === 0 ? (
                      <div style={{ padding: "36px", textAlign: "center" }}>
                        <p className="muted" style={{ margin: 0 }}>
                          No business leads match your filters.
                        </p>
                      </div>
                    ) : (
                      <table className="adm-table">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Lead</th>
                            <th>Type</th>
                            <th>Location</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredLeads.map((s) => (
                            <tr
                              key={s.id}
                              className={
                                selectedLead?.id === s.id
                                  ? "selected"
                                  : undefined
                              }
                              onClick={() => {
                                setSelectedLead(s);
                                setLeadNoteDraft(s.notes || "");
                              }}
                            >
                              <td>
                                {new Date(s.createdAt).toLocaleDateString(
                                  "en-IN",
                                  { day: "numeric", month: "short" }
                                )}
                              </td>
                              <td>
                                <b>{s.name}</b>
                                <div
                                  className="muted"
                                  style={{ fontSize: ".82rem" }}
                                >
                                  {s.company || s.email}
                                </div>
                              </td>
                              <td style={{ fontSize: ".88rem" }}>
                                {s.enquiryType || "—"}
                              </td>
                              <td style={{ fontSize: ".88rem" }}>
                                {s.city || "—"}
                              </td>
                              <td>
                                <span className={`adm-pill st-${s.status}`}>
                                  {STATUS_LABELS[s.status]}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>

                  <div className="card">
                    {selectedLead ? (
                      <div className="fs">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <h3 style={{ margin: 0 }}>{selectedLead.name}</h3>
                          <span
                            className={`adm-pill st-${selectedLead.status}`}
                          >
                            {STATUS_LABELS[selectedLead.status]}
                          </span>
                        </div>
                        <p
                          className="muted"
                          style={{ fontSize: ".86rem", margin: 0 }}
                        >
                          {new Date(selectedLead.createdAt).toLocaleString(
                            "en-IN"
                          )}
                        </p>
                        <hr
                          style={{
                            border: 0,
                            borderTop: "1px solid var(--line)",
                          }}
                        />
                        <div className="adm-meta-grid">
                          <div>
                            <small>Company</small>
                            <b>{selectedLead.company || "—"}</b>
                          </div>
                          <div>
                            <small>Business Type</small>
                            <b>{selectedLead.businessType || "—"}</b>
                          </div>
                          <div>
                            <small>Email</small>
                            <b>{selectedLead.email}</b>
                          </div>
                          <div>
                            <small>Phone / WhatsApp</small>
                            <b>{selectedLead.phone || "—"}</b>
                          </div>
                          <div>
                            <small>City, State</small>
                            <b>{selectedLead.city || "—"}</b>
                          </div>
                          <div>
                            <small>Categories</small>
                            <b>
                              {selectedLead.categories?.join(", ") || "—"}
                            </b>
                          </div>
                        </div>
                        {selectedLead.message ? (
                          <div>
                            <small className="muted">Details</small>
                            <p style={{ margin: "4px 0 0" }}>
                              {selectedLead.message}
                            </p>
                          </div>
                        ) : null}
                        <div>
                          <label htmlFor="lStatus">Lead Status</label>
                          <select
                            id="lStatus"
                            value={selectedLead.status}
                            onChange={(e) => {
                              const status = e.target
                                .value as SubmissionStatus;
                              setSelectedLead({ ...selectedLead, status });
                              patchStore(
                                {
                                  action: "update_submission",
                                  id: selectedLead.id,
                                  status,
                                },
                                "Lead status updated."
                              );
                            }}
                          >
                            <option value="new">New</option>
                            <option value="in_review">In Review</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="lNotes">Internal notes</label>
                          <textarea
                            id="lNotes"
                            rows={3}
                            value={leadNoteDraft}
                            onChange={(e) => setLeadNoteDraft(e.target.value)}
                            placeholder="Add follow-up notes..."
                          />
                        </div>
                        <div style={{ display: "flex", gap: "10px" }}>
                          <button
                            type="button"
                            className="btn btn-p btn-sm"
                            disabled={saving}
                            onClick={() =>
                              patchStore(
                                {
                                  action: "update_submission",
                                  id: selectedLead.id,
                                  notes: leadNoteDraft,
                                },
                                "Notes saved."
                              )
                            }
                          >
                            Save notes
                          </button>
                          <button
                            type="button"
                            className="btn btn-o btn-sm"
                            disabled={saving}
                            onClick={() => {
                              patchStore(
                                {
                                  action: "delete_submission",
                                  id: selectedLead.id,
                                },
                                "Lead deleted."
                              );
                              setSelectedLead(null);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="muted" style={{ margin: 0 }}>
                        Select a lead from the table to inspect details, update
                        pipeline status, or record follow-up notes.
                      </p>
                    )}
                  </div>
                </div>
              </section>
            )}

            {tab === "products-all" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>All Products</h2>
                  </div>
                  <div className="adm-actions-row">
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("categories-all")}
                    >
                      <Tags size={15} /> Categories
                    </button>
                    <button
                      type="button"
                      className="btn btn-p btn-sm"
                      onClick={() => setTab("products-add")}
                    >
                      <Plus size={15} /> Add Product
                    </button>
                  </div>
                </div>

                <div className="adm-mini-stats">
                  <div className="adm-mini-stat">
                    <div>
                      <small>Total Products</small>
                      <b>{data.products.length}</b>
                    </div>
                    <span className="adm-mini-ic">
                      <Package size={18} />
                    </span>
                  </div>
                  <div className="adm-mini-stat">
                    <div>
                      <small>Active</small>
                      <b>{activeProductsCount}</b>
                    </div>
                    <span
                      className="adm-mini-ic"
                      style={{ color: "#166534", background: "#DCFCE7" }}
                    >
                      <CheckCircle2 size={18} />
                    </span>
                  </div>
                  <div className="adm-mini-stat">
                    <div>
                      <small>Disabled</small>
                      <b>{data.products.length - activeProductsCount}</b>
                    </div>
                    <span
                      className="adm-mini-ic"
                      style={{ color: "#555", background: "#F2F2F2" }}
                    >
                      <XCircle size={18} />
                    </span>
                  </div>
                  <div className="adm-mini-stat">
                    <div>
                      <small>Categories</small>
                      <b>{(data.categories || []).length}</b>
                    </div>
                    <span className="adm-mini-ic">
                      <Tags size={18} />
                    </span>
                  </div>
                </div>

                <div className="adm-toolbar">
                  <div className="adm-toolbar-l">
                    <div className="adm-search-wrap">
                      <Search size={15} className="adm-search-ic" />
                      <input
                        type="search"
                        className="adm-search-input"
                        placeholder="Search name, SKU, brand..."
                        value={manageSearch}
                        onChange={(e) => setManageSearch(e.target.value)}
                      />
                    </div>
                    <select
                      className="adm-select-sm"
                      aria-label="Filter by category"
                      value={manageCatFilter}
                      onChange={(e) => setManageCatFilter(e.target.value)}
                    >
                      <option value="all">All Categories</option>
                      {(data.categories || []).map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <div className="adm-seg" role="group" aria-label="Status">
                      {(["all", "active", "disabled"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={manageStatusFilter === st ? "active" : ""}
                          onClick={() => setManageStatusFilter(st)}
                        >
                          {st === "all"
                            ? "All"
                            : st === "active"
                              ? "Active"
                              : "Disabled"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="adm-toolbar-r">
                    <span className="muted" style={{ fontSize: ".84rem" }}>
                      Showing {filteredProducts.length} of{" "}
                      {data.products.length}
                    </span>
                  </div>
                </div>

                <div className="card" style={{ padding: 0, overflow: "auto" }}>
                  {filteredProducts.length === 0 ? (
                    <div style={{ padding: "48px 24px", textAlign: "center" }}>
                      <Package
                        size={32}
                        style={{ color: "var(--muted)", marginBottom: "10px" }}
                      />
                      <p
                        style={{
                          fontWeight: 600,
                          margin: "0 0 6px",
                        }}
                      >
                        {data.products.length === 0
                          ? "No products in your catalog yet"
                          : "No products match your filters"}
                      </p>
                      <p
                        className="muted"
                        style={{ margin: "0 0 16px", fontSize: ".9rem" }}
                      >
                        {data.products.length === 0
                          ? "Add your first product to start managing your catalog."
                          : "Try clearing your search or changing the category filter."}
                      </p>
                      {data.products.length === 0 ? (
                        <button
                          type="button"
                          className="btn btn-p btn-sm"
                          onClick={() => setTab("products-add")}
                        >
                          <Plus size={15} /> Add first product
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-o btn-sm"
                          onClick={() => {
                            setManageSearch("");
                            setManageCatFilter("all");
                            setManageStatusFilter("all");
                          }}
                        >
                          Reset filters
                        </button>
                      )}
                    </div>
                  ) : (
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Category</th>
                          <th>SKU / MOQ</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((p) => (
                          <tr
                            key={p.id}
                            onClick={() => {
                              setEditProd({ ...p });
                              setTab("products-edit");
                            }}
                          >
                            <td>
                              <div className="adm-prod-cell">
                                {p.image ? (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={resolveImageSrc(p.image)}
                                    alt={p.name}
                                    className="adm-thumb"
                                  />
                                ) : (
                                  <div className="adm-thumb-empty">
                                    <ImageIcon size={18} />
                                  </div>
                                )}
                                <div>
                                  <b>{p.name}</b>
                                  <div
                                    className="muted"
                                    style={{ fontSize: ".82rem" }}
                                  >
                                    {[p.krName, p.brand]
                                      .filter(Boolean)
                                      .join(" · ") || "—"}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td style={{ fontSize: ".88rem" }}>
                              <b>{getCategoryName(p.category)}</b>
                              <div
                                className="muted"
                                style={{ fontSize: ".82rem" }}
                              >
                                {p.subcategory}
                              </div>
                            </td>
                            <td style={{ fontSize: ".88rem" }}>
                              <div>{p.sku || "—"}</div>
                              <div
                                className="muted"
                                style={{ fontSize: ".82rem" }}
                              >
                                {p.moq || "No MOQ"}
                              </div>
                            </td>
                            <td>
                              <span
                                className={`adm-pill ${p.enabled ? "st-replied" : "st-archived"}`}
                              >
                                {p.enabled ? "Active" : "Disabled"}
                              </span>
                            </td>
                            <td onClick={(e) => e.stopPropagation()}>
                              <div className="adm-actions-row">
                                <button
                                  type="button"
                                  className="adm-icon-btn"
                                  onClick={() => {
                                    setEditProd({ ...p });
                                    setTab("products-edit");
                                  }}
                                >
                                  <Pencil size={13} /> Edit
                                </button>
                                <button
                                  type="button"
                                  className="adm-icon-btn"
                                  disabled={saving}
                                  onClick={() =>
                                    patchStore(
                                      { action: "toggle_product", id: p.id },
                                      p.enabled
                                        ? "Product disabled."
                                        : "Product enabled."
                                    )
                                  }
                                >
                                  {p.enabled ? (
                                    <>
                                      <EyeOff size={13} /> Disable
                                    </>
                                  ) : (
                                    <>
                                      <Eye size={13} /> Enable
                                    </>
                                  )}
                                </button>
                                {confirmDeleteProdId === p.id ? (
                                  <>
                                    <button
                                      type="button"
                                      className="adm-icon-btn danger"
                                      disabled={saving}
                                      onClick={() => {
                                        patchStore(
                                          { action: "delete_product", id: p.id },
                                          "Product deleted."
                                        );
                                        setConfirmDeleteProdId(null);
                                        if (editProd?.id === p.id) {
                                          setEditProd(null);
                                        }
                                      }}
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      type="button"
                                      className="adm-icon-btn"
                                      onClick={() =>
                                        setConfirmDeleteProdId(null)
                                      }
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    className="adm-icon-btn danger"
                                    aria-label={`Delete ${p.name}`}
                                    onClick={() => setConfirmDeleteProdId(p.id)}
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </section>
            )}

            {tab === "products-add" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>Add Product</h2>
                  </div>
                  <button
                    type="button"
                    className="btn btn-o btn-sm"
                    onClick={() => setTab("products-all")}
                  >
                    ← All Products
                  </button>
                </div>

                {renderProductForm({
                  prefix: "np",
                  values: {
                    name: newProdName,
                    krName: newProdKr,
                    category: newProdCat,
                    subcategory: newProdSub,
                    brand: newProdBrand,
                    sku: newProdSku,
                    moq: newProdMoq,
                    image: newProdImage,
                    description: newProdDesc,
                    enabled: newProdEnabled,
                  },
                  onChange: (patch) => {
                    if (patch.name !== undefined) setNewProdName(patch.name);
                    if (patch.krName !== undefined) setNewProdKr(patch.krName);
                    if (patch.category !== undefined)
                      setNewProdCat(patch.category);
                    if (patch.subcategory !== undefined)
                      setNewProdSub(patch.subcategory);
                    if (patch.brand !== undefined) setNewProdBrand(patch.brand);
                    if (patch.sku !== undefined) setNewProdSku(patch.sku);
                    if (patch.moq !== undefined) setNewProdMoq(patch.moq);
                    if (patch.image !== undefined) setNewProdImage(patch.image);
                    if (patch.description !== undefined)
                      setNewProdDesc(patch.description);
                    if (patch.enabled !== undefined)
                      setNewProdEnabled(patch.enabled);
                  },
                  onSubmit: handleAddProduct,
                  submitLabel: "Add Product",
                })}
              </section>
            )}

            {tab === "products-edit" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>Edit Product</h2>
                  </div>
                  <div className="adm-actions-row">
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("products-all")}
                    >
                      ← All Products
                    </button>
                    <button
                      type="button"
                      className="btn btn-p btn-sm"
                      onClick={() => setTab("products-add")}
                    >
                      <Plus size={15} /> Add Product
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "320px 1fr",
                    gap: "20px",
                    alignItems: "start",
                  }}
                >
                  <div className="card" style={{ padding: "16px" }}>
                    <div className="adm-section-head" style={{ marginBottom: "12px" }}>
                      <div>
                        <h3>Select Product</h3>
                        <small>{data.products.length} total</small>
                      </div>
                    </div>

                    <div
                      className="adm-search-wrap"
                      style={{ maxWidth: "none", marginBottom: "12px" }}
                    >
                      <Search size={15} className="adm-search-ic" />
                      <input
                        type="search"
                        className="adm-search-input"
                        placeholder="Filter products..."
                        value={editProdSearch}
                        onChange={(e) => setEditProdSearch(e.target.value)}
                      />
                    </div>

                    {filteredEditProducts.length === 0 ? (
                      <p className="muted" style={{ margin: 0, fontSize: ".9rem" }}>
                        {data.products.length === 0
                          ? "No products yet. Add one first."
                          : "No products match your search."}
                      </p>
                    ) : (
                      <div
                        className="adm-list"
                        style={{ maxHeight: "540px", overflowY: "auto" }}
                      >
                        {filteredEditProducts.map((p) => (
                          <div
                            key={p.id}
                            className={`adm-list-row${editProd?.id === p.id ? " selected" : ""}`}
                            style={{
                              cursor: "pointer",
                              padding: "10px 12px",
                              borderColor:
                                editProd?.id === p.id
                                  ? "var(--persimmon)"
                                  : undefined,
                              background:
                                editProd?.id === p.id ? "#FFF8F9" : undefined,
                            }}
                            onClick={() => setEditProd({ ...p })}
                          >
                            <div className="adm-prod-cell" style={{ minWidth: 0 }}>
                              {p.image ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={resolveImageSrc(p.image)}
                                  alt={p.name}
                                  className="adm-thumb"
                                  style={{ width: "38px", height: "38px" }}
                                />
                              ) : (
                                <div
                                  className="adm-thumb-empty"
                                  style={{ width: "38px", height: "38px" }}
                                >
                                  <ImageIcon size={15} />
                                </div>
                              )}
                              <div style={{ minWidth: 0 }}>
                                <b
                                  style={{
                                    display: "block",
                                    fontSize: ".88rem",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {p.name}
                                </b>
                                <div
                                  className="muted"
                                  style={{ fontSize: ".78rem" }}
                                >
                                  {getCategoryName(p.category)}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`adm-pill ${p.enabled ? "st-replied" : "st-archived"}`}
                              style={{ fontSize: ".68rem", flexShrink: 0 }}
                            >
                              {p.enabled ? "Active" : "Off"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    {editProd ? (
                      renderProductForm({
                        prefix: "ep",
                        values: {
                          name: editProd.name,
                          krName: editProd.krName || "",
                          category: editProd.category,
                          subcategory: editProd.subcategory,
                          brand: editProd.brand || "",
                          sku: editProd.sku || "",
                          moq: editProd.moq || "",
                          image: editProd.image || "",
                          description: editProd.description,
                          enabled: editProd.enabled,
                        },
                        onChange: (patch) =>
                          setEditProd((prev) =>
                            prev ? { ...prev, ...patch } : prev
                          ),
                        onSubmit: handleSaveEditProduct,
                        submitLabel: "Save Changes",
                      })
                    ) : (
                      <div className="card" style={{ padding: "36px", textAlign: "center" }}>
                        <p className="muted" style={{ margin: 0 }}>
                          Select a product from the left list to edit it.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {tab === "products-assign" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>Assign Category</h2>
                  </div>
                  <div className="adm-actions-row">
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("products-all")}
                    >
                      ← All Products
                    </button>
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("categories-all")}
                    >
                      <Tags size={15} /> All Categories
                    </button>
                  </div>
                </div>

                <div className="adm-toolbar">
                  <div className="adm-toolbar-l">
                    <div className="adm-search-wrap">
                      <Search size={15} className="adm-search-ic" />
                      <input
                        type="search"
                        className="adm-search-input"
                        placeholder="Search products..."
                        value={manageSearch}
                        onChange={(e) => setManageSearch(e.target.value)}
                      />
                    </div>
                    <select
                      className="adm-select-sm"
                      aria-label="Filter by current category"
                      value={manageCatFilter}
                      onChange={(e) => setManageCatFilter(e.target.value)}
                    >
                      <option value="all">All Current Categories</option>
                      {(data.categories || []).map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="adm-toolbar-r">
                    <select
                      className="adm-select-sm"
                      aria-label="Target category"
                      value={assignTargetCat}
                      onChange={(e) => {
                        const c = e.target.value;
                        setAssignTargetCat(c);
                        const subs = getSubOptions(c);
                        setAssignTargetSub(subs[0]?.slug || "general");
                      }}
                    >
                      {(data.categories || []).map((c) => (
                        <option key={c.slug} value={c.slug}>
                          Target: {c.name}
                        </option>
                      ))}
                    </select>
                    {getSubOptions(assignTargetCat).length > 0 ? (
                      <select
                        className="adm-select-sm"
                        aria-label="Target subcategory"
                        value={assignTargetSub}
                        onChange={(e) => setAssignTargetSub(e.target.value)}
                      >
                        {getSubOptions(assignTargetCat).map((s) => (
                          <option key={s.slug} value={s.slug}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        className="adm-select-sm"
                        style={{ width: "140px" }}
                        placeholder="Subcategory"
                        value={assignTargetSub}
                        onChange={(e) => setAssignTargetSub(e.target.value)}
                      />
                    )}
                    <button
                      type="button"
                      className="btn btn-p btn-sm"
                      disabled={saving || assignSelectedProdIds.length === 0}
                      onClick={async () => {
                        await assignProductsToCategory(
                          assignSelectedProdIds,
                          assignTargetCat,
                          assignTargetSub
                        );
                        setAssignSelectedProdIds([]);
                      }}
                    >
                      Assign ({assignSelectedProdIds.length})
                    </button>
                  </div>
                </div>

                <div className="card" style={{ padding: 0, overflow: "auto" }}>
                  {filteredProducts.length === 0 ? (
                    <div style={{ padding: "36px", textAlign: "center" }}>
                      <p className="muted" style={{ margin: 0 }}>
                        No products match your filters.
                      </p>
                    </div>
                  ) : (
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th style={{ width: "42px" }}>
                            <input
                              type="checkbox"
                              aria-label="Select all visible products"
                              checked={
                                filteredProducts.length > 0 &&
                                filteredProducts.every((p) =>
                                  assignSelectedProdIds.includes(p.id)
                                )
                              }
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setAssignSelectedProdIds(
                                    filteredProducts.map((p) => p.id)
                                  );
                                } else {
                                  setAssignSelectedProdIds([]);
                                }
                              }}
                            />
                          </th>
                          <th>Product</th>
                          <th>Current Category</th>
                          <th>Quick Reassign</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((p) => {
                          const checked = assignSelectedProdIds.includes(p.id);
                          return (
                            <tr
                              key={p.id}
                              className={checked ? "selected" : undefined}
                              onClick={() =>
                                setAssignSelectedProdIds((prev) =>
                                  prev.includes(p.id)
                                    ? prev.filter((id) => id !== p.id)
                                    : [...prev, p.id]
                                )
                              }
                            >
                              <td onClick={(e) => e.stopPropagation()}>
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  aria-label={`Select ${p.name}`}
                                  onChange={() =>
                                    setAssignSelectedProdIds((prev) =>
                                      prev.includes(p.id)
                                        ? prev.filter((id) => id !== p.id)
                                        : [...prev, p.id]
                                    )
                                  }
                                />
                              </td>
                              <td>
                                <div className="adm-prod-cell">
                                  {p.image ? (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img
                                      src={resolveImageSrc(p.image)}
                                      alt={p.name}
                                      className="adm-thumb"
                                    />
                                  ) : (
                                    <div className="adm-thumb-empty">
                                      <ImageIcon size={18} />
                                    </div>
                                  )}
                                  <div>
                                    <b>{p.name}</b>
                                    <div
                                      className="muted"
                                      style={{ fontSize: ".82rem" }}
                                    >
                                      {p.sku || "No SKU"}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td style={{ fontSize: ".88rem" }}>
                                <b>{getCategoryName(p.category)}</b>
                                <div
                                  className="muted"
                                  style={{ fontSize: ".8rem" }}
                                >
                                  {p.subcategory}
                                </div>
                              </td>
                              <td onClick={(e) => e.stopPropagation()}>
                                <select
                                  className="adm-select-sm"
                                  aria-label={`Assign category for ${p.name}`}
                                  disabled={saving}
                                  value={p.category}
                                  onChange={(e) =>
                                    assignProductsToCategory(
                                      [p.id],
                                      e.target.value
                                    )
                                  }
                                >
                                  {(data.categories || []).map((c) => (
                                    <option key={c.slug} value={c.slug}>
                                      {c.name}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
              </section>
            )}

            {tab === "products-manage" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>Disable or Delete Products</h2>
                  </div>
                  <button
                    type="button"
                    className="btn btn-o btn-sm"
                    onClick={() => setTab("products-all")}
                  >
                    ← All Products
                  </button>
                </div>

                <div className="adm-toolbar">
                  <div className="adm-toolbar-l">
                    <div className="adm-search-wrap">
                      <Search size={15} className="adm-search-ic" />
                      <input
                        type="search"
                        className="adm-search-input"
                        placeholder="Search product, SKU, brand..."
                        value={manageSearch}
                        onChange={(e) => setManageSearch(e.target.value)}
                      />
                    </div>
                    <select
                      className="adm-select-sm"
                      aria-label="Filter by category"
                      value={manageCatFilter}
                      onChange={(e) => setManageCatFilter(e.target.value)}
                    >
                      <option value="all">All Categories</option>
                      {(data.categories || []).map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <div className="adm-seg" role="group" aria-label="Status">
                      {(["all", "active", "disabled"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={manageStatusFilter === st ? "active" : ""}
                          onClick={() => setManageStatusFilter(st)}
                        >
                          {st === "all"
                            ? "All"
                            : st === "active"
                              ? "Active"
                              : "Disabled"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="adm-toolbar-r">
                    <span className="muted" style={{ fontSize: ".84rem" }}>
                      {filteredProducts.length} products
                    </span>
                  </div>
                </div>

                <div className="card" style={{ padding: 0, overflow: "auto" }}>
                  {filteredProducts.length === 0 ? (
                    <div style={{ padding: "36px", textAlign: "center" }}>
                      <p className="muted" style={{ margin: 0 }}>
                        No products match your filters.
                      </p>
                    </div>
                  ) : (
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Category</th>
                          <th>SKU / MOQ</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((p) => (
                          <tr key={p.id}>
                            <td>
                              <div className="adm-prod-cell">
                                {p.image ? (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={resolveImageSrc(p.image)}
                                    alt={p.name}
                                    className="adm-thumb"
                                  />
                                ) : (
                                  <div className="adm-thumb-empty">
                                    <ImageIcon size={18} />
                                  </div>
                                )}
                                <div>
                                  <b>{p.name}</b>
                                  {p.krName ? (
                                    <div
                                      className="kr muted"
                                      style={{ fontSize: ".82rem" }}
                                    >
                                      {p.krName}
                                    </div>
                                  ) : null}
                                </div>
                              </div>
                            </td>
                            <td style={{ fontSize: ".88rem" }}>
                              {getCategoryName(p.category)}
                              <div className="muted">{p.subcategory}</div>
                            </td>
                            <td style={{ fontSize: ".88rem" }}>
                              {p.sku || "—"}
                              <div className="muted">{p.moq || "—"}</div>
                            </td>
                            <td>
                              <span
                                className={`adm-pill ${p.enabled ? "st-replied" : "st-archived"}`}
                              >
                                {p.enabled ? "Active" : "Disabled"}
                              </span>
                            </td>
                            <td>
                              <div className="adm-actions-row">
                                <button
                                  type="button"
                                  className="adm-icon-btn"
                                  disabled={saving}
                                  onClick={() =>
                                    patchStore(
                                      { action: "toggle_product", id: p.id },
                                      p.enabled
                                        ? "Product disabled."
                                        : "Product enabled."
                                    )
                                  }
                                >
                                  {p.enabled ? (
                                    <>
                                      <EyeOff size={13} /> Disable
                                    </>
                                  ) : (
                                    <>
                                      <Eye size={13} /> Enable
                                    </>
                                  )}
                                </button>
                                {confirmDeleteProdId === p.id ? (
                                  <>
                                    <button
                                      type="button"
                                      className="adm-icon-btn danger"
                                      disabled={saving}
                                      onClick={() => {
                                        patchStore(
                                          { action: "delete_product", id: p.id },
                                          "Product deleted."
                                        );
                                        setConfirmDeleteProdId(null);
                                        if (editProd?.id === p.id) {
                                          setEditProd(null);
                                        }
                                      }}
                                    >
                                      Confirm Delete
                                    </button>
                                    <button
                                      type="button"
                                      className="adm-icon-btn"
                                      onClick={() =>
                                        setConfirmDeleteProdId(null)
                                      }
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    className="adm-icon-btn danger"
                                    disabled={saving}
                                    onClick={() => setConfirmDeleteProdId(p.id)}
                                  >
                                    <Trash2 size={13} /> Delete
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </section>
            )}

            {tab === "categories-all" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">
                      {catMode === "main" ? "Main Categories" : "Subcategories"}
                    </span>
                    <h2>
                      {catMode === "main"
                        ? "All Categories"
                        : "All Subcategories"}
                    </h2>
                  </div>
                  <div className="adm-actions-row">
                    {renderCategoryModeToggle()}
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("products-all")}
                    >
                      <Package size={15} /> All Products
                    </button>
                    <button
                      type="button"
                      className="btn btn-p btn-sm"
                      onClick={() => {
                        if (catMode === "main") resetCategoryForm();
                        else resetSubcategoryForm();
                        setTab("categories-create");
                      }}
                    >
                      <Plus size={15} />{" "}
                      {catMode === "main"
                        ? "Create Category"
                        : "Create Subcategory"}
                    </button>
                  </div>
                </div>

                {catMode === "main" ? (
                  <>
                <div className="adm-mini-stats">
                  <div className="adm-mini-stat">
                    <div>
                      <small>Total Categories</small>
                      <b>{(data.categories || []).length}</b>
                    </div>
                    <span className="adm-mini-ic">
                      <Tags size={18} />
                    </span>
                  </div>
                  <div className="adm-mini-stat">
                    <div>
                      <small>Active</small>
                      <b>
                        {(data.categories || []).filter((c) => c.enabled).length}
                      </b>
                    </div>
                    <span
                      className="adm-mini-ic"
                      style={{ color: "#166534", background: "#DCFCE7" }}
                    >
                      <CheckCircle2 size={18} />
                    </span>
                  </div>
                  <div className="adm-mini-stat">
                    <div>
                      <small>Disabled</small>
                      <b>
                        {
                          (data.categories || []).filter((c) => !c.enabled)
                            .length
                        }
                      </b>
                    </div>
                    <span
                      className="adm-mini-ic"
                      style={{ color: "#555", background: "#F2F2F2" }}
                    >
                      <XCircle size={18} />
                    </span>
                  </div>
                  <div className="adm-mini-stat">
                    <div>
                      <small>Total Products</small>
                      <b>{data.products.length}</b>
                    </div>
                    <span className="adm-mini-ic">
                      <Package size={18} />
                    </span>
                  </div>
                </div>

                <div className="adm-toolbar">
                  <div className="adm-toolbar-l">
                    <div className="adm-search-wrap">
                      <Search size={15} className="adm-search-ic" />
                      <input
                        type="search"
                        className="adm-search-input"
                        placeholder="Search categories by name or slug..."
                        value={catSearch}
                        onChange={(e) => setCatSearch(e.target.value)}
                      />
                    </div>
                    <div className="adm-seg" role="group" aria-label="Status">
                      {(["all", "active", "disabled"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={catStatusFilter === st ? "active" : ""}
                          onClick={() => setCatStatusFilter(st)}
                        >
                          {st === "all"
                            ? "All"
                            : st === "active"
                              ? "Active"
                              : "Disabled"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="adm-toolbar-r">
                    <span className="muted" style={{ fontSize: ".84rem" }}>
                      Showing {filteredCategories.length} of{" "}
                      {(data.categories || []).length}
                    </span>
                  </div>
                </div>

                <div className="card" style={{ padding: 0, overflow: "auto" }}>
                  {filteredCategories.length === 0 ? (
                    <div style={{ padding: "48px 24px", textAlign: "center" }}>
                      <Tags
                        size={32}
                        style={{ color: "var(--muted)", marginBottom: "10px" }}
                      />
                      <p style={{ fontWeight: 600, margin: "0 0 6px" }}>
                        {(data.categories || []).length === 0
                          ? "No categories created yet"
                          : "No categories match your filters"}
                      </p>
                      <p
                        className="muted"
                        style={{ margin: "0 0 16px", fontSize: ".9rem" }}
                      >
                        {(data.categories || []).length === 0
                          ? "Create your first category to organize products."
                          : "Try clearing your search or status filter."}
                      </p>
                      {(data.categories || []).length === 0 ? (
                        <button
                          type="button"
                          className="btn btn-p btn-sm"
                          onClick={() => {
                            resetCategoryForm();
                            setTab("categories-create");
                          }}
                        >
                          <Plus size={15} /> Create first category
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-o btn-sm"
                          onClick={() => {
                            setCatSearch("");
                            setCatStatusFilter("all");
                          }}
                        >
                          Reset filters
                        </button>
                      )}
                    </div>
                  ) : (
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Slug</th>
                          <th>Products</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCategories.map((c) => {
                          const prodCount = data.products.filter(
                            (p) => p.category === c.slug
                          ).length;
                          return (
                            <tr
                              key={c.id}
                              onClick={() => {
                                loadCategoryForEdit(c);
                                setTab("categories-edit");
                              }}
                            >
                              <td>
                                <b>{c.name}</b>
                                {c.kr ? (
                                  <div
                                    className="kr muted"
                                    style={{ fontSize: ".82rem" }}
                                  >
                                    {c.kr}
                                  </div>
                                ) : null}
                              </td>
                              <td>
                                <span className="adm-slug-tag">{c.slug}</span>
                              </td>
                              <td style={{ fontSize: ".88rem" }}>
                                <b>{prodCount}</b>{" "}
                                <span className="muted">
                                  {prodCount === 1 ? "product" : "products"}
                                </span>
                              </td>
                              <td>
                                <span
                                  className={`adm-pill ${c.enabled ? "st-replied" : "st-archived"}`}
                                >
                                  {c.enabled ? "Active" : "Disabled"}
                                </span>
                              </td>
                              <td onClick={(e) => e.stopPropagation()}>
                                <div className="adm-actions-row">
                                  <button
                                    type="button"
                                    className="adm-icon-btn"
                                    onClick={() => {
                                      loadCategoryForEdit(c);
                                      setTab("categories-edit");
                                    }}
                                  >
                                    <Pencil size={13} /> Edit
                                  </button>
                                  <button
                                    type="button"
                                    className="adm-icon-btn"
                                    disabled={saving}
                                    onClick={() =>
                                      patchStore(
                                        { action: "toggle_category", id: c.id },
                                        c.enabled
                                          ? "Category disabled."
                                          : "Category enabled."
                                      )
                                    }
                                  >
                                    {c.enabled ? (
                                      <>
                                        <EyeOff size={13} /> Disable
                                      </>
                                    ) : (
                                      <>
                                        <Eye size={13} /> Enable
                                      </>
                                    )}
                                  </button>
                                  {confirmDeleteCatId === c.id ? (
                                    <>
                                      <button
                                        type="button"
                                        className="adm-icon-btn danger"
                                        disabled={saving}
                                        onClick={() => {
                                          patchStore(
                                            {
                                              action: "delete_category",
                                              id: c.id,
                                            },
                                            "Category deleted."
                                          );
                                          setConfirmDeleteCatId(null);
                                          if (catEditingId === c.id) {
                                            resetCategoryForm();
                                          }
                                        }}
                                      >
                                        Confirm
                                      </button>
                                      <button
                                        type="button"
                                        className="adm-icon-btn"
                                        onClick={() =>
                                          setConfirmDeleteCatId(null)
                                        }
                                      >
                                        Cancel
                                      </button>
                                    </>
                                  ) : (
                                    <button
                                      type="button"
                                      className="adm-icon-btn danger"
                                      aria-label={`Delete ${c.name}`}
                                      onClick={() =>
                                        setConfirmDeleteCatId(c.id)
                                      }
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
                  </>
                ) : (
                  <>
                    <div className="adm-mini-stats">
                      <div className="adm-mini-stat">
                        <div>
                          <small>Total Subcategories</small>
                          <b>{allSubcategories.length}</b>
                        </div>
                        <span className="adm-mini-ic">
                          <Tags size={18} />
                        </span>
                      </div>
                      <div className="adm-mini-stat">
                        <div>
                          <small>Active</small>
                          <b>
                            {allSubcategories.filter((s) => s.enabled).length}
                          </b>
                        </div>
                        <span
                          className="adm-mini-ic"
                          style={{ color: "#166534", background: "#DCFCE7" }}
                        >
                          <CheckCircle2 size={18} />
                        </span>
                      </div>
                      <div className="adm-mini-stat">
                        <div>
                          <small>Disabled</small>
                          <b>
                            {allSubcategories.filter((s) => !s.enabled).length}
                          </b>
                        </div>
                        <span
                          className="adm-mini-ic"
                          style={{ color: "#555", background: "#F2F2F2" }}
                        >
                          <XCircle size={18} />
                        </span>
                      </div>
                      <div className="adm-mini-stat">
                        <div>
                          <small>Main Categories</small>
                          <b>{(data.categories || []).length}</b>
                        </div>
                        <span className="adm-mini-ic">
                          <Package size={18} />
                        </span>
                      </div>
                    </div>

                    <div className="adm-toolbar">
                      <div className="adm-toolbar-l">
                        <div className="adm-search-wrap">
                          <Search size={15} className="adm-search-ic" />
                          <input
                            type="search"
                            className="adm-search-input"
                            placeholder="Search subcategories by name or slug..."
                            value={subSearch}
                            onChange={(e) => setSubSearch(e.target.value)}
                          />
                        </div>
                        <select
                          aria-label="Filter by parent category"
                          value={subParentFilter}
                          onChange={(e) => setSubParentFilter(e.target.value)}
                          style={{
                            width: "auto",
                            padding: "7px 10px",
                            fontSize: ".84rem",
                          }}
                        >
                          <option value="all">All main categories</option>
                          {(data.categories || []).map((c) => (
                            <option key={c.id} value={c.slug}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <div
                          className="adm-seg"
                          role="group"
                          aria-label="Status"
                        >
                          {(["all", "active", "disabled"] as const).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                className={
                                  subStatusFilter === st ? "active" : ""
                                }
                                onClick={() => setSubStatusFilter(st)}
                              >
                                {st === "all"
                                  ? "All"
                                  : st === "active"
                                    ? "Active"
                                    : "Disabled"}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                      <div className="adm-toolbar-r">
                        <span className="muted" style={{ fontSize: ".84rem" }}>
                          Showing {filteredSubcategories.length} of{" "}
                          {allSubcategories.length}
                        </span>
                      </div>
                    </div>

                    <div
                      className="card"
                      style={{ padding: 0, overflow: "auto" }}
                    >
                      {filteredSubcategories.length === 0 ? (
                        <div style={{ padding: "48px 24px", textAlign: "center" }}>
                          <Tags
                            size={32}
                            style={{
                              color: "var(--muted)",
                              marginBottom: "10px",
                            }}
                          />
                          <p style={{ fontWeight: 600, margin: "0 0 6px" }}>
                            {allSubcategories.length === 0
                              ? "No subcategories created yet"
                              : "No subcategories match your filters"}
                          </p>
                          <button
                            type="button"
                            className="btn btn-p btn-sm"
                            style={{ marginTop: "8px" }}
                            onClick={() => {
                              if (allSubcategories.length === 0) {
                                resetSubcategoryForm();
                                setTab("categories-create");
                              } else {
                                setSubSearch("");
                                setSubParentFilter("all");
                                setSubStatusFilter("all");
                              }
                            }}
                          >
                            {allSubcategories.length === 0 ? (
                              <>
                                <Plus size={15} /> Create first subcategory
                              </>
                            ) : (
                              "Reset filters"
                            )}
                          </button>
                        </div>
                      ) : (
                        <table className="adm-table">
                          <thead>
                            <tr>
                              <th>Subcategory</th>
                              <th>Parent Category</th>
                              <th>Slug</th>
                              <th>Products</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredSubcategories.map((s) => {
                              const prodCount = data.products.filter(
                                (p) =>
                                  p.category === s.category &&
                                  p.subcategory === s.slug
                              ).length;
                              return (
                                <tr
                                  key={s.id}
                                  onClick={() => {
                                    loadSubcategoryForEdit(s);
                                    setTab("categories-edit");
                                  }}
                                >
                                  <td>
                                    <b>{s.name}</b>
                                    {s.kr ? (
                                      <div
                                        className="kr muted"
                                        style={{ fontSize: ".82rem" }}
                                      >
                                        {s.kr}
                                      </div>
                                    ) : null}
                                  </td>
                                  <td style={{ fontSize: ".88rem" }}>
                                    {getCategoryName(s.category)}
                                  </td>
                                  <td>
                                    <span className="adm-slug-tag">
                                      {s.slug}
                                    </span>
                                  </td>
                                  <td style={{ fontSize: ".88rem" }}>
                                    <b>{prodCount}</b>{" "}
                                    <span className="muted">
                                      {prodCount === 1 ? "product" : "products"}
                                    </span>
                                  </td>
                                  <td>
                                    <span
                                      className={`adm-pill ${s.enabled ? "st-replied" : "st-archived"}`}
                                    >
                                      {s.enabled ? "Active" : "Disabled"}
                                    </span>
                                  </td>
                                  <td onClick={(e) => e.stopPropagation()}>
                                    <div className="adm-actions-row">
                                      <button
                                        type="button"
                                        className="adm-icon-btn"
                                        onClick={() => {
                                          loadSubcategoryForEdit(s);
                                          setTab("categories-edit");
                                        }}
                                      >
                                        <Pencil size={13} /> Edit
                                      </button>
                                      <button
                                        type="button"
                                        className="adm-icon-btn"
                                        disabled={saving}
                                        onClick={() =>
                                          patchStore(
                                            {
                                              action: "toggle_subcategory",
                                              id: s.id,
                                            },
                                            s.enabled
                                              ? "Subcategory disabled."
                                              : "Subcategory enabled."
                                          )
                                        }
                                      >
                                        {s.enabled ? (
                                          <>
                                            <EyeOff size={13} /> Disable
                                          </>
                                        ) : (
                                          <>
                                            <Eye size={13} /> Enable
                                          </>
                                        )}
                                      </button>
                                      {confirmDeleteSubId === s.id ? (
                                        <>
                                          <button
                                            type="button"
                                            className="adm-icon-btn danger"
                                            disabled={saving}
                                            onClick={() => {
                                              patchStore(
                                                {
                                                  action: "delete_subcategory",
                                                  id: s.id,
                                                },
                                                "Subcategory deleted."
                                              );
                                              setConfirmDeleteSubId(null);
                                              if (subEditingId === s.id) {
                                                resetSubcategoryForm();
                                              }
                                            }}
                                          >
                                            Confirm
                                          </button>
                                          <button
                                            type="button"
                                            className="adm-icon-btn"
                                            onClick={() =>
                                              setConfirmDeleteSubId(null)
                                            }
                                          >
                                            Cancel
                                          </button>
                                        </>
                                      ) : (
                                        <button
                                          type="button"
                                          className="adm-icon-btn danger"
                                          aria-label={`Delete ${s.name}`}
                                          onClick={() =>
                                            setConfirmDeleteSubId(s.id)
                                          }
                                        >
                                          <Trash2 size={13} />
                                        </button>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </>
                )}
              </section>
            )}

            {tab === "categories-create" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">
                      {catMode === "main" ? "Main Categories" : "Subcategories"}
                    </span>
                    <h2>
                      {catMode === "main"
                        ? "Create Category"
                        : "Create Subcategory"}
                    </h2>
                  </div>
                  <div className="adm-actions-row">
                    {renderCategoryModeToggle()}
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("categories-all")}
                    >
                      ←{" "}
                      {catMode === "main"
                        ? "All Categories"
                        : "All Subcategories"}
                    </button>
                  </div>
                </div>

                <div>
                  {catMode === "main"
                    ? renderCategoryForm("create")
                    : renderSubcategoryForm("create")}
                </div>
              </section>
            )}

            {tab === "categories-edit" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">
                      {catMode === "main" ? "Main Categories" : "Subcategories"}
                    </span>
                    <h2>
                      {catMode === "main"
                        ? "Edit Categories"
                        : "Edit Subcategories"}
                    </h2>
                  </div>
                  <div className="adm-actions-row">
                    {renderCategoryModeToggle()}
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("categories-all")}
                    >
                      ←{" "}
                      {catMode === "main"
                        ? "All Categories"
                        : "All Subcategories"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-p btn-sm"
                      onClick={() => {
                        if (catMode === "main") resetCategoryForm();
                        else resetSubcategoryForm();
                        setTab("categories-create");
                      }}
                    >
                      <Plus size={15} />{" "}
                      {catMode === "main"
                        ? "Create Category"
                        : "Create Subcategory"}
                    </button>
                  </div>
                </div>

                {catMode === "main" ? (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "340px 1fr",
                    gap: "20px",
                    alignItems: "start",
                  }}
                >
                  <div className="card" style={{ padding: "16px" }}>
                    <div
                      className="adm-section-head"
                      style={{ marginBottom: "12px" }}
                    >
                      <div>
                        <h3>Select Category</h3>
                        <small>{(data.categories || []).length} total</small>
                      </div>
                    </div>

                    <div
                      className="adm-search-wrap"
                      style={{ maxWidth: "none", marginBottom: "12px" }}
                    >
                      <Search size={15} className="adm-search-ic" />
                      <input
                        type="search"
                        className="adm-search-input"
                        placeholder="Filter categories..."
                        value={catSearch}
                        onChange={(e) => setCatSearch(e.target.value)}
                      />
                    </div>

                    {(data.categories || []).length === 0 ? (
                      <p className="muted" style={{ margin: 0, fontSize: ".9rem" }}>
                        No categories yet. Create one first.
                      </p>
                    ) : (
                      <div
                        className="adm-list"
                        style={{ maxHeight: "520px", overflowY: "auto" }}
                      >
                        {(data.categories || [])
                          .filter((c) => {
                            if (!catSearch.trim()) return true;
                            const q = catSearch.trim().toLowerCase();
                            return `${c.name} ${c.kr || ""} ${c.slug}`
                              .toLowerCase()
                              .includes(q);
                          })
                          .map((c) => {
                            const prodCount = data.products.filter(
                              (p) => p.category === c.slug
                            ).length;
                            return (
                              <div
                                key={c.id}
                                className={`adm-list-row${catEditingId === c.id ? " selected" : ""}`}
                                style={{
                                  cursor: "pointer",
                                  padding: "10px 12px",
                                  borderColor:
                                    catEditingId === c.id
                                      ? "var(--persimmon)"
                                      : undefined,
                                  background:
                                    catEditingId === c.id
                                      ? "#FFF8F9"
                                      : undefined,
                                }}
                                onClick={() => loadCategoryForEdit(c)}
                              >
                                <div style={{ minWidth: 0 }}>
                                  <b
                                    style={{
                                      display: "block",
                                      fontSize: ".9rem",
                                    }}
                                  >
                                    {c.name}
                                  </b>
                                  <div
                                    className="muted"
                                    style={{ fontSize: ".78rem" }}
                                  >
                                    {c.slug} · {prodCount} products
                                  </div>
                                </div>
                                <span
                                  className={`adm-pill ${c.enabled ? "st-replied" : "st-archived"}`}
                                  style={{ fontSize: ".68rem", flexShrink: 0 }}
                                >
                                  {c.enabled ? "Active" : "Off"}
                                </span>
                              </div>
                            );
                          })}
                      </div>
                    )}
                  </div>

                  <div>
                    {catEditingId ? (
                      renderCategoryForm("edit")
                    ) : (
                      <div
                        className="card"
                        style={{ padding: "40px 24px", textAlign: "center" }}
                      >
                        <Tags
                          size={28}
                          style={{ color: "var(--muted)", marginBottom: "8px" }}
                        />
                        <p className="muted" style={{ margin: 0 }}>
                          Select a category from the left list to edit its
                          details.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "340px 1fr",
                      gap: "20px",
                      alignItems: "start",
                    }}
                  >
                    <div className="card" style={{ padding: "16px" }}>
                      <div
                        className="adm-section-head"
                        style={{ marginBottom: "12px" }}
                      >
                        <div>
                          <h3>Select Subcategory</h3>
                          <small>{allSubcategories.length} total</small>
                        </div>
                      </div>

                      <div
                        className="adm-search-wrap"
                        style={{ maxWidth: "none", marginBottom: "12px" }}
                      >
                        <Search size={15} className="adm-search-ic" />
                        <input
                          type="search"
                          className="adm-search-input"
                          placeholder="Filter subcategories..."
                          value={subSearch}
                          onChange={(e) => setSubSearch(e.target.value)}
                        />
                      </div>

                      {allSubcategories.length === 0 ? (
                        <p
                          className="muted"
                          style={{ margin: 0, fontSize: ".9rem" }}
                        >
                          No subcategories yet. Create one first.
                        </p>
                      ) : (
                        <div
                          className="adm-list"
                          style={{ maxHeight: "520px", overflowY: "auto" }}
                        >
                          {allSubcategories
                            .filter((s) => {
                              if (!subSearch.trim()) return true;
                              const q = subSearch.trim().toLowerCase();
                              return `${s.name} ${s.kr || ""} ${s.slug} ${s.category}`
                                .toLowerCase()
                                .includes(q);
                            })
                            .map((s) => {
                              const prodCount = data.products.filter(
                                (p) =>
                                  p.category === s.category &&
                                  p.subcategory === s.slug
                              ).length;
                              return (
                                <div
                                  key={s.id}
                                  className={`adm-list-row${subEditingId === s.id ? " selected" : ""}`}
                                  style={{
                                    cursor: "pointer",
                                    padding: "10px 12px",
                                    borderColor:
                                      subEditingId === s.id
                                        ? "var(--persimmon)"
                                        : undefined,
                                    background:
                                      subEditingId === s.id
                                        ? "#FFF8F9"
                                        : undefined,
                                  }}
                                  onClick={() => loadSubcategoryForEdit(s)}
                                >
                                  <div style={{ minWidth: 0 }}>
                                    <b
                                      style={{
                                        display: "block",
                                        fontSize: ".9rem",
                                      }}
                                    >
                                      {s.name}
                                    </b>
                                    <div
                                      className="muted"
                                      style={{ fontSize: ".78rem" }}
                                    >
                                      {getCategoryName(s.category)} ·{" "}
                                      {prodCount} products
                                    </div>
                                  </div>
                                  <span
                                    className={`adm-pill ${s.enabled ? "st-replied" : "st-archived"}`}
                                    style={{ fontSize: ".68rem", flexShrink: 0 }}
                                  >
                                    {s.enabled ? "Active" : "Off"}
                                  </span>
                                </div>
                              );
                            })}
                        </div>
                      )}
                    </div>

                    <div>
                      {subEditingId ? (
                        renderSubcategoryForm("edit")
                      ) : (
                        <div
                          className="card"
                          style={{ padding: "40px 24px", textAlign: "center" }}
                        >
                          <Tags
                            size={28}
                            style={{
                              color: "var(--muted)",
                              marginBottom: "8px",
                            }}
                          />
                          <p className="muted" style={{ margin: 0 }}>
                            Select a subcategory from the left list to edit its
                            details.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </section>
            )}

            {tab === "categories-assign" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">
                      {catMode === "main" ? "Main Categories" : "Subcategories"}
                    </span>
                    <h2>
                      {catMode === "main"
                        ? "Assign Products"
                        : "Assign Products to Subcategory"}
                    </h2>
                  </div>
                  <div className="adm-actions-row">
                    {renderCategoryModeToggle()}
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("categories-all")}
                    >
                      ←{" "}
                      {catMode === "main"
                        ? "All Categories"
                        : "All Subcategories"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-p btn-sm"
                      onClick={() => {
                        if (catMode === "main") resetCategoryForm();
                        else resetSubcategoryForm();
                        setTab("categories-create");
                      }}
                    >
                      <Plus size={15} />{" "}
                      {catMode === "main"
                        ? "Create Category"
                        : "Create Subcategory"}
                    </button>
                  </div>
                </div>

                {catMode === "main" ? (() => {
                  const categoriesList = data.categories || [];
                  const activeCatSlug =
                    assignCatSlug &&
                    categoriesList.some((c) => c.slug === assignCatSlug)
                      ? assignCatSlug
                      : categoriesList[0]?.slug || "";
                  const activeCatObj = categoriesList.find(
                    (c) => c.slug === activeCatSlug
                  );

                  const catProducts = data.products.filter((p) => {
                    const inCat = p.category === activeCatSlug;
                    if (assignProdFilterMode === "assigned" && !inCat)
                      return false;
                    if (assignProdFilterMode === "unassigned" && inCat)
                      return false;
                    if (assignProdSearch.trim()) {
                      const q = assignProdSearch.trim().toLowerCase();
                      const hay =
                        `${p.name} ${p.krName || ""} ${p.sku || ""} ${p.brand || ""}`.toLowerCase();
                      if (!hay.includes(q)) return false;
                    }
                    return true;
                  });

                  return (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "320px 1fr",
                        gap: "20px",
                        alignItems: "start",
                      }}
                    >
                      <div className="card" style={{ padding: "16px" }}>
                        <div
                          className="adm-section-head"
                          style={{ marginBottom: "12px" }}
                        >
                          <div>
                            <h3>Select Category</h3>
                            <small>{categoriesList.length} categories</small>
                          </div>
                        </div>

                        {categoriesList.length === 0 ? (
                          <p
                            className="muted"
                            style={{ margin: 0, fontSize: ".9rem" }}
                          >
                            No categories yet. Create one first.
                          </p>
                        ) : (
                          <div
                            className="adm-list"
                            style={{ maxHeight: "540px", overflowY: "auto" }}
                          >
                            {categoriesList.map((c) => {
                              const count = data.products.filter(
                                (p) => p.category === c.slug
                              ).length;
                              const isSelected = activeCatSlug === c.slug;
                              return (
                                <div
                                  key={c.id}
                                  className={`adm-list-row${isSelected ? " selected" : ""}`}
                                  style={{
                                    cursor: "pointer",
                                    padding: "10px 12px",
                                    borderColor: isSelected
                                      ? "var(--persimmon)"
                                      : undefined,
                                    background: isSelected
                                      ? "#FFF8F9"
                                      : undefined,
                                  }}
                                  onClick={() => {
                                    setAssignCatSlug(c.slug);
                                    setAssignSelectedProdIds([]);
                                  }}
                                >
                                  <div style={{ minWidth: 0 }}>
                                    <b
                                      style={{
                                        display: "block",
                                        fontSize: ".9rem",
                                      }}
                                    >
                                      {c.name}
                                    </b>
                                    <div
                                      className="muted"
                                      style={{ fontSize: ".78rem" }}
                                    >
                                      {c.slug}
                                    </div>
                                  </div>
                                  <span className="adm-slug-tag">
                                    {count}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div>
                        {!activeCatObj ? (
                          <div
                            className="card"
                            style={{ padding: "36px", textAlign: "center" }}
                          >
                            <p className="muted" style={{ margin: 0 }}>
                              Create a category first to assign products.
                            </p>
                          </div>
                        ) : (
                          <>
                            <div className="adm-toolbar">
                              <div className="adm-toolbar-l">
                                <div className="adm-search-wrap">
                                  <Search
                                    size={15}
                                    className="adm-search-ic"
                                  />
                                  <input
                                    type="search"
                                    className="adm-search-input"
                                    placeholder="Search products..."
                                    value={assignProdSearch}
                                    onChange={(e) =>
                                      setAssignProdSearch(e.target.value)
                                    }
                                  />
                                </div>
                                <div
                                  className="adm-seg"
                                  role="group"
                                  aria-label="Filter products"
                                >
                                  {(
                                    [
                                      ["all", "All"],
                                      ["assigned", "In Category"],
                                      ["unassigned", "Other"],
                                    ] as const
                                  ).map(([mode, label]) => (
                                    <button
                                      key={mode}
                                      type="button"
                                      className={
                                        assignProdFilterMode === mode
                                          ? "active"
                                          : ""
                                      }
                                      onClick={() =>
                                        setAssignProdFilterMode(mode)
                                      }
                                    >
                                      {label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div className="adm-toolbar-r">
                                <button
                                  type="button"
                                  className="btn btn-p btn-sm"
                                  disabled={
                                    saving ||
                                    assignSelectedProdIds.length === 0
                                  }
                                  onClick={async () => {
                                    await assignProductsToCategory(
                                      assignSelectedProdIds,
                                      activeCatObj.slug
                                    );
                                    setAssignSelectedProdIds([]);
                                  }}
                                >
                                  Assign Selected to {activeCatObj.name} (
                                  {assignSelectedProdIds.length})
                                </button>
                              </div>
                            </div>

                            <div
                              className="card"
                              style={{ padding: 0, overflow: "auto" }}
                            >
                              {catProducts.length === 0 ? (
                                <div
                                  style={{
                                    padding: "36px",
                                    textAlign: "center",
                                  }}
                                >
                                  <p className="muted" style={{ margin: 0 }}>
                                    No products match your filters.
                                  </p>
                                </div>
                              ) : (
                                <table className="adm-table">
                                  <thead>
                                    <tr>
                                      <th style={{ width: "42px" }}></th>
                                      <th>Product</th>
                                      <th>Current Category</th>
                                      <th>Action</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {catProducts.map((p) => {
                                      const inThisCat =
                                        p.category === activeCatObj.slug;
                                      const checked =
                                        assignSelectedProdIds.includes(p.id);
                                      return (
                                        <tr
                                          key={p.id}
                                          className={
                                            checked ? "selected" : undefined
                                          }
                                        >
                                          <td>
                                            <input
                                              type="checkbox"
                                              disabled={inThisCat}
                                              checked={inThisCat || checked}
                                              aria-label={`Select ${p.name}`}
                                              onChange={() =>
                                                setAssignSelectedProdIds(
                                                  (prev) =>
                                                    prev.includes(p.id)
                                                      ? prev.filter(
                                                          (id) => id !== p.id
                                                        )
                                                      : [...prev, p.id]
                                                )
                                              }
                                            />
                                          </td>
                                          <td>
                                            <div className="adm-prod-cell">
                                              {p.image ? (
                                                /* eslint-disable-next-line @next/next/no-img-element */
                                                <img
                                                  src={resolveImageSrc(p.image)}
                                                  alt={p.name}
                                                  className="adm-thumb"
                                                />
                                              ) : (
                                                <div className="adm-thumb-empty">
                                                  <ImageIcon size={18} />
                                                </div>
                                              )}
                                              <div>
                                                <b>{p.name}</b>
                                                <div
                                                  className="muted"
                                                  style={{ fontSize: ".82rem" }}
                                                >
                                                  {p.sku || "No SKU"}
                                                </div>
                                              </div>
                                            </div>
                                          </td>
                                          <td style={{ fontSize: ".88rem" }}>
                                            {inThisCat ? (
                                              <span className="adm-pill st-replied">
                                                In {activeCatObj.name}
                                              </span>
                                            ) : (
                                              <span className="muted">
                                                {getCategoryName(p.category)}
                                              </span>
                                            )}
                                          </td>
                                          <td>
                                            {inThisCat ? (
                                              <span
                                                className="muted"
                                                style={{ fontSize: ".82rem" }}
                                              >
                                                Assigned
                                              </span>
                                            ) : (
                                              <button
                                                type="button"
                                                className="adm-icon-btn"
                                                disabled={saving}
                                                onClick={() =>
                                                  assignProductsToCategory(
                                                    [p.id],
                                                    activeCatObj.slug
                                                  )
                                                }
                                              >
                                                <Plus size={13} /> Assign here
                                              </button>
                                            )}
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })() : (() => {
                  const activeSubObj =
                    allSubcategories.find((s) => s.id === assignSubId) ||
                    allSubcategories[0];
                  const subProducts = activeSubObj
                    ? data.products.filter((p) => {
                        const inSub =
                          p.category === activeSubObj.category &&
                          p.subcategory === activeSubObj.slug;
                        if (assignProdFilterMode === "assigned" && !inSub)
                          return false;
                        if (assignProdFilterMode === "unassigned" && inSub)
                          return false;
                        if (assignProdSearch.trim()) {
                          const q = assignProdSearch.trim().toLowerCase();
                          const hay =
                            `${p.name} ${p.krName || ""} ${p.sku || ""} ${p.brand || ""}`.toLowerCase();
                          if (!hay.includes(q)) return false;
                        }
                        return true;
                      })
                    : [];

                  return (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "320px 1fr",
                        gap: "20px",
                        alignItems: "start",
                      }}
                    >
                      <div className="card" style={{ padding: "16px" }}>
                        <div
                          className="adm-section-head"
                          style={{ marginBottom: "12px" }}
                        >
                          <div>
                            <h3>Select Subcategory</h3>
                            <small>
                              {allSubcategories.length} subcategories
                            </small>
                          </div>
                        </div>

                        {allSubcategories.length === 0 ? (
                          <p
                            className="muted"
                            style={{ margin: 0, fontSize: ".9rem" }}
                          >
                            No subcategories yet. Create one first.
                          </p>
                        ) : (
                          <div
                            className="adm-list"
                            style={{ maxHeight: "540px", overflowY: "auto" }}
                          >
                            {allSubcategories.map((s) => {
                              const count = data.products.filter(
                                (p) =>
                                  p.category === s.category &&
                                  p.subcategory === s.slug
                              ).length;
                              const isSelected = activeSubObj?.id === s.id;
                              return (
                                <div
                                  key={s.id}
                                  className={`adm-list-row${isSelected ? " selected" : ""}`}
                                  style={{
                                    cursor: "pointer",
                                    padding: "10px 12px",
                                    borderColor: isSelected
                                      ? "var(--persimmon)"
                                      : undefined,
                                    background: isSelected
                                      ? "#FFF8F9"
                                      : undefined,
                                  }}
                                  onClick={() => {
                                    setAssignSubId(s.id);
                                    setAssignSelectedProdIds([]);
                                  }}
                                >
                                  <div style={{ minWidth: 0 }}>
                                    <b
                                      style={{
                                        display: "block",
                                        fontSize: ".9rem",
                                      }}
                                    >
                                      {s.name}
                                    </b>
                                    <div
                                      className="muted"
                                      style={{ fontSize: ".78rem" }}
                                    >
                                      {getCategoryName(s.category)}
                                    </div>
                                  </div>
                                  <span className="adm-slug-tag">
                                    {count}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div>
                        {!activeSubObj ? (
                          <div
                            className="card"
                            style={{ padding: "36px", textAlign: "center" }}
                          >
                            <p className="muted" style={{ margin: 0 }}>
                              Create a subcategory first to assign products.
                            </p>
                          </div>
                        ) : (
                          <>
                            <div className="adm-toolbar">
                              <div className="adm-toolbar-l">
                                <div className="adm-search-wrap">
                                  <Search
                                    size={15}
                                    className="adm-search-ic"
                                  />
                                  <input
                                    type="search"
                                    className="adm-search-input"
                                    placeholder="Search products..."
                                    value={assignProdSearch}
                                    onChange={(e) =>
                                      setAssignProdSearch(e.target.value)
                                    }
                                  />
                                </div>
                                <div
                                  className="adm-seg"
                                  role="group"
                                  aria-label="Filter products"
                                >
                                  {(
                                    [
                                      ["all", "All"],
                                      ["assigned", "In Subcategory"],
                                      ["unassigned", "Other"],
                                    ] as const
                                  ).map(([mode, label]) => (
                                    <button
                                      key={mode}
                                      type="button"
                                      className={
                                        assignProdFilterMode === mode
                                          ? "active"
                                          : ""
                                      }
                                      onClick={() =>
                                        setAssignProdFilterMode(mode)
                                      }
                                    >
                                      {label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div className="adm-toolbar-r">
                                <button
                                  type="button"
                                  className="btn btn-p btn-sm"
                                  disabled={
                                    saving ||
                                    assignSelectedProdIds.length === 0
                                  }
                                  onClick={async () => {
                                    await assignProductsToCategory(
                                      assignSelectedProdIds,
                                      activeSubObj.category,
                                      activeSubObj.slug
                                    );
                                    setAssignSelectedProdIds([]);
                                  }}
                                >
                                  Assign Selected to {activeSubObj.name} (
                                  {assignSelectedProdIds.length})
                                </button>
                              </div>
                            </div>

                            <div
                              className="card"
                              style={{ padding: 0, overflow: "auto" }}
                            >
                              {subProducts.length === 0 ? (
                                <div
                                  style={{
                                    padding: "36px",
                                    textAlign: "center",
                                  }}
                                >
                                  <p className="muted" style={{ margin: 0 }}>
                                    No products match your filters.
                                  </p>
                                </div>
                              ) : (
                                <table className="adm-table">
                                  <thead>
                                    <tr>
                                      <th style={{ width: "42px" }}></th>
                                      <th>Product</th>
                                      <th>Current Assignment</th>
                                      <th>Action</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {subProducts.map((p) => {
                                      const inThisSub =
                                        p.category === activeSubObj.category &&
                                        p.subcategory === activeSubObj.slug;
                                      const checked =
                                        assignSelectedProdIds.includes(p.id);
                                      return (
                                        <tr
                                          key={p.id}
                                          className={
                                            checked ? "selected" : undefined
                                          }
                                        >
                                          <td>
                                            <input
                                              type="checkbox"
                                              disabled={inThisSub}
                                              checked={inThisSub || checked}
                                              aria-label={`Select ${p.name}`}
                                              onChange={() =>
                                                setAssignSelectedProdIds(
                                                  (prev) =>
                                                    prev.includes(p.id)
                                                      ? prev.filter(
                                                          (id) => id !== p.id
                                                        )
                                                      : [...prev, p.id]
                                                )
                                              }
                                            />
                                          </td>
                                          <td>
                                            <div className="adm-prod-cell">
                                              {p.image ? (
                                                /* eslint-disable-next-line @next/next/no-img-element */
                                                <img
                                                  src={resolveImageSrc(p.image)}
                                                  alt={p.name}
                                                  className="adm-thumb"
                                                />
                                              ) : (
                                                <div className="adm-thumb-empty">
                                                  <ImageIcon size={18} />
                                                </div>
                                              )}
                                              <div>
                                                <b>{p.name}</b>
                                                <div
                                                  className="muted"
                                                  style={{ fontSize: ".82rem" }}
                                                >
                                                  {p.sku || "No SKU"}
                                                </div>
                                              </div>
                                            </div>
                                          </td>
                                          <td style={{ fontSize: ".88rem" }}>
                                            {inThisSub ? (
                                              <span className="adm-pill st-replied">
                                                In {activeSubObj.name}
                                              </span>
                                            ) : (
                                              <span className="muted">
                                                {getCategoryName(p.category)} /{" "}
                                                {getSubcategoryName(
                                                  p.category,
                                                  p.subcategory
                                                )}
                                              </span>
                                            )}
                                          </td>
                                          <td>
                                            {inThisSub ? (
                                              <span
                                                className="muted"
                                                style={{ fontSize: ".82rem" }}
                                              >
                                                Assigned
                                              </span>
                                            ) : (
                                              <button
                                                type="button"
                                                className="adm-icon-btn"
                                                disabled={saving}
                                                onClick={() =>
                                                  assignProductsToCategory(
                                                    [p.id],
                                                    activeSubObj.category,
                                                    activeSubObj.slug
                                                  )
                                                }
                                              >
                                                <Plus size={13} /> Assign here
                                              </button>
                                            )}
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </section>
            )}

            {tab === "categories-delete" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">
                      {catMode === "main" ? "Main Categories" : "Subcategories"}
                    </span>
                    <h2>
                      {catMode === "main"
                        ? "Delete Categories"
                        : "Delete Subcategories"}
                    </h2>
                  </div>
                  <div className="adm-actions-row">
                    {renderCategoryModeToggle()}
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={() => setTab("categories-all")}
                    >
                      ←{" "}
                      {catMode === "main"
                        ? "All Categories"
                        : "All Subcategories"}
                    </button>
                  </div>
                </div>

                {catMode === "main" ? (
                  <>
                <div className="adm-toolbar">
                  <div className="adm-toolbar-l">
                    <div className="adm-search-wrap">
                      <Search size={15} className="adm-search-ic" />
                      <input
                        type="search"
                        className="adm-search-input"
                        placeholder="Search categories..."
                        value={catSearch}
                        onChange={(e) => setCatSearch(e.target.value)}
                      />
                    </div>
                    <div className="adm-seg" role="group" aria-label="Status">
                      {(["all", "active", "disabled"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={catStatusFilter === st ? "active" : ""}
                          onClick={() => setCatStatusFilter(st)}
                        >
                          {st === "all"
                            ? "All"
                            : st === "active"
                              ? "Active"
                              : "Disabled"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="adm-toolbar-r">
                    <span className="muted" style={{ fontSize: ".84rem" }}>
                      {filteredCategories.length} categories
                    </span>
                  </div>
                </div>

                <div className="card" style={{ padding: 0, overflow: "auto" }}>
                  {filteredCategories.length === 0 ? (
                    <div style={{ padding: "36px", textAlign: "center" }}>
                      <p className="muted" style={{ margin: 0 }}>
                        No categories match your filters.
                      </p>
                    </div>
                  ) : (
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Slug</th>
                          <th>Products</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCategories.map((c) => {
                          const prodCount = data.products.filter(
                            (p) => p.category === c.slug
                          ).length;
                          return (
                            <tr key={c.id}>
                              <td>
                                <b>{c.name}</b>
                                {c.kr ? (
                                  <div
                                    className="kr muted"
                                    style={{ fontSize: ".82rem" }}
                                  >
                                    {c.kr}
                                  </div>
                                ) : null}
                              </td>
                              <td>
                                <span className="adm-slug-tag">{c.slug}</span>
                              </td>
                              <td style={{ fontSize: ".88rem" }}>
                                <b>{prodCount}</b>{" "}
                                <span className="muted">
                                  {prodCount === 1 ? "product" : "products"}
                                </span>
                              </td>
                              <td>
                                <span
                                  className={`adm-pill ${c.enabled ? "st-replied" : "st-archived"}`}
                                >
                                  {c.enabled ? "Active" : "Disabled"}
                                </span>
                              </td>
                              <td>
                                <div className="adm-actions-row">
                                  <button
                                    type="button"
                                    className="adm-icon-btn"
                                    disabled={saving}
                                    onClick={() =>
                                      patchStore(
                                        { action: "toggle_category", id: c.id },
                                        c.enabled
                                          ? "Category disabled."
                                          : "Category enabled."
                                      )
                                    }
                                  >
                                    {c.enabled ? (
                                      <>
                                        <EyeOff size={13} /> Disable
                                      </>
                                    ) : (
                                      <>
                                        <Eye size={13} /> Enable
                                      </>
                                    )}
                                  </button>
                                  {confirmDeleteCatId === c.id ? (
                                    <>
                                      <button
                                        type="button"
                                        className="adm-icon-btn danger"
                                        disabled={saving}
                                        onClick={() => {
                                          patchStore(
                                            {
                                              action: "delete_category",
                                              id: c.id,
                                            },
                                            "Category deleted."
                                          );
                                          setConfirmDeleteCatId(null);
                                          if (catEditingId === c.id) {
                                            resetCategoryForm();
                                          }
                                        }}
                                      >
                                        Confirm Delete
                                      </button>
                                      <button
                                        type="button"
                                        className="adm-icon-btn"
                                        onClick={() =>
                                          setConfirmDeleteCatId(null)
                                        }
                                      >
                                        Cancel
                                      </button>
                                    </>
                                  ) : (
                                    <button
                                      type="button"
                                      className="adm-icon-btn danger"
                                      disabled={saving}
                                      onClick={() =>
                                        setConfirmDeleteCatId(c.id)
                                      }
                                    >
                                      <Trash2 size={13} /> Delete
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
                  </>
                ) : (
                  <>
                    <div className="adm-toolbar">
                      <div className="adm-toolbar-l">
                        <div className="adm-search-wrap">
                          <Search size={15} className="adm-search-ic" />
                          <input
                            type="search"
                            className="adm-search-input"
                            placeholder="Search subcategories..."
                            value={subSearch}
                            onChange={(e) => setSubSearch(e.target.value)}
                          />
                        </div>
                        <select
                          aria-label="Filter by parent category"
                          value={subParentFilter}
                          onChange={(e) => setSubParentFilter(e.target.value)}
                          style={{
                            width: "auto",
                            padding: "7px 10px",
                            fontSize: ".84rem",
                          }}
                        >
                          <option value="all">All main categories</option>
                          {(data.categories || []).map((c) => (
                            <option key={c.id} value={c.slug}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <div
                          className="adm-seg"
                          role="group"
                          aria-label="Status"
                        >
                          {(["all", "active", "disabled"] as const).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                className={
                                  subStatusFilter === st ? "active" : ""
                                }
                                onClick={() => setSubStatusFilter(st)}
                              >
                                {st === "all"
                                  ? "All"
                                  : st === "active"
                                    ? "Active"
                                    : "Disabled"}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                      <div className="adm-toolbar-r">
                        <span className="muted" style={{ fontSize: ".84rem" }}>
                          {filteredSubcategories.length} subcategories
                        </span>
                      </div>
                    </div>

                    <div
                      className="card"
                      style={{ padding: 0, overflow: "auto" }}
                    >
                      {filteredSubcategories.length === 0 ? (
                        <div style={{ padding: "36px", textAlign: "center" }}>
                          <p className="muted" style={{ margin: 0 }}>
                            No subcategories match your filters.
                          </p>
                        </div>
                      ) : (
                        <table className="adm-table">
                          <thead>
                            <tr>
                              <th>Subcategory</th>
                              <th>Parent Category</th>
                              <th>Slug</th>
                              <th>Products</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredSubcategories.map((s) => {
                              const prodCount = data.products.filter(
                                (p) =>
                                  p.category === s.category &&
                                  p.subcategory === s.slug
                              ).length;
                              return (
                                <tr key={s.id}>
                                  <td>
                                    <b>{s.name}</b>
                                    {s.kr ? (
                                      <div
                                        className="kr muted"
                                        style={{ fontSize: ".82rem" }}
                                      >
                                        {s.kr}
                                      </div>
                                    ) : null}
                                  </td>
                                  <td style={{ fontSize: ".88rem" }}>
                                    {getCategoryName(s.category)}
                                  </td>
                                  <td>
                                    <span className="adm-slug-tag">
                                      {s.slug}
                                    </span>
                                  </td>
                                  <td style={{ fontSize: ".88rem" }}>
                                    <b>{prodCount}</b>{" "}
                                    <span className="muted">
                                      {prodCount === 1 ? "product" : "products"}
                                    </span>
                                  </td>
                                  <td>
                                    <span
                                      className={`adm-pill ${s.enabled ? "st-replied" : "st-archived"}`}
                                    >
                                      {s.enabled ? "Active" : "Disabled"}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="adm-actions-row">
                                      <button
                                        type="button"
                                        className="adm-icon-btn"
                                        disabled={saving}
                                        onClick={() =>
                                          patchStore(
                                            {
                                              action: "toggle_subcategory",
                                              id: s.id,
                                            },
                                            s.enabled
                                              ? "Subcategory disabled."
                                              : "Subcategory enabled."
                                          )
                                        }
                                      >
                                        {s.enabled ? (
                                          <>
                                            <EyeOff size={13} /> Disable
                                          </>
                                        ) : (
                                          <>
                                            <Eye size={13} /> Enable
                                          </>
                                        )}
                                      </button>
                                      {confirmDeleteSubId === s.id ? (
                                        <>
                                          <button
                                            type="button"
                                            className="adm-icon-btn danger"
                                            disabled={saving}
                                            onClick={() => {
                                              patchStore(
                                                {
                                                  action: "delete_subcategory",
                                                  id: s.id,
                                                },
                                                "Subcategory deleted."
                                              );
                                              setConfirmDeleteSubId(null);
                                              if (subEditingId === s.id) {
                                                resetSubcategoryForm();
                                              }
                                            }}
                                          >
                                            Confirm Delete
                                          </button>
                                          <button
                                            type="button"
                                            className="adm-icon-btn"
                                            onClick={() =>
                                              setConfirmDeleteSubId(null)
                                            }
                                          >
                                            Cancel
                                          </button>
                                        </>
                                      ) : (
                                        <button
                                          type="button"
                                          className="adm-icon-btn danger"
                                          disabled={saving}
                                          onClick={() =>
                                            setConfirmDeleteSubId(s.id)
                                          }
                                        >
                                          <Trash2 size={13} /> Delete
                                        </button>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </>
                )}
              </section>
            )}

            {tab === "blogs" && <BlogManager onNotify={showToast} />}

            {tab === "settings" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Configuration</span>
                    <h2>Site Settings</h2>
                  </div>
                </div>
                <form
                  className="card fs"
                  onSubmit={(e) => {
                    e.preventDefault();
                    patchStore(
                      { action: "update_config", config: cfg },
                      "Settings saved."
                    );
                  }}
                >
                  <div className="f2">
                    <div>
                      <label htmlFor="sUrl">Site URL</label>
                      <input
                        id="sUrl"
                        value={cfg.siteUrl}
                        onChange={(e) =>
                          setCfg({ ...cfg, siteUrl: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="sResp">Response time</label>
                      <input
                        id="sResp"
                        value={cfg.responseTime}
                        onChange={(e) =>
                          setCfg({ ...cfg, responseTime: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="f2">
                    <div>
                      <label htmlFor="sWa">WhatsApp number (digits only)</label>
                      <input
                        id="sWa"
                        value={cfg.whatsapp}
                        placeholder="e.g. 919800000000"
                        onChange={(e) =>
                          setCfg({ ...cfg, whatsapp: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="sEmail">Contact email</label>
                      <input
                        id="sEmail"
                        type="email"
                        value={cfg.email}
                        placeholder="hello@m5clogs.in"
                        onChange={(e) =>
                          setCfg({ ...cfg, email: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="f2">
                    <div>
                      <label htmlFor="sPhone">Phone</label>
                      <input
                        id="sPhone"
                        value={cfg.phone}
                        onChange={(e) =>
                          setCfg({ ...cfg, phone: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="sAddr">Office address</label>
                      <input
                        id="sAddr"
                        value={cfg.address}
                        onChange={(e) =>
                          setCfg({ ...cfg, address: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <button
                      className="btn btn-p"
                      type="submit"
                      disabled={saving}
                    >
                      Save settings
                    </button>
                  </div>
                </form>

                <form
                  className="card fs"
                  onSubmit={handleChangePassword}
                  style={{ maxWidth: "760px", marginTop: "24px" }}
                >
                  <div className="adm-section-head">
                    <div>
                      <h3>Change Password</h3>
                      <small>Update the password used to sign in to this admin panel</small>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="sCurPass">Current password</label>
                    <input
                      id="sCurPass"
                      type="password"
                      autoComplete="current-password"
                      value={curPass}
                      onChange={(e) => setCurPass(e.target.value)}
                      required
                    />
                  </div>
                  <div className="f2">
                    <div>
                      <label htmlFor="sNewPass">New password</label>
                      <input
                        id="sNewPass"
                        type="password"
                        autoComplete="new-password"
                        minLength={6}
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="sConfirmPass">Confirm new password</label>
                      <input
                        id="sConfirmPass"
                        type="password"
                        autoComplete="new-password"
                        minLength={6}
                        value={confirmPass}
                        onChange={(e) => setConfirmPass(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  {passMsg ? (
                    <p
                      role="alert"
                      style={{
                        margin: 0,
                        fontSize: ".88rem",
                        fontWeight: 600,
                        color:
                          passMsg.type === "ok" ? "#166534" : "var(--persimmon-d)",
                      }}
                    >
                      {passMsg.text}
                    </p>
                  ) : null}
                  <div>
                    <button
                      className="btn btn-p"
                      type="submit"
                      disabled={passSaving}
                    >
                      {passSaving ? "Updating..." : "Update password"}
                    </button>
                  </div>
                </form>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
