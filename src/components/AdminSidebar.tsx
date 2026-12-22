"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Folder,
  FolderOpen,
  Package,
  PlusCircle,
  Pencil,
  Ban,
  Tags,
  Trash2,
  FolderInput,
  PackageCheck,
  Newspaper,
  Settings,
  LogOut,
  ChevronRight,
  ChevronDown,
  X,
} from "lucide-react";
import { BrandMark } from "./Icons";

export type AdminTab =
  | "dashboard"
  | "forms"
  | "leads"
  | "products-all"
  | "products-add"
  | "products-edit"
  | "products-manage"
  | "products-assign"
  | "categories-all"
  | "categories-create"
  | "categories-edit"
  | "categories-delete"
  | "categories-assign"
  | "blogs"
  | "settings";

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  onLogout: () => void;
  mobileOpen: boolean;
  onClose: () => void;
  counts: {
    forms: number;
    leads: number;
    newLeads: number;
    products: number;
    categories: number;
  };
}

export function AdminSidebar({
  activeTab,
  setActiveTab,
  onLogout,
  mobileOpen,
  onClose,
  counts,
}: AdminSidebarProps) {
  const [productFolderOpen, setProductFolderOpen] = useState(false);
  const [categoryFolderOpen, setCategoryFolderOpen] = useState(false);
  const isProductTab = activeTab.startsWith("products-");
  const isCategoryTab = activeTab.startsWith("categories-");

  const primaryItems: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    {
      id: "forms",
      label: "Forms",
      icon: ClipboardList,
      badge: counts.forms || undefined,
    },
    {
      id: "leads",
      label: "Leads",
      icon: Users,
      badge: counts.newLeads || counts.leads || undefined,
    },
  ];

  const productSubItems: {
    id: AdminTab;
    label: string;
    icon: typeof PlusCircle;
  }[] = [
    { id: "products-all", label: "All Products", icon: Package },
    { id: "products-add", label: "Add Product", icon: PlusCircle },
    { id: "products-edit", label: "Edit Product", icon: Pencil },
    { id: "products-assign", label: "Assign Category", icon: FolderInput },
    { id: "products-manage", label: "Disable or Delete", icon: Ban },
  ];

  const categorySubItems: {
    id: AdminTab;
    label: string;
    icon: typeof Tags;
  }[] = [
    { id: "categories-all", label: "All Categories", icon: Tags },
    { id: "categories-create", label: "Create Category", icon: PlusCircle },
    { id: "categories-edit", label: "Edit Categories", icon: Pencil },
    { id: "categories-assign", label: "Assign Products", icon: PackageCheck },
    { id: "categories-delete", label: "Delete Categories", icon: Trash2 },
  ];

  return (
    <>
      {mobileOpen ? (
        <div
          className="adm-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`adm-sidebar${mobileOpen ? " open" : ""}`}
        aria-label="Admin navigation"
      >
        <div className="adm-sb-top">
          <Link className="adm-sb-brand" href="/">
            <BrandMark size={38} />
            <div>
              <b>M5C Logistics</b>
              <small>Admin Portal</small>
            </div>
          </Link>

          <button
            type="button"
            className="adm-sb-close"
            onClick={onClose}
            aria-label="Close admin menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="adm-sb-body">
          <div className="adm-sb-label">Menu</div>
          <nav className="adm-sb-nav">
            {primaryItems.map((item) => {
              const NavIcon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`adm-sb-item${isActive ? " active" : ""}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose();
                  }}
                >
                  <span className="adm-sb-item-l">
                    <NavIcon size={18} className="adm-sb-ic" />
                    <span>{item.label}</span>
                  </span>
                  <span className="adm-sb-item-r">
                    {item.badge !== undefined ? (
                      <span className="adm-sb-count">{item.badge}</span>
                    ) : null}
                    <ChevronRight size={14} className="adm-sb-chev" />
                  </span>
                </button>
              );
            })}

            <div className="adm-sb-folder">
              <button
                type="button"
                className={`adm-sb-item${isProductTab ? " folder-active" : ""}`}
                aria-expanded={productFolderOpen}
                onClick={() => setProductFolderOpen((prev) => !prev)}
              >
                <span className="adm-sb-item-l">
                  {productFolderOpen ? (
                    <FolderOpen size={18} className="adm-sb-ic" />
                  ) : (
                    <Folder size={18} className="adm-sb-ic" />
                  )}
                  <span>Product Management</span>
                </span>
                <span className="adm-sb-item-r">
                  {counts.products > 0 ? (
                    <span className="adm-sb-count">{counts.products}</span>
                  ) : null}
                  <ChevronDown
                    size={15}
                    className={`adm-sb-fchev${productFolderOpen ? " open" : ""}`}
                  />
                </span>
              </button>

              {productFolderOpen ? (
                <div className="adm-sb-sub">
                  {productSubItems.map((sub) => {
                    const SubIcon = sub.icon;
                    const isActive = activeTab === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        className={`adm-sb-subitem${isActive ? " active" : ""}`}
                        onClick={() => {
                          setActiveTab(sub.id);
                          onClose();
                        }}
                      >
                        <SubIcon size={15} className="adm-sb-ic" />
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="adm-sb-folder">
              <button
                type="button"
                className={`adm-sb-item${isCategoryTab ? " folder-active" : ""}`}
                aria-expanded={categoryFolderOpen}
                onClick={() => setCategoryFolderOpen((prev) => !prev)}
              >
                <span className="adm-sb-item-l">
                  {categoryFolderOpen ? (
                    <FolderOpen size={18} className="adm-sb-ic" />
                  ) : (
                    <Folder size={18} className="adm-sb-ic" />
                  )}
                  <span>Categories</span>
                </span>
                <span className="adm-sb-item-r">
                  {counts.categories > 0 ? (
                    <span className="adm-sb-count">{counts.categories}</span>
                  ) : null}
                  <ChevronDown
                    size={15}
                    className={`adm-sb-fchev${categoryFolderOpen ? " open" : ""}`}
                  />
                </span>
              </button>

              {categoryFolderOpen ? (
                <div className="adm-sb-sub">
                  {categorySubItems.map((sub) => {
                    const SubIcon = sub.icon;
                    const isActive = activeTab === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        className={`adm-sb-subitem${isActive ? " active" : ""}`}
                        onClick={() => {
                          setActiveTab(sub.id);
                          onClose();
                        }}
                      >
                        <SubIcon size={15} className="adm-sb-ic" />
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <button
              type="button"
              className={`adm-sb-item${activeTab === "blogs" ? " active" : ""}`}
              onClick={() => {
                setActiveTab("blogs");
                onClose();
              }}
            >
              <span className="adm-sb-item-l">
                <Newspaper size={18} className="adm-sb-ic" />
                <span>Blogs</span>
              </span>
              <span className="adm-sb-item-r">
                <ChevronRight size={14} className="adm-sb-chev" />
              </span>
            </button>
          </nav>
        </div>

        <div className="adm-sb-foot">
          <button
            type="button"
            className={`adm-sb-item${activeTab === "settings" ? " active" : ""}`}
            style={{ marginBottom: "10px" }}
            onClick={() => {
              setActiveTab("settings");
              onClose();
            }}
          >
            <span className="adm-sb-item-l">
              <Settings size={18} className="adm-sb-ic" />
              <span>Settings</span>
            </span>
            <ChevronRight size={14} className="adm-sb-chev" />
          </button>

          <button
            type="button"
            className="adm-sb-logout"
            onClick={onLogout}
          >
            <LogOut size={15} />
            <span>Terminate Session (Logout)</span>
          </button>
        </div>
      </aside>
    </>
  );
}
