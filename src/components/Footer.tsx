"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { usePathname } from "next/navigation";
import { BASE_PATH, CONFIG, getWhatsAppHref, trackEvent } from "@/lib/config";
import { POSTS } from "@/lib/insights";
import { BrandLogo, Icon } from "./Icons";
import { ResponsiveImg } from "./ResponsiveImg";

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (pathname.startsWith("/admin")) return null;

  const waHref = getWhatsAppHref();
  const isExternalWa = Boolean(CONFIG.whatsapp);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bad = !/^\S+@\S+\.\S+$/.test(email.trim());
    setInvalid(bad);
    if (bad) {
      inputRef.current?.focus();
      return;
    }
    trackEvent("newsletter_signup");
    fetch(`${BASE_PATH}/api/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "newsletter",
        email: email.trim(),
      }),
    })
      .then((res) => {
        if (res.ok) toast.success("Subscribed! Thanks for joining.");
        else toast.error("Could not subscribe. Please try again.");
      })
      .catch(() => {
        toast.error("Unable to reach server. Please try again.");
      });
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="site" id="footer">
      <div className="wrap">
        <div className="foot-tiles">
          <figure className="ft">
            <ResponsiveImg
              name="24-step3-ship-air"
              alt="Air freight: cargo being loaded onto a cargo plane"
            />
            <figcaption>
              Air freight<span>항공 운송</span>
            </figcaption>
          </figure>
          <figure className="ft">
            <ResponsiveImg
              name="above-footer-air-freight"
              alt="Sea and air freight: cargo plane over a container port with a ship"
            />
            <figcaption>
              Sea + air freight<span>해운 · 항공</span>
            </figcaption>
          </figure>
        </div>

        <div className="topline">
          <h2>
            Korea&apos;s finest,{" "}
            <em style={{ color: "var(--celadon)" }}>India&apos;s</em> shelves.
          </h2>
          <div className="ctas">
            <Link className="btn btn-p" href="/partnerships?go=form">
              Business enquiry <Icon name="arrow" />
            </Link>
            {isExternalWa ? (
              <a
                className="btn btn-ow"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { page: "footer" })}
              >
                <Icon name="wa" /> WhatsApp
              </a>
            ) : (
              <Link
                className="btn btn-ow"
                href={waHref}
                onClick={() => trackEvent("whatsapp_click", { page: "footer" })}
              >
                <Icon name="wa" /> WhatsApp
              </Link>
            )}
          </div>
        </div>

        <div className="cols">
          <div>
            <Link className="logo" href="/" aria-label="M5C Logistics home">
              <BrandLogo />
            </Link>
            <p style={{ marginTop: "16px", fontSize: ".93rem" }}>
              Importing Korean skincare, beauty, food and beverages into India.
            </p>
            <form className="news" id="newsf" noValidate onSubmit={handleSubmit}>
              <label className="sr" htmlFor="nEmail">
                Email for updates
              </label>
              <input
                ref={inputRef}
                id="nEmail"
                type="email"
                placeholder="Email for trade updates"
                required
                className={invalid ? "invalid" : undefined}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (invalid) setInvalid(false);
                }}
              />
              <button className="btn btn-p btn-sm" type="submit">
                Join
              </button>
            </form>
            <p
              id="newsok"
              style={{
                fontSize: ".85rem",
                color: "var(--celadon)",
                marginTop: "8px",
              }}
              aria-live="polite"
            >
              {submitted ? "Thanks, you're on the list." : ""}
            </p>
          </div>

          <div>
            <h4>Products</h4>
            <ul>
              <li>
                <Link href="/products/skincare-beauty">Skincare &amp; Beauty</Link>
              </li>
              <li>
                <Link href="/products/food-beverages">Food &amp; Beverages</Link>
              </li>
              <li>
                <Link href="/korean-skincare-wholesale-india">
                  Skincare wholesale
                </Link>
              </li>
              <li>
                <Link href="/korean-food-wholesale-india">Food wholesale</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Business</h4>
            <ul>
              <li>
                <Link href="/partnerships">Partnerships</Link>
              </li>
              <li>
                <Link href="/partnerships?type=catalogue&go=form">
                  Wholesale catalogue
                </Link>
              </li>
              <li>
                <Link href="/partnerships?type=distributor&go=form">
                  Become a distributor
                </Link>
              </li>
              <li>
                <Link href="/partnerships?type=brand&go=form">
                  For Korean brands
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/import-distribution">Import &amp; export</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              {CONFIG.email ? (
                <li>
                  <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
                </li>
              ) : null}
              {CONFIG.phone ? (
                <li>
                  <a href={`tel:${CONFIG.phone.replace(/\s+/g, "")}`}>
                    {CONFIG.phone}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h4>Insights</h4>
            <ul>
              {POSTS.slice(0, 3).map((post) => (
                <li key={post.slug}>
                  <Link href={`/insights/${post.slug}`}>
                    {post.title.split(":")[0]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/insights"
                  style={{ color: "var(--ink)", fontWeight: 700 }}
                >
                  All articles
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="bigword" aria-hidden="true">
          한국 <em>→</em> India
        </p>

        <div className="legal">
          <span>
            © {new Date().getFullYear()} M 5 Continent Logistics Solution Pvt
            Ltd. All rights reserved.
          </span>
          <span>
            <Link href="/privacy">Privacy</Link> &nbsp;·&nbsp;{" "}
            <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
