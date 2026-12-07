import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import site from "@/content/site.json";
import timeline from "@/content/timeline.json";
import { featured } from "@/content";

export default function Home() {
  const h = site.headline;
  return (
    <div className="wrap">
      <Nav current="home" />

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="label accent">{site.eyebrow}</div>
          <h1>
            {h.before}<em>{h.accent1}</em>{h.middle}<em>{h.accent2}</em>{h.after}
          </h1>
          <p>{site.intro}</p>
          <div className="btns">
            <Link href="#work" className="btn primary">See the work</Link>
            <Link href="/media-kit" className="btn">Work with me</Link>
          </div>
        </div>
        <div className="venn" aria-hidden="true">
          <div className="circle c1">AI</div>
          <div className="circle c2">MONEY</div>
          <div className="circle c3">PSYCHOLOGY</div>
          <div className="dot" />
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-head">
          <h2>Selected work</h2>
          <span className="label muted">{String(featured.length).padStart(2, "0")} case studies</span>
        </div>
        <div className="cards">
          {featured.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="card">
              <div className="shot">
                {p.image ? (
                  <img src={p.image} alt={`${p.name} screenshot`} style={{ objectPosition: p.imagePosition ?? "top center" }} />
                ) : (
                  p.imageLabel
                )}
                <span className={`badge${p.status === "Live" ? "" : " wip"}`}>{p.status}</span>
              </div>
              <div className="tag">{p.tag}</div>
              <h3>{p.name}</h3>
              {p.stat && <div className="stat-line">{p.stat}</div>}
              <p>
                {p.summary}
                {p.finance ? " Not financial advice." : ""}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="split" style={{ paddingBottom: 120 }}>
        <div className="side">
          <h2 className="h2" style={{ borderTop: "1px solid var(--line-strong)", paddingTop: 20 }}>Path</h2>
        </div>
        <div className="main">
          {timeline.map((t) => (
            <div className="row" key={t.title}>
              <span className="when">{t.when}</span>
              <div>
                <div className="title">{t.title}</div>
                <div className="detail">{t.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="duo" id="log">
        <div className="block lime">
          <div className="label">For brands</div>
          <h2>Reach builders who think about money.</h2>
          <Link href="/media-kit">Open the media kit →</Link>
        </div>
        <div className="block" id="contact">
          <div className="label muted">{site.latestLog.label}</div>
          <a href={site.latestLog.url} style={{ fontSize: 22, fontWeight: 600 }}>{site.latestLog.title}</a>
          <div className="socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
