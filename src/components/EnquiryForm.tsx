"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { ENQ_TYPES } from "@/lib/catalog";
import { BASE_PATH, CONFIG, trackEvent } from "@/lib/config";
import { Icon } from "./Icons";

const BIZ_TYPES = [
  "Retailer",
  "Wholesaler",
  "Distributor",
  "Beauty retailer",
  "Skincare clinic / salon",
  "Supermarket",
  "Food retailer",
  "E-commerce seller",
  "Korean manufacturer / brand",
  "Other",
];

const CAT_OPTIONS = [
  "Skincare & beauty",
  "Food & snacks",
  "Beverages",
  "Other products",
];

export function EnquiryForm({
  defaultType = "catalogue",
  compact = false,
  preselectedCat,
}: {
  defaultType?: string;
  compact?: boolean;
  preselectedCat?: string;
}) {
  const validDefaultType = ENQ_TYPES.some(([v]) => v === defaultType)
    ? defaultType
    : "catalogue";

  const [etype, setEtype] = useState(validDefaultType);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bizType, setBizType] = useState("");
  const [city, setCity] = useState("");
  const [cats, setCats] = useState<string[]>(() => {
    if (!preselectedCat) return [];
    const initial: string[] = [];
    if (/Skincare/i.test(preselectedCat)) initial.push("Skincare & beauty");
    if (/Food/i.test(preselectedCat)) initial.push("Food & snacks");
    return initial;
  });
  const [msg, setMsg] = useState(
    preselectedCat && !/Korean/i.test(preselectedCat)
      ? `Interested in: ${preselectedCat}`
      : ""
  );
  const [agree, setAgree] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const toggleCat = (val: string) => {
    setCats((prev) =>
      prev.includes(val) ? prev.filter((c) => c !== val) : [...prev, val]
    );
    if (errors.cats) setErrors((prev) => ({ ...prev, cats: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {
      name: !name.trim(),
      company: !company.trim(),
      email: !email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim()),
      phone: !phone.trim() || phone.replace(/\D/g, "").length < 10,
      bizType: !bizType.trim(),
      city: !city.trim(),
      cats: cats.length === 0,
      agree: !agree,
    };

    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      const firstId = nextErrors.name
        ? "eName"
        : nextErrors.company
          ? "eCo"
          : nextErrors.email
            ? "eEmail"
            : nextErrors.phone
              ? "ePhone"
              : nextErrors.bizType
                ? "eBiz"
                : nextErrors.city
                  ? "eCity"
                  : nextErrors.agree
                    ? "eOk"
                    : undefined;
      if (firstId) document.getElementById(firstId)?.focus();
      return;
    }

    if (honeypot) return;

    trackEvent("generate_lead", {
      enquiry_type: etype,
      business_type: bizType,
    });
    fetch(`${BASE_PATH}/api/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "enquiry",
        name,
        company,
        email,
        phone,
        enquiryType: etype,
        businessType: bizType,
        city,
        categories: cats,
        message: msg,
      }),
    })
      .then((res) => {
        if (res.ok) toast.success("Enquiry submitted! Our team will reach out.");
        else toast.error("Could not submit enquiry. Please try again.");
      })
      .catch(() => {
        toast.error("Unable to reach server. Please try again.");
      });
    setSubmitted(true);
  };

  if (submitted) {
    const typeLabel =
      ENQ_TYPES.find(([v]) => v === etype)?.[1].toLowerCase() || "business";
    return (
      <div className="card" id="enq">
        <div className="ok-box">
          <h3>Thank you, {name}.</h3>
          <p style={{ margin: 0 }}>
            Your {typeLabel} enquiry for {company} has been received. We&apos;ll
            reply {CONFIG.responseTime}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="card"
      id="enq"
      noValidate
      style={compact ? { position: "sticky", top: "104px" } : undefined}
      onSubmit={handleSubmit}
    >
      <h3
        style={{
          font: "400 2rem/1.1 var(--serif)",
          marginBottom: "6px",
        }}
      >
        {compact ? "Wholesale enquiry" : "Business enquiry"}
      </h3>
      <p className="muted" style={{ fontSize: ".92rem" }}>
        We reply {CONFIG.responseTime}.
      </p>

      <div className="fs">
        <div>
          <label>Enquiry type</label>
          <div className="seg" role="radiogroup">
            {ENQ_TYPES.map(([v, l]) => (
              <label key={v}>
                <input
                  type="radio"
                  name="etype"
                  value={v}
                  checked={etype === v}
                  onChange={() => setEtype(v)}
                />{" "}
                {l}
              </label>
            ))}
          </div>
        </div>

        <div className="f2">
          <div>
            <label htmlFor="eName">Your name</label>
            <input
              id="eName"
              required
              autoComplete="name"
              className={errors.name ? "invalid" : undefined}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: false }));
              }}
            />
            <p className="err">Enter your name.</p>
          </div>
          <div>
            <label htmlFor="eCo">Company</label>
            <input
              id="eCo"
              required
              autoComplete="organization"
              className={errors.company ? "invalid" : undefined}
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                if (errors.company)
                  setErrors((p) => ({ ...p, company: false }));
              }}
            />
            <p className="err">Enter your company name.</p>
          </div>
        </div>

        <div className="f2">
          <div>
            <label htmlFor="eEmail">Business email</label>
            <input
              id="eEmail"
              type="email"
              required
              autoComplete="email"
              className={errors.email ? "invalid" : undefined}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: false }));
              }}
            />
            <p className="err">Enter a valid email.</p>
          </div>
          <div>
            <label htmlFor="ePhone">Phone / WhatsApp</label>
            <input
              id="ePhone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91"
              className={errors.phone ? "invalid" : undefined}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: false }));
              }}
            />
            <p className="err">Enter a valid phone number.</p>
          </div>
        </div>

        <div className="f2">
          <div>
            <label htmlFor="eBiz" id="eBizL">
              Business type
            </label>
            <select
              id="eBiz"
              required
              className={errors.bizType ? "invalid" : undefined}
              value={bizType}
              onChange={(e) => {
                setBizType(e.target.value);
                if (errors.bizType)
                  setErrors((p) => ({ ...p, bizType: false }));
              }}
            >
              <option value="">Select</option>
              {BIZ_TYPES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <p className="err">Choose a business type.</p>
          </div>
          <div>
            <label htmlFor="eCity" id="eCityL">
              City, state
            </label>
            <input
              id="eCity"
              required
              placeholder="e.g. Pune, Maharashtra"
              className={errors.city ? "invalid" : undefined}
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (errors.city) setErrors((p) => ({ ...p, city: false }));
              }}
            />
            <p className="err">Enter your location.</p>
          </div>
        </div>

        <div>
          <label>Categories of interest</label>
          <div className="seg">
            {CAT_OPTIONS.map((opt) => (
              <label key={opt}>
                <input
                  type="checkbox"
                  name="ecat"
                  value={opt}
                  checked={cats.includes(opt)}
                  onChange={() => toggleCat(opt)}
                />{" "}
                {opt}
              </label>
            ))}
          </div>
          <p
            className={`err${errors.cats ? " show" : ""}`}
            id="ecatErr"
          >
            Choose at least one category.
          </p>
        </div>

        <div>
          <label htmlFor="eMsg">
            Details <span className="hint">(optional)</span>
          </label>
          <textarea
            id="eMsg"
            rows={3}
            placeholder="Products, volumes, stores, timelines"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
        </div>

        <label className="check">
          <input
            type="checkbox"
            id="eOk"
            checked={agree}
            onChange={(e) => {
              setAgree(e.target.checked);
              if (errors.agree) setErrors((p) => ({ ...p, agree: false }));
            }}
          />{" "}
          <span>
            M5C Logs may contact me about this enquiry.{" "}
            <Link href="/privacy">Privacy policy</Link>
          </span>
        </label>
        <p
          className={`err${errors.agree ? " show" : ""}`}
          id="eOkErr"
        >
          Please agree so we can reply.
        </p>

        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          style={{ position: "absolute", left: "-9999px" }}
          aria-hidden="true"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />

        <button className="btn btn-p" type="submit">
          Send enquiry <Icon name="arrow" />
        </button>
      </div>
    </form>
  );
}
