import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHero, WhatsAppButton } from "@/components/SharedBlocks";
import { CONFIG } from "@/lib/config";
import { BASE_PATH } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact M5C Logistics",
  description:
    "Contact M5C Logistics for wholesale, distribution and brand partnership enquiries.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const sp = await searchParams;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        currentPath="/contact"
        title={
          <>
            Contact <em>us</em>
          </>
        }
        lead="Business enquiries, brand partnerships or product questions. We'd love to hear from you."
        hg="연락"
        ctas={false}
      />

      <section className="pad-s">
        <div className="wrap split">
          <ContactForm defaultTopic={sp.topic} />

          <aside>
            <div className="side">
              <div
                style={{
                  borderRadius: "10px",
                  overflow: "hidden",
                  marginBottom: "16px",
                  aspectRatio: "16 / 10",
                  background: "#F4F4F4",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE_PATH}/images/site/support-agent-1200.webp`}
                  alt="M5C Logistics support team ready to help"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <h3 style={{ color: "var(--ink)", font: "400 1.8rem/1.1 var(--serif)" }}>
                Reach us directly
              </h3>
              <p>
                <b style={{ color: "var(--ink)" }}>Email</b>
                <br />
                {CONFIG.email ? (
                  <a className="s" href={`mailto:${CONFIG.email}`}>
                    {CONFIG.email}
                  </a>
                ) : (
                  <span className="muted">Available via enquiry form</span>
                )}
              </p>
              <p>
                <b style={{ color: "var(--ink)" }}>Phone</b>
                <br />
                {CONFIG.phone ? (
                  <a
                    className="s"
                    href={`tel:${CONFIG.phone.replace(/\s+/g, "")}`}
                  >
                    {CONFIG.phone}
                  </a>
                ) : (
                  <span className="muted">Shared on enquiry</span>
                )}
              </p>
              <p>
                <b style={{ color: "var(--ink)" }}>Office</b>
                <br />
                {CONFIG.address || (
                  <span className="muted">India &amp; South Korea</span>
                )}
              </p>
              <WhatsAppButton className="btn btn-jade">
                Chat on WhatsApp
              </WhatsAppButton>
              <hr />
              <p style={{ margin: "0 0 6px" }}>Business buyer?</p>
              <Link className="s" href="/partnerships?go=form">
                Use the business enquiry form →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
