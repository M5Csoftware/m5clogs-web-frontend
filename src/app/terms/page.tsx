import type { Metadata } from "next";
import { PageHero } from "@/components/SharedBlocks";

export const metadata: Metadata = {
  title: "Terms of Use | M5C Logs.in",
  description: "Website terms of use for M5C Logs.in.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Terms of use" }]}
        currentPath="/terms"
        title="Terms of use"
        hg="약관"
        ctas={false}
      />
      <section className="pad-s">
        <div className="wrap" style={{ maxWidth: "780px" }}>
          <p>
            <span className="confirm">
              Website terms of use go here. Legal review required.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
