"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATS, type CategoryKey } from "@/lib/catalog";
import { BrandLogo, Icon } from "./Icons";

interface NavSub {
  slug: string;
  name: string;
}

interface NavCat {
  slug: string;
  name: string;
  kr?: string;
  subs: NavSub[];
}

const STATIC_NAV_CATS: NavCat[] = (
  ["skincare-beauty", "food-beverages"] as CategoryKey[]
).map((slug) => ({
  slug,
  name: CATS[slug].name,
  kr: CATS[slug].kr,
  subs: CATS[slug].subs.map((s) => ({ slug: s.slug, name: s.name })),
}));

const NAV_LINKS = [
  { href: "/brands", label: "Our Brands" },
  { href: "/import-distribution", label: "Import & Export" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [navCats, setNavCats] = useState<NavCat[]>(STATIC_NAV_CATS);

  useEffect(() => {
    const apiUrl = (
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
    ).replace(/\/$/, "");
    fetch(`${apiUrl}/api/catalog`)
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            categories?: { slug: string; name: string; kr?: string }[];
            subcategories?: { slug: string; name: string; category: string }[];
          } | null
        ) => {
          if (!data?.categories?.length) return;
          const subs = Array.isArray(data.subcategories)
            ? data.subcategories
            : [];
          setNavCats(
            data.categories.map((c) => ({
              slug: c.slug,
              name: c.name,
              kr: c.kr,
              subs: subs
                .filter((s) => s.category === c.slug)
                .map((s) => ({ slug: s.slug, name: s.name })),
            }))
          );
        }
      )
      .catch(() => {});
  }, []);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  const ddRef = useRef<HTMLDivElement>(null);
  const hoverFlagRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const mnavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) {
      menuCloseRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isDesktopHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover:hover) and (min-width:1181px)").matches;

  const handleMouseEnter = () => {
    if (!isDesktopHover()) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    hoverFlagRef.current = true;
    setTimeout(() => {
      hoverFlagRef.current = false;
    }, 400);
    setMegaOpen(true);
  };

  const handleMouseLeave = () => {
    if (!isDesktopHover()) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 180);
  };

  const handleDdButtonClick = () => {
    if (hoverFlagRef.current) {
      hoverFlagRef.current = false;
      return;
    }
    setMegaOpen((prev) => !prev);
  };

  const handleMnavKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !mnavRef.current) return;
    const focusables = Array.from(
      mnavRef.current.querySelectorAll<HTMLElement>("a,button")
    );
    if (!focusables.length) return;
    if (e.shiftKey && document.activeElement === focusables[0]) {
      e.preventDefault();
      focusables[focusables.length - 1].focus();
    } else if (
      !e.shiftKey &&
      document.activeElement === focusables[focusables.length - 1]
    ) {
      e.preventDefault();
      focusables[0].focus();
    }
  };

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className={`hdr${scrolled ? " sc" : ""}`} id="hdr">
        <div className="bar">
          <Link className="logo" href="/" aria-label="M5C Logistics home">
            <BrandLogo />
          </Link>

          <nav className="nav" aria-label="Main">
            <div
              className={`dd${megaOpen ? " open" : ""}`}
              id="ddP"
              ref={ddRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="megaP"
                onClick={handleDdButtonClick}
              >
                Products
              </button>
              <div className="mega" id="megaP">
                {navCats.map((cat) => (
                  <div className="col" key={cat.slug}>
                    <Link
                      className="big"
                      href={`/products/${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                    >
                      {cat.name.replace("Korean ", "")}{" "}
                      {cat.kr ? (
                        <span
                          className="kr"
                          style={{ fontSize: ".8rem", color: "var(--persimmon)" }}
                        >
                          {cat.kr}
                        </span>
                      ) : null}
                    </Link>
                    {cat.subs.map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/products/${cat.slug}/${sub.slug}`}
                        onClick={() => setMegaOpen(false)}
                      >
                          {sub.name.replace("Korean ", "")}
                        </Link>
                      ))}
                    </div>
                  ))}
                <div className="feat">
                  <span className="kr" style={{ color: "var(--celadon)" }}>
                    도매
                  </span>
                  <h4>Wholesale for Indian businesses</h4>
                  <p>Catalogue, trade pricing and partnership options.</p>
                  <Link
                    className="tl"
                    style={{ color: "var(--celadon)", marginBottom: "6px" }}
                    href="/korean-skincare-wholesale-india"
                    onClick={() => setMegaOpen(false)}
                  >
                    Skincare wholesale <Icon name="arrow" />
                  </Link>
                  <Link
                    className="tl"
                    style={{ color: "var(--celadon)", marginBottom: "18px" }}
                    href="/korean-food-wholesale-india"
                    onClick={() => setMegaOpen(false)}
                  >
                    Food wholesale <Icon name="arrow" />
                  </Link>
                  <Link
                    className="btn btn-p btn-sm"
                    href="/partnerships?type=catalogue&go=form"
                    onClick={() => setMegaOpen(false)}
                  >
                    Get catalogue
                  </Link>
                </div>
              </div>
            </div>

            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hact">
            <Link
              className="btn btn-p btn-sm"
              href="/partnerships?type=catalogue&go=form"
            >
              Wholesale catalogue
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              className="btn btn-ink btn-sm mbtn"
              id="menuBtn"
              aria-expanded={mobileOpen}
              aria-controls="mnav"
              onClick={() => setMobileOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <div
        ref={mnavRef}
        className={`mnav${mobileOpen ? " open" : ""}`}
        id="mnav"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        onKeyDown={handleMnavKeyDown}
      >
        <div className="top">
          <span>
            <Link
              className="logo"
              href="/"
              style={{ color: "var(--ink)" }}
              onClick={() => setMobileOpen(false)}
            >
              <BrandLogo />
            </Link>
          </span>
          <button
            ref={menuCloseRef}
            type="button"
            className="btn btn-ow btn-sm"
            id="menuClose"
            onClick={() => {
              setMobileOpen(false);
              menuBtnRef.current?.focus();
            }}
          >
            Close
          </button>
        </div>
        <nav aria-label="Mobile">
          <Link
            href="/products/skincare-beauty"
            onClick={() => setMobileOpen(false)}
          >
            Skincare &amp; Beauty <small className="kr">뷰티</small>
          </Link>
          <Link
            href="/products/food-beverages"
            onClick={() => setMobileOpen(false)}
          >
            Food &amp; Beverages <small className="kr">식품</small>
          </Link>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="quick">
          <Link
            className="btn btn-p"
            href="/partnerships?type=catalogue&go=form"
            onClick={() => setMobileOpen(false)}
          >
            Wholesale catalogue
          </Link>
        </div>
      </div>
    </>
  );
}
