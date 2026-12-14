import type { Metadata } from "next";
import { PageHero } from "@/components/SharedBlocks";

export const metadata: Metadata = {
  title: "Privacy Policy | M5C Logs.in",
  description: "Privacy policy for M5C Logs.in.",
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
        ctas={false}
      />
      <section className="pad-s">
        <div className="wrap" style={{ maxWidth: "780px" }}>
          <p>
            <span className="confirm">
              Privacy policy (Digital Personal Data Protection Act, 2023) and
              cookie notice go here. Legal review required.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
