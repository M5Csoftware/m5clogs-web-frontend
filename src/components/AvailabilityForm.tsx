"use client";

import { useState } from "react";
import { BASE_PATH, trackEvent } from "@/lib/config";

export function AvailabilityForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [prod, setProd] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      name: !name.trim(),
      email: !email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim()),
      city: !city.trim(),
      prod: !prod.trim(),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      const firstId = nextErrors.name
        ? "aName"
        : nextErrors.email
          ? "aEmail"
          : nextErrors.city
            ? "aCity"
            : "aProd";
      document.getElementById(firstId)?.focus();
      return;
    }
    trackEvent("form_submit", { form: "availability" });
    fetch(`${BASE_PATH}/api/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "availability",
        name,
        email,
        city,
        product: prod,
      }),
    }).catch(() => {});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card" id="availf" style={{ position: "sticky", top: "104px" }}>
        <div className="ok-box">
          <h3>Thanks, we&apos;ll be in touch</h3>
          <p style={{ margin: 0 }}>
            We&apos;ll let you know where {prod || "it"} is available near you.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="card"
      id="availf"
      noValidate
      style={{ position: "sticky", top: "104px" }}
      onSubmit={handleSubmit}
    >
      <h3 style={{ font: "400 1.8rem/1.1 var(--serif)" }}>
        Ask about a product
      </h3>
      <p className="muted" style={{ fontSize: ".92rem" }}>
        Tell us what you&apos;re looking for and your city. We&apos;ll tell you
        where it&apos;s available.
      </p>
      <div className="fs">
        <div>
          <label htmlFor="aName">Name</label>
          <input
            id="aName"
            required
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
          <label htmlFor="aEmail">Email</label>
          <input
            id="aEmail"
            type="email"
            required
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
          <label htmlFor="aCity">City</label>
          <input
            id="aCity"
            required
            className={errors.city ? "invalid" : undefined}
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              if (errors.city) setErrors((p) => ({ ...p, city: false }));
            }}
          />
          <p className="err">Enter your city.</p>
        </div>
        <div>
          <label htmlFor="aProd">Product</label>
          <input
            id="aProd"
            required
            placeholder="e.g. Korean sunscreen"
            className={errors.prod ? "invalid" : undefined}
            value={prod}
            onChange={(e) => {
              setProd(e.target.value);
              if (errors.prod) setErrors((p) => ({ ...p, prod: false }));
            }}
          />
          <p className="err">Tell us the product.</p>
        </div>
        <button className="btn btn-p" type="submit">
          Ask availability
        </button>
      </div>
    </form>
  );
}
