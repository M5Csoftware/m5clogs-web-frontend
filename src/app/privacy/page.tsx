import type { Metadata } from "next";
import { PageHero } from "@/components/SharedBlocks";

export const metadata: Metadata = {
  title: "Privacy Policy | M5C Logistics",
  description: "Privacy policy for M5C Logistics.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Privacy policy" }]}
        currentPath="/privacy"
        title="Privacy policy"
        hg="정책"
        img="above-footer-air-freight"
        ctas={false}
      />
      <section className="pad-s">
        <div className="wrap" style={{ maxWidth: "780px" }}>
          <p>
            Privacy policy (Digital Personal Data Protection Act, 2023) and
            cookie notice details for M 5 Continent Logistics Solution Pvt Ltd
            are published here.
          </p>
        </div>
      </section>
    </>
  );
}
