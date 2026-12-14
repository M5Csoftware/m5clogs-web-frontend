import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { CtaBand, PageHero } from "@/components/SharedBlocks";
import { CAPABILITIES, PROCESS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Korea to India Import & Export | M5C Logs.in",
  description:
    "How M5C Logs.in sources, procures and imports Korean products into India, and exports from India.",
  alternates: { canonical: "/import-distribution" },
};

export default function ImportDistributionPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Import & Export" }]}
        currentPath="/import-distribution"
        title={
          <>
            Import &amp; <em>export</em>
          </>
        }
        lead="How we source, procure and import Korean products into India, export from India, and the part M5C Logs plays at each stage."
        hg="수입"
      />

      <section className="pad-s">
        <div className="wrap split">
          <div>
            <p className="muted" style={{ fontSize: ".92rem" }}>
              Capabilities marked <span className="confirm">[confirm]</span> are
              being finalised and will be verified before launch.
            </p>

            {CAPABILITIES.map((cap, i) => (
              <div
                key={cap.title}
                className="subblock"
                style={{
                  gridTemplateColumns: "70px 1fr",
                  gap: "24px",
                  padding: "34px 0",
                }}
              >
                <span
                  className="ic"
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "20px",
                    background: "var(--celadon-l)",
                    color: "var(--jade)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Icon name={cap.icon} width={30} height={30} />
                </span>
                <div>
                  <span className="k">0{i + 1}</span>
                  <h2 style={{ fontSize: "2rem" }}>{cap.title}</h2>
                  <p style={{ margin: 0 }}>
                    {cap.desc}
                    {cap.confirm ? (
                      <>
                        {" "}
                        <span className="confirm">[confirm]</span>.
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            ))}

            <h2 style={{ marginTop: "50px", fontSize: "2.4rem" }}>
              The journey
            </h2>
            <ol className="steps">
              {PROCESS.map((stage) => (
                <li key={stage.title}>
                  <b>
                    {stage.title}{" "}
                    <span
                      className="kr"
                      style={{
                        fontSize: ".85rem",
                        color: "var(--persimmon)",
                        marginLeft: "6px",
                      }}
                    >
                      {stage.where}
                    </span>
                  </b>
                  <span>
                    {stage.desc}
                    {stage.confirm ? (
                      <>
                        {" "}
                        <span className="confirm">[confirm]</span>.
                      </>
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <aside>
            <div className="side">
              <h3 style={{ color: "#fff", font: "400 1.8rem/1.1 var(--serif)" }}>
                Start an order
              </h3>
              <p>
                Tell us what you need from Korea, or what you want to export,
                and we&apos;ll take it from there.
              </p>
              <Link className="btn btn-p" href="/partnerships?go=form">
                Business enquiry
              </Link>
              <hr />
              <Link
                className="s"
                href="/insights/questions-to-ask-korean-product-importer"
              >
                Questions to ask an importer →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
