"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { BASE_PATH, CONFIG, trackEvent } from "@/lib/config";
import { Icon } from "./Icons";

const TOPICS = [
  "Wholesale or distribution",
  "Brand partnership",
  "Product availability",
  "Media or other",
];

export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(
    defaultTopic === "other" ? "Product availability" : TOPICS[0]
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      name: !name.trim(),
      email: !email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim()),
      message: !message.trim(),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      const firstId = nextErrors.name
        ? "cName"
        : nextErrors.email
          ? "cEmail"
          : "cMsg";
      document.getElementById(firstId)?.focus();
      return;
    }
    trackEvent("form_submit", { form: "contact" });
    fetch(`${BASE_PATH}/api/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "contact",
        name,
        company,
        email,
        phone,
        topic,
        message,
      }),
    })
      .then((res) => {
        if (res.ok) toast.success("Message sent! We'll reply shortly.");
        else toast.error("Could not send message. Please try again.");
      })
      .catch(() => {
        toast.error("Unable to reach server. Please try again.");
      });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card" id="cf">
        <div className="ok-box">
          <h3>Message sent</h3>
          <p style={{ margin: 0 }}>
            Thank you. We&apos;ll reply {CONFIG.responseTime}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="card" id="cf" noValidate onSubmit={handleSubmit}>
      <div className="fs">
        <div className="f2">
          <div>
            <label htmlFor="cName">Name</label>
            <input
              id="cName"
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
            <label htmlFor="cCo">
              Company <span className="hint">(optional)</span>
            </label>
            <input
              id="cCo"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>
        </div>

        <div className="f2">
          <div>
            <label htmlFor="cEmail">Email</label>
            <input
              id="cEmail"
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
            <label htmlFor="cPhone">Phone / WhatsApp</label>
            <input
              id="cPhone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="cTopic">Enquiry category</label>
          <select
            id="cTopic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cMsg">Message</label>
          <textarea
            id="cMsg"
            rows={5}
            required
            className={errors.message ? "invalid" : undefined}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((p) => ({ ...p, message: false }));
            }}
          />
          <p className="err">Add a message.</p>
        </div>

        <button className="btn btn-p" type="submit">
          Send message <Icon name="arrow" />
        </button>
      </div>
    </form>
  );
}
