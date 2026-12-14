import Link from "next/link";
import { PageHero } from "@/components/SharedBlocks";

export default function NotFound() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Not found" }]}
        title="Page not found"
        lead="That page doesn't exist or has moved."
        hg="404"
        ctas={false}
      />
      <section className="pad-s">
        <div className="wrap">
          <Link className="btn btn-p" href="/">
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}
