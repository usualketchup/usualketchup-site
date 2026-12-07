import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { featured, getProject } from "@/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name} · Case study`, description: p.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const sections = [
    ["The problem", p.problem],
    ["What I built", p.built],
    ["The numbers", p.numbers],
    ["What I learned", p.learned],
  ].filter(([, body]) => body);

  return (
    <div className="wrap">
      <Nav />
      <article className={`case${p.gallery.length ? " has-gallery" : ""}`}>
        <Link href="/#work" className="label muted">← All work</Link>
        <div className="tag">{p.tag}</div>
        <h1>{p.name}</h1>
        {p.stat && <div className="stat-line" style={{ fontSize: 15 }}>{p.stat}</div>}
        <p>{p.summary}</p>
        {p.finance && (
          <div className="nfa">Educational content only. Not financial advice. Past performance does not predict future results.</div>
        )}
        {p.gallery.length > 0 ? (
          <div className="gallery">
            {p.gallery.map((g, i) => (
              <figure key={g.src} className={g.portrait ? "portrait" : i === 0 ? "wide" : undefined}>
                <img src={g.src} alt={g.alt} loading={i === 0 ? "eager" : "lazy"} />
                <figcaption>{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="shot" style={{ height: 360 }}>{p.imageLabel}</div>
        )}
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        {p.links.length > 0 && (
          <div className="btns">
            {p.links.map((l) => (
              <a key={l.url} href={l.url} className="btn" target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </div>
        )}
      </article>
      <Footer />
    </div>
  );
}
