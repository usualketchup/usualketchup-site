import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import site from "@/content/site.json";
import BootScreen from "@/components/BootScreen";
import CaseStudyCard from "@/components/CaseStudyCard";
import { audiences, caseStudies, isPlaceholder, timeline } from "@/content";

const hasLog = !isPlaceholder(site.latestLog.title);

const experience = [
  ["Employment", ["employment"]],
  ["Own products and business", ["product", "business"]],
  ["Education", ["education"]],
] as const;

export default function Home() {
  const h = site.headline;
  return (
    <div className="wrap">
      <BootScreen />
      <Nav current="home" />
      <main id="main">

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="label accent">{site.eyebrow}</div>
          <h1>
            {h.before}<em>{h.accent1}</em>{h.middle}<em>{h.accent2}</em>{h.after}
          </h1>
          <p>{site.intro}</p>
          <div className="btns">
            <Link href="#work" className="btn primary">See the case studies</Link>
            <Link href="#resumes" className="btn">Résumés</Link>
            <a href={site.linkedin} className="btn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="venn">
          <div className="circle c1" aria-hidden="true">PEOPLE</div>
          <div className="circle c2" aria-hidden="true">PROCESS</div>
          <div className="circle c3" aria-hidden="true">TECHNOLOGY</div>
          <img className="portrait" src={site.portrait.src} alt={site.portrait.alt} width={176} height={176} />
        </div>
      </section>

      <section className="section" id="focus">
        <div className="section-head">
          <h2>Where I fit</h2>
          <span className="label muted">Choose your team</span>
        </div>
        <div className="resumes">
          {audiences.map((a) => (
            <Link key={a.slug} href={`/${a.slug}`}>
              <span className="title">{a.title}</span>
              <span className="detail">{a.cardText}</span>
              <span className="label accent">See the evidence →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-head">
          <h2>Selected work</h2>
          <span className="label muted">{String(caseStudies.length).padStart(2, "0")} case studies</span>
        </div>
        <div className="cards two">
          {caseStudies.map((c) => <CaseStudyCard key={c.slug} study={c} />)}
        </div>
      </section>

      <section className="split" id="story" style={{ paddingBottom: 120 }}>
        <div className="side">
          <h2 className="h2 ruled">How it fits together</h2>
        </div>
        <div className="main story">
          {site.story.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="section" id="resumes">
        <div className="section-head">
          <h2>Résumés</h2>
          <span className="label muted">Pick the closest role</span>
        </div>
        <div className="resumes">
          {site.resumes.map((r) => (
            <a key={r.file} href={r.file} target="_blank" rel="noopener noreferrer">
              <span className="title">{r.label}</span>
              <span className="detail">{r.detail}</span>
              <span className="label accent">Open PDF →</span>
            </a>
          ))}
        </div>
      </section>

      <section className="split" id="path" style={{ paddingBottom: 120 }}>
        <div className="side">
          <h2 className="h2 ruled">Experience</h2>
        </div>
        <div className="main">
          {experience.map(([label, types]) => (
            <div className="row-group" key={label}>
              <h3 className="label accent">{label}</h3>
              {timeline.filter((t) => (types as readonly string[]).includes(t.type)).map((t) => (
                <div className="row" key={t.id}>
                  <span className="when">{t.when}</span>
                  <div>
                    <div className="title">{t.title}</div>
                    <div className="detail">{t.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="duo" id="contact">
        <div className="block lime">
          <div className="label">For hiring teams</div>
          <h2>Have a system that needs to work?</h2>
          {!isPlaceholder(site.email) && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {!isPlaceholder(site.phone) && <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">Message me on LinkedIn →</a>
        </div>
        <div className="block" id="log">
          {hasLog && (
            <>
              <div className="label muted">{site.latestLog.label}</div>
              <a href={site.latestLog.url} style={{ fontSize: 22, fontWeight: 600 }}>{site.latestLog.title}</a>
            </>
          )}
          <div className="label muted">Open to roles in</div>
          <p style={{ margin: 0, lineHeight: 1.7, color: "#c4c7cc" }}>{site.roles.join(" · ")}</p>
          <div className="socials">
            {site.socials.filter((s) => ["LinkedIn", "GitHub"].includes(s.label)).map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
            {site.showMediaKit && <Link href="/media-kit">For brands</Link>}
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
}
