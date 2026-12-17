"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ExternalLink } from "lucide-react";
import type {
  AdminCategory,
  AdminProduct,
  AdminStoreData,
  SiteConfigState,
  Submission,
  SubmissionStatus,
} from "@/lib/adminStore";
import { BASE_PATH } from "@/lib/config";
import { CATS, type CategoryKey } from "@/lib/catalog";
import { AdminSidebar, type AdminTab } from "./AdminSidebar";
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
  "products-add": "Add Product",
  "products-edit": "Edit Product",
  "products-manage": "Disable or Delete Products",
  "products-categories": "Product Categories",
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
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);

  // Forms filters & selection
  const [formKindFilter, setFormKindFilter] = useState<
    "all" | "contact" | "availability" | "newsletter"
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
  const [catEditingId, setCatEditingId] = useState<string | null>(null);
  const [catName, setCatName] = useState("");
  const [catKr, setCatKr] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catLead, setCatLead] = useState("");
  const [catIntro, setCatIntro] = useState("");
  const [catEnabled, setCatEnabled] = useState(true);

  // Edit Product state
  const [editProd, setEditProd] = useState<AdminProduct | null>(
    initialData?.products?.[0] || null
  );

  // Manage (Disable/Delete) filters
  const [manageCatFilter, setManageCatFilter] = useState<string>("all");
  const [manageSearch, setManageSearch] = useState("");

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

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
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
    (s) => s.kind === "contact" || s.kind === "availability"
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
    if (manageSearch.trim()) {
      const q = manageSearch.trim().toLowerCase();
      const hay =
        `${p.name} ${p.krName || ""} ${p.sku || ""} ${p.brand || ""} ${p.subcategory}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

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
    onDone: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch(`${BASE_PATH}/api/admin/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUri: String(reader.result || "") }),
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
    return (
      (CATS as Record<string, (typeof CATS)[CategoryKey]>)[catSlugValue]
        ?.subs || []
    );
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
    setCatEnabled(true);
  };

  const loadCategoryForEdit = (cat: AdminCategory) => {
    setCatEditingId(cat.id);
    setCatName(cat.name);
    setCatKr(cat.kr || "");
    setCatSlug(cat.slug);
    setCatLead(cat.lead || "");
    setCatIntro(cat.intro || "");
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
          enabled: catEnabled,
        },
      },
      catEditingId ? "Category updated." : "Category created."
    );
    if (updated) {
      resetCategoryForm();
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
            {toast ? (
              <div className="adm-toast" role="status">
                {toast}
              </div>
            ) : null}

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
                    <small>Contact &amp; availability requests</small>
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
                        No contact or availability forms yet.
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
                        ["availability", "Where to Buy"],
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

            {tab === "products-add" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>Add Product</h2>
                  </div>
                </div>

                <form
                  className="card fs"
                  style={{ maxWidth: "820px" }}
                  onSubmit={handleAddProduct}
                >
                  <div className="f2">
                    <div>
                      <label htmlFor="npName">Product name</label>
                      <input
                        id="npName"
                        required
                        value={newProdName}
                        onChange={(e) => setNewProdName(e.target.value)}
                        placeholder="e.g. Centella Soothing Serum"
                      />
                    </div>
                    <div>
                      <label htmlFor="npKr">
                        Korean name <span className="hint">(optional)</span>
                      </label>
                      <input
                        id="npKr"
                        value={newProdKr}
                        onChange={(e) => setNewProdKr(e.target.value)}
                        placeholder="e.g. 센텔라 세럼"
                      />
                    </div>
                  </div>

                  <div className="f2">
                    <div>
                      <label htmlFor="npCat">Category</label>
                      <select
                        id="npCat"
                        value={newProdCat}
                        onChange={(e) => {
                          const c = e.target.value;
                          setNewProdCat(c);
                          const subs = getSubOptions(c);
                          setNewProdSub(subs[0]?.slug || "general");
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
                      <label htmlFor="npSub">Subcategory</label>
                      {getSubOptions(newProdCat).length > 0 ? (
                        <select
                          id="npSub"
                          value={newProdSub}
                          onChange={(e) => setNewProdSub(e.target.value)}
                        >
                          {getSubOptions(newProdCat).map((s) => (
                            <option key={s.slug} value={s.slug}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id="npSub"
                          value={newProdSub}
                          onChange={(e) => setNewProdSub(e.target.value)}
                          placeholder="e.g. general"
                        />
                      )}
                    </div>
                  </div>

                  <div className="f2">
                    <div>
                      <label htmlFor="npBrand">Brand</label>
                      <input
                        id="npBrand"
                        value={newProdBrand}
                        onChange={(e) => setNewProdBrand(e.target.value)}
                        placeholder="Korean brand name"
                      />
                    </div>
                    <div>
                      <label htmlFor="npSku">SKU / Code</label>
                      <input
                        id="npSku"
                        value={newProdSku}
                        onChange={(e) => setNewProdSku(e.target.value)}
                        placeholder="e.g. KBEAUTY-SER-01"
                      />
                    </div>
                  </div>

                  <div className="f2">
                    <div>
                      <label htmlFor="npMoq">Minimum Order Quantity (MOQ)</label>
                      <input
                        id="npMoq"
                        value={newProdMoq}
                        onChange={(e) => setNewProdMoq(e.target.value)}
                        placeholder="e.g. 24 units / 10 cartons"
                      />
                    </div>
                    <div>
                      <label htmlFor="npImg">
                        Product Image / Mockup{" "}
                        <span className="hint">(optional)</span>
                      </label>
                      <input
                        id="npImg"
                        value={newProdImage}
                        onChange={(e) => setNewProdImage(e.target.value)}
                        placeholder="/images/products/snail-96-essence.png or https://..."
                      />
                    </div>
                  </div>

                  <div className="f2">
                    <div>
                      <label htmlFor="npUpload">
                        Upload via Cloudinary{" "}
                        <span className="hint">
                          (
                          {data.cloudinaryConfigured
                            ? "ready"
                            : "env vars empty — paste URL or pick mockup"}
                          )
                        </span>
                      </label>
                      <input
                        id="npUpload"
                        type="file"
                        accept="image/*"
                        disabled={uploadingImage}
                        onChange={(e) => {
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setNewProdImage(url)
                          );
                          e.currentTarget.value = "";
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="npPreset">Or choose built-in mockup</label>
                      <select
                        id="npPreset"
                        value={
                          MOCKUP_PRESETS.some(([u]) => u === newProdImage)
                            ? newProdImage
                            : ""
                        }
                        onChange={(e) => {
                          if (e.target.value) setNewProdImage(e.target.value);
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
                  </div>

                  {newProdImage ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          newProdImage.startsWith("/images/")
                            ? `${BASE_PATH}${newProdImage}`
                            : newProdImage
                        }
                        alt="Preview"
                        style={{
                          width: "64px",
                          height: "64px",
                          objectFit: "contain",
                          border: "1px solid var(--line)",
                          borderRadius: "8px",
                          background: "#fff",
                          padding: "4px",
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-o btn-sm"
                        onClick={() => setNewProdImage("")}
                      >
                        Clear image
                      </button>
                    </div>
                  ) : null}

                  <div>
                    <label htmlFor="npDesc">Description</label>
                    <textarea
                      id="npDesc"
                      rows={3}
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      placeholder="Key product details, pack size, shelf life..."
                    />
                  </div>

                  <label className="check">
                    <input
                      type="checkbox"
                      checked={newProdEnabled}
                      onChange={(e) => setNewProdEnabled(e.target.checked)}
                    />{" "}
                    <span>Active (visible in catalog)</span>
                  </label>

                  <div>
                    <button className="btn btn-p" type="submit" disabled={saving}>
                      Add product
                    </button>
                  </div>
                </form>
              </section>
            )}

            {tab === "products-edit" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>Edit Product</h2>
                  </div>
                </div>

                <div className="adm-split">
                  <div className="card">
                    <h3 style={{ marginBottom: "14px" }}>Select a Product</h3>
                    {data.products.length === 0 ? (
                      <p className="muted" style={{ margin: 0 }}>
                        No products yet. Add one first.
                      </p>
                    ) : (
                      <div className="adm-list">
                        {data.products.map((p) => (
                          <div
                            key={p.id}
                            className={`adm-list-row${editProd?.id === p.id ? " selected" : ""}`}
                            style={{
                              cursor: "pointer",
                              borderColor:
                                editProd?.id === p.id
                                  ? "var(--persimmon)"
                                  : undefined,
                            }}
                            onClick={() => setEditProd({ ...p })}
                          >
                            <div>
                              <b>{p.name}</b>
                              <div
                                className="muted"
                                style={{ fontSize: ".83rem" }}
                              >
                                {getCategoryName(p.category)} · {p.sku || "No SKU"}
                              </div>
                            </div>
                            <span
                              className={`adm-pill ${p.enabled ? "st-replied" : "st-archived"}`}
                            >
                              {p.enabled ? "Active" : "Disabled"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="card">
                    {editProd ? (
                      <form className="fs" onSubmit={handleSaveEditProduct}>
                        <h3 style={{ margin: 0 }}>Editing: {editProd.name}</h3>
                        <div className="f2">
                          <div>
                            <label htmlFor="epName">Product name</label>
                            <input
                              id="epName"
                              required
                              value={editProd.name}
                              onChange={(e) =>
                                setEditProd({
                                  ...editProd,
                                  name: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <label htmlFor="epKr">Korean name</label>
                            <input
                              id="epKr"
                              value={editProd.krName || ""}
                              onChange={(e) =>
                                setEditProd({
                                  ...editProd,
                                  krName: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>

                        <div className="f2">
                          <div>
                            <label htmlFor="epCat">Category</label>
                            <select
                              id="epCat"
                              value={editProd.category}
                              onChange={(e) => {
                                const c = e.target.value;
                                const subs = getSubOptions(c);
                                setEditProd({
                                  ...editProd,
                                  category: c,
                                  subcategory: subs[0]?.slug || "general",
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
                            <label htmlFor="epSub">Subcategory</label>
                            {getSubOptions(editProd.category).length > 0 ? (
                              <select
                                id="epSub"
                                value={editProd.subcategory}
                                onChange={(e) =>
                                  setEditProd({
                                    ...editProd,
                                    subcategory: e.target.value,
                                  })
                                }
                              >
                                {getSubOptions(editProd.category).map((s) => (
                                  <option key={s.slug} value={s.slug}>
                                    {s.name}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                id="epSub"
                                value={editProd.subcategory}
                                onChange={(e) =>
                                  setEditProd({
                                    ...editProd,
                                    subcategory: e.target.value,
                                  })
                                }
                              />
                            )}
                          </div>
                        </div>

                        <div className="f2">
                          <div>
                            <label htmlFor="epBrand">Brand</label>
                            <input
                              id="epBrand"
                              value={editProd.brand || ""}
                              onChange={(e) =>
                                setEditProd({
                                  ...editProd,
                                  brand: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <label htmlFor="epSku">SKU</label>
                            <input
                              id="epSku"
                              value={editProd.sku || ""}
                              onChange={(e) =>
                                setEditProd({
                                  ...editProd,
                                  sku: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>

                        <div className="f2">
                          <div>
                            <label htmlFor="epMoq">MOQ</label>
                            <input
                              id="epMoq"
                              value={editProd.moq || ""}
                              onChange={(e) =>
                                setEditProd({ ...editProd, moq: e.target.value })
                              }
                            />
                          </div>
                          <div>
                            <label htmlFor="epImg">Product Image / Mockup</label>
                            <input
                              id="epImg"
                              value={editProd.image || ""}
                              onChange={(e) =>
                                setEditProd({ ...editProd, image: e.target.value })
                              }
                              placeholder="/images/products/... or https://..."
                            />
                          </div>
                        </div>

                        <div className="f2">
                          <div>
                            <label htmlFor="epUpload">
                              Upload via Cloudinary{" "}
                              <span className="hint">
                                (
                                {data.cloudinaryConfigured
                                  ? "ready"
                                  : "env vars empty"}
                                )
                              </span>
                            </label>
                            <input
                              id="epUpload"
                              type="file"
                              accept="image/*"
                              disabled={uploadingImage}
                              onChange={(e) => {
                                handleImageUpload(e.target.files?.[0], (url) =>
                                  setEditProd((prev) =>
                                    prev ? { ...prev, image: url } : prev
                                  )
                                );
                                e.currentTarget.value = "";
                              }}
                            />
                          </div>
                          <div>
                            <label htmlFor="epPreset">
                              Or choose built-in mockup
                            </label>
                            <select
                              id="epPreset"
                              value={
                                MOCKUP_PRESETS.some(
                                  ([u]) => u === (editProd.image || "")
                                )
                                  ? editProd.image || ""
                                  : ""
                              }
                              onChange={(e) => {
                                if (e.target.value) {
                                  setEditProd({
                                    ...editProd,
                                    image: e.target.value,
                                  });
                                }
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
                        </div>

                        {editProd.image ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={
                                editProd.image.startsWith("/images/")
                                  ? `${BASE_PATH}${editProd.image}`
                                  : editProd.image
                              }
                              alt="Preview"
                              style={{
                                width: "64px",
                                height: "64px",
                                objectFit: "contain",
                                border: "1px solid var(--line)",
                                borderRadius: "8px",
                                background: "#fff",
                                padding: "4px",
                              }}
                            />
                            <button
                              type="button"
                              className="btn btn-o btn-sm"
                              onClick={() =>
                                setEditProd({ ...editProd, image: "" })
                              }
                            >
                              Clear image
                            </button>
                          </div>
                        ) : null}

                        <div>
                          <label htmlFor="epDesc">Description</label>
                          <textarea
                            id="epDesc"
                            rows={3}
                            value={editProd.description}
                            onChange={(e) =>
                              setEditProd({
                                ...editProd,
                                description: e.target.value,
                              })
                            }
                          />
                        </div>

                        <label className="check">
                          <input
                            type="checkbox"
                            checked={editProd.enabled}
                            onChange={(e) =>
                              setEditProd({
                                ...editProd,
                                enabled: e.target.checked,
                              })
                            }
                          />{" "}
                          <span>Active</span>
                        </label>

                        <div>
                          <button
                            className="btn btn-p"
                            type="submit"
                            disabled={saving}
                          >
                            Save changes
                          </button>
                        </div>
                      </form>
                    ) : (
                      <p className="muted" style={{ margin: 0 }}>
                        Select a product from the left list to edit it.
                      </p>
                    )}
                  </div>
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
                </div>

                <div className="bfilter">
                  <div className="chips">
                    <button
                      type="button"
                      aria-pressed={manageCatFilter === "all"}
                      onClick={() => setManageCatFilter("all")}
                    >
                      All Categories
                    </button>
                    {(data.categories || []).map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        aria-pressed={manageCatFilter === c.slug}
                        onClick={() => setManageCatFilter(c.slug)}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                  <input
                    type="search"
                    placeholder="Search product, SKU, brand..."
                    value={manageSearch}
                    onChange={(e) => setManageSearch(e.target.value)}
                    style={{ width: "260px", padding: "9px 14px" }}
                  />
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
                              <b>{p.name}</b>
                              {p.krName ? (
                                <div
                                  className="kr muted"
                                  style={{ fontSize: ".82rem" }}
                                >
                                  {p.krName}
                                </div>
                              ) : null}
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
                              <div style={{ display: "flex", gap: "8px" }}>
                                <button
                                  type="button"
                                  className="btn btn-o btn-sm"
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
                                  {p.enabled ? "Disable" : "Enable"}
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ink btn-sm"
                                  disabled={saving}
                                  onClick={() => {
                                    patchStore(
                                      { action: "delete_product", id: p.id },
                                      "Product deleted."
                                    );
                                    if (editProd?.id === p.id) {
                                      setEditProd(null);
                                    }
                                  }}
                                >
                                  Delete
                                </button>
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

            {tab === "products-categories" && (
              <section>
                <div className="adm-head">
                  <div>
                    <span className="eyebrow">Product Management</span>
                    <h2>Product Categories</h2>
                  </div>
                  {catEditingId ? (
                    <button
                      type="button"
                      className="btn btn-o btn-sm"
                      onClick={resetCategoryForm}
                    >
                      + New category
                    </button>
                  ) : null}
                </div>

                <div className="adm-split">
                  <div className="card" style={{ padding: 0, overflow: "auto" }}>
                    {(data.categories || []).length === 0 ? (
                      <div style={{ padding: "36px", textAlign: "center" }}>
                        <p className="muted" style={{ margin: 0 }}>
                          No categories yet. Create one on the right.
                        </p>
                      </div>
                    ) : (
                      <table className="adm-table">
                        <thead>
                          <tr>
                            <th>Category</th>
                            <th>Slug</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(data.categories || []).map((c) => (
                            <tr
                              key={c.id}
                              className={
                                catEditingId === c.id ? "selected" : undefined
                              }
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
                              <td style={{ fontSize: ".86rem" }}>{c.slug}</td>
                              <td>
                                <span
                                  className={`adm-pill ${c.enabled ? "st-replied" : "st-archived"}`}
                                >
                                  {c.enabled ? "Active" : "Disabled"}
                                </span>
                              </td>
                              <td>
                                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                                  <button
                                    type="button"
                                    className="btn btn-o btn-sm"
                                    onClick={() => loadCategoryForEdit(c)}
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-o btn-sm"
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
                                    {c.enabled ? "Disable" : "Enable"}
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-ink btn-sm"
                                    disabled={saving}
                                    onClick={() => {
                                      patchStore(
                                        { action: "delete_category", id: c.id },
                                        "Category deleted."
                                      );
                                      if (catEditingId === c.id) {
                                        resetCategoryForm();
                                      }
                                    }}
                                  >
                                    Delete
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>

                  <form className="card fs" onSubmit={handleSaveCategory}>
                    <h3 style={{ margin: 0 }}>
                      {catEditingId ? "Edit Category" : "Create Category"}
                    </h3>
                    <div className="f2">
                      <div>
                        <label htmlFor="catName">Category name</label>
                        <input
                          id="catName"
                          required
                          value={catName}
                          onChange={(e) => setCatName(e.target.value)}
                          placeholder="e.g. Korean Home & Lifestyle"
                        />
                      </div>
                      <div>
                        <label htmlFor="catKr">
                          Korean label <span className="hint">(optional)</span>
                        </label>
                        <input
                          id="catKr"
                          value={catKr}
                          onChange={(e) => setCatKr(e.target.value)}
                          placeholder="e.g. 리빙"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="catSlug">
                        Slug <span className="hint">(auto-generated if empty)</span>
                      </label>
                      <input
                        id="catSlug"
                        value={catSlug}
                        onChange={(e) => setCatSlug(e.target.value)}
                        placeholder="e.g. home-lifestyle"
                      />
                    </div>
                    <div>
                      <label htmlFor="catLead">Lead summary</label>
                      <textarea
                        id="catLead"
                        rows={2}
                        value={catLead}
                        onChange={(e) => setCatLead(e.target.value)}
                        placeholder="Short description of this category..."
                      />
                    </div>
                    <div>
                      <label htmlFor="catIntro">
                        Intro <span className="hint">(optional)</span>
                      </label>
                      <textarea
                        id="catIntro"
                        rows={2}
                        value={catIntro}
                        onChange={(e) => setCatIntro(e.target.value)}
                      />
                    </div>
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={catEnabled}
                        onChange={(e) => setCatEnabled(e.target.checked)}
                      />{" "}
                      <span>Active</span>
                    </label>
                    <div>
                      <button
                        className="btn btn-p"
                        type="submit"
                        disabled={saving}
                      >
                        {catEditingId ? "Update category" : "Create category"}
                      </button>
                    </div>
                  </form>
                </div>
              </section>
            )}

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
                  style={{ maxWidth: "760px" }}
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
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={cfg.directToConsumer}
                      onChange={(e) =>
                        setCfg({ ...cfg, directToConsumer: e.target.checked })
                      }
                    />{" "}
                    <span>
                      Enable direct-to-consumer messaging on Where to Buy
                    </span>
                  </label>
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
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
