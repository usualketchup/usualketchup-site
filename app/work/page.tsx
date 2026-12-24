import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/CaseStudyCard";
import { caseStudies, featured } from "@/content";

const description =
  "Four case studies in freight analytics, product operations, SQL and quality assurance, and workflow design, with each claim labeled by how it was verified.";

export const metadata: Metadata = {
  title: "Case studies",
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: "Case studies · Ujwal Kashyap", description, url: "/work" },
};

// Which case study to open first for each role.
const guide = [
  ["Implementation and technical onboarding", ["venture-odyssey", "freight-operations-analytics"]],
  ["Business operations", ["ai-assisted-workflows", "freight-operations-analytics"]],
  ["Product operations", ["venture-odyssey", "maelstrom"]],
  ["Business systems and data analysis", ["freight-operations-analytics", "maelstrom"]],
  ["Logistics and TMS", ["freight-operations-analytics"]],
  ["Early-stage startups", ["venture-odyssey", "maelstrom"]],
] as const;

export default function Work() {
  return (
    <div className="wrap">
      <Nav current="work" />
      <main id="main">
        <header className="page-head">
          <h1>Case studies</h1>
          <p>Each one covers the problem, the approach, the evidence and the limits. Every claim is labeled as verified, self-reported, illustrative or in progress.</p>
        </header>
        <section className="section" style={{ paddingBottom: 96 }} aria-label="All case studies">
          <div className="cards two">{caseStudies.map((c) => <CaseStudyCard key={c.slug} study={c} />)}</div>
        </section>
        <section className="section">
          <div className="section-head"><h2>Start with your role</h2></div>
          <div>
            {guide.map(([role, slugs]) => (
              <div className="kv" key={role} style={{ flexWrap: "wrap" }}>
                <span>{role}</span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
                  {slugs.map((slug) => (
                    <Link key={slug} href={`/work/${slug}`} className="accent">{caseStudies.find((c) => c.slug === slug)?.name}</Link>
                  ))}
                </span>
              </div>
            ))}
          </div>
          {featured.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="also">
              <span>Personal project: <b>{p.name}</b></span>
              <span>{p.summary}</span>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
