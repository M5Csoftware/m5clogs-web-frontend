import type { Metadata } from "next";
import { PageHero } from "@/components/SharedBlocks";

export const metadata: Metadata = {
  title: "Terms of Use | M5C Logistics",
  description: "Website terms of use for M5C Logistics.",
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
        img="above-footer-air-freight"
        ctas={false}
      />
      <section className="pad-s">
        <div className="wrap" style={{ maxWidth: "780px" }}>
          <p>
            Website terms of use for M 5 Continent Logistics Solution Pvt Ltd
            are published here.
          </p>
        </div>
      </section>
    </>
  );
}
