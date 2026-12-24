import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/CaseStudyCard";
import site from "@/content/site.json";
import { audiences, getCaseStudy, getCompetency } from "@/content";

// One page for each entry in content/audiences.json. Any other path is a 404.
export const dynamicParams = false;

type Props = { params: Promise<{ audience: string }> };

export function generateStaticParams() {
  return audiences.map((a) => ({ audience: a.slug }));
}

const find = async (params: Props["params"]) => {
  const { audience } = await params;
  return audiences.find((a) => a.slug === audience)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await find(params);
  const url = `/${a.slug}`;
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: url },
    openGraph: { title: `${a.title} · ${site.name}`, description: a.description, url },
  };
}

export default async function AudiencePage({ params }: Props) {
  const a = await find(params);
  const resumes = a.resumes.map((id) => site.resumes.find((r) => r.id === id)!);
  return (
    <div className="wrap">
      <Nav />
      <main id="main">
        <header className="page-head">
          <div className="label accent">{a.eyebrow}</div>
          <h1>{a.headline}</h1>
          <p>{a.intro}</p>
          <div className="btns">
            <a href={`mailto:${site.email}`} className="btn primary">Email me</a>
            <a href={resumes[0].file} className="btn" target="_blank" rel="noopener noreferrer">Résumé: {resumes[0].label}</a>
          </div>
        </header>

        <section className="section" id="skills">
          <div className="section-head">
            <h2>What I can show</h2>
            <span className="label muted">With where it comes from</span>
          </div>
          <div className="skills">
            {a.competencies.map(getCompetency).map((c) => (
              <article className="skill" key={c.id}>
                <div className="tag">{c.basis.join(" · ")}</div>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <div className="from">
                  {c.experience.map((e) => <span key={e.id}>{e.title}, {e.when}</span>)}
                  {c.studies.map((s) => <Link key={s.slug} href={`/work/${s.slug}`}>Case study: {s.name}</Link>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="evidence">
          <div className="section-head"><h2>Start with these</h2></div>
          <div className="cards two">
            {a.evidence.map((e) => (
              <div className="why" key={e.study}>
                <p>{e.why}</p>
                <CaseStudyCard study={getCaseStudy(e.study)!} />
              </div>
            ))}
          </div>
        </section>

        <section className="duo" id="contact">
          <div className="block lime">
            <h2>{a.cta.title}</h2>
            <p style={{ margin: 0, lineHeight: 1.6 }}>{a.cta.text}</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">Message me on LinkedIn →</a>
          </div>
          <div className="block">
            <div className="label muted">Résumés for this kind of role</div>
            {resumes.map((r) => (
              <a key={r.id} href={r.file} target="_blank" rel="noopener noreferrer" className="accent">{r.label} (PDF) →</a>
            ))}
            <div className="label muted">Looking from another angle?</div>
            <div className="socials" style={{ marginTop: 0 }}>
              {audiences.filter((x) => x.slug !== a.slug).map((x) => <Link key={x.slug} href={`/${x.slug}`}>{x.nav}</Link>)}
              <Link href="/work">All case studies</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
