import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import site from "@/content/site.json";
import kit from "@/content/media-kit.json";

export const metadata: Metadata = {
  title: "Media kit",
  description: kit.pitch,
};

export default function MediaKit() {
  if (!site.showMediaKit) notFound();

  return (
    <div className="wrap">
      <Nav current="media-kit" />
      <main id="main">

      <section className="hero" style={{ alignItems: "flex-end", padding: "72px 0 80px" }}>
        <div className="hero-copy" style={{ flex: "999 1 560px", gap: 24 }}>
          <div className="label accent">Media kit · Updated {kit.updated}</div>
          <h1 style={{ fontSize: "clamp(44px, 6vw, 76px)", lineHeight: 1 }}>
            {kit.headline.before}<em>{kit.headline.accent}</em>
          </h1>
          <p style={{ maxWidth: 560 }}>{kit.pitch}</p>
          <div className="btns">
            <a href="#contact" className="btn primary">Start a partnership</a>
            <a href={kit.pdfUrl} className="btn">Download PDF</a>
          </div>
        </div>
        <div className="portrait">[PORTRAIT PHOTO]</div>
      </section>

      <section className="section" style={{ gap: 24, paddingBottom: 96 }}>
        <div className="section-head">
          <h2>Reach</h2>
          <span className="label muted">{kit.statsAsOf}</span>
        </div>
        <div className="stats">
          {kit.platforms.map((p) => (
            <div className="stat" key={p.name}>
              <span className="label muted" style={{ fontSize: 12 }}>{p.name} · {p.handle}</span>
              <span className={`big${"muted" in p && p.muted ? " dim" : ""}`}>{p.value}</span>
              <span className="small">{p.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="duo" style={{ paddingBottom: 96 }}>
        <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <h2 className="h2" style={{ borderTop: "1px solid var(--line-strong)", paddingTop: 20 }}>Who&apos;s watching</h2>
          <div>
            {kit.audience.map((a) => (
              <div className="kv" key={a.label}><span className="muted">{a.label}</span><span>{a.value}</span></div>
            ))}
          </div>
        </div>
        <div style={{ flex: "1 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <h2 className="h2" style={{ borderTop: "1px solid var(--line-strong)", paddingTop: 20 }}>What I post</h2>
          <div className="pillars">
            {kit.pillars.map((p, i) => (
              <div className="pillar" key={p.title}>
                <span className="mono accent" style={{ fontSize: 12 }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontWeight: 600 }}>{p.title}</span>
                <span>{p.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ gap: 24, paddingBottom: 96 }}>
        <div className="section-head"><h2>Ways to partner</h2></div>
        <div className="cards">
          {kit.packages.map((p) => (
            <div className={`pkg${"highlight" in p && p.highlight ? " highlight" : ""}`} key={p.name}>
              <span className={`label ${"highlight" in p && p.highlight ? "accent" : "muted"}`} style={{ fontSize: 12 }}>{p.kicker}</span>
              <span className="name">{p.name}</span>
              <span className="detail">{p.detail}</span>
              <span className="price">{p.price}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="duo">
        <div className="block">
          <div className="label muted" style={{ fontSize: 12 }}>Brand-safe by default</div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#c4c7cc" }}>{kit.brandSafety}</p>
          <div className="label muted" style={{ fontSize: 12, marginTop: 8 }}>Past partners · {kit.pastPartners}</div>
        </div>
        <div className="block lime" id="contact">
          <div className="label">Let&apos;s talk</div>
          <h2>{kit.responseTime}</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
