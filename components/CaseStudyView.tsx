import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Fragment } from "react";
import Link from "next/link";
import { caseStudies, type Block, type CaseStudy } from "@/content";
import FreightExplorer from "@/components/FreightExplorer";

function StarSchema() {
  const dims = [
    ["a", "left", "DimCarrier", "4 carriers"],
    ["b", "right", "DimLane", "6 lanes"],
    ["c", "left", "DimMode", "LTL and FTL"],
    ["d", "right", "DimDate", "365 days, joined on ship date"],
  ];
  return (
    <figure className="schema">
      <div className="table fact">
        <b>FactShipments</b>
        1,200 rows, one per shipment. Ship, promised and delivered dates, miles, weight, quoted cost, actual cost, status.
      </div>
      {dims.map(([area, side, name, detail]) => (
        <div className={`table dim ${side}`} style={{ gridArea: area }} key={name}><b>{name}</b>{detail}</div>
      ))}
      <figcaption className="cap">Star schema. Each dimension row relates to many shipments (one-to-many).</figcaption>
    </figure>
  );
}

function CohortSql() {
  const sql = readFileSync(join(process.cwd(), "content/sql/cohort.sql"), "utf8").trim();
  return (
    <figure className="code">
      <figcaption className="cap">PostgreSQL · weekly cohort query · results not shown</figcaption>
      <pre tabIndex={0} role="region" aria-label="Cohort analysis SQL"><code>{sql}</code></pre>
    </figure>
  );
}

function BlockView({ block, study }: { block: Block; study: CaseStudy }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "list":
      return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case "flow":
      return (
        <ol className={`flow${block.steps.length === 5 ? " five" : ""}`} aria-label={block.label}>
          {block.steps.map((s) => (
            <li key={s.title} className={s.pending ? "pending" : undefined}><b>{s.title}</b><span>{s.detail}</span></li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="scroll" tabIndex={0} role="region" aria-label={block.caption}>
          <table className="data">
            <caption>{block.caption}</caption>
            <thead><tr>{block.head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {block.rows.map(([first, ...rest]) => (
                <tr key={first}><th scope="row">{first}</th>{rest.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "figure":
      if (block.name === "star-schema") return <StarSchema />;
      if (block.name === "cohort-sql") return <CohortSql />;
      return <FreightExplorer />;
    case "original":
      if (!study.project) return null;
      return (
        <>
          {block.label && <h3 className="label muted">{block.label}</h3>}
          <p>{study.project[block.field]}</p>
        </>
      );
  }
}

function Status({ status }: { status: string }) {
  return <span className={`status ${status.toLowerCase().replace(" ", "-")}`}>{status}</span>;
}

function Method({ study }: { study: CaseStudy }) {
  return (
    <>
      {study.work && (
        <section className="study-section">
          <h2>Implementation and operations work</h2>
          <div className="study-body">
            <div className="scroll" tabIndex={0} role="region" aria-label="Implementation and operations work, with evidence">
              <table className="data wide">
                <thead><tr><th scope="col">Area</th><th scope="col">What it covers</th><th scope="col">Status</th><th scope="col">Evidence</th></tr></thead>
                <tbody>
                  {study.work.map((w) => (
                    <tr key={w.area}><th scope="row">{w.area}</th><td>{w.detail}</td><td><Status status={w.status} /></td><td>{w.basis}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      {study.method && (
        <section className="study-section">
          <h2>Who did what</h2>
          <div className="study-body">
            <dl className="method">
              {study.method.map((m) => <div key={m.area}><dt>{m.area}</dt><dd>{m.detail}</dd></div>)}
            </dl>
          </div>
        </section>
      )}
    </>
  );
}

export default function CaseStudyView({ study }: { study: CaseStudy }) {
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  return (
    <article className="study">
      <header className="study-head">
        <Link href="/work" className="label muted">← All case studies</Link>
        <div className="tag">Case study {study.number} · {study.tag} · {study.status}</div>
        <h1>{study.name}</h1>
        <p>{study.summary}</p>
        <div className="disclosure">{study.disclosure}</div>
      </header>

      <dl className="facts">
        {study.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>

      <div className="stats">
        {study.metrics.map((m) => (
          <div className="stat" key={m.label}>
            <span className="big">{m.value}</span>
            <span>{m.label}</span>
            <span className="small">{m.detail}</span>
          </div>
        ))}
      </div>

      {study.finance && (
        <div className="nfa">Educational content only. Not financial advice. Past performance does not predict future results.</div>
      )}

      {study.project && (
        <div className="gallery">
          {study.project.gallery.map((g, i) => (
            <figure key={g.src} className={i === 0 ? "wide" : undefined}>
              <img src={g.src} alt={g.alt} loading={i === 0 ? "eager" : "lazy"} />
              <figcaption>{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {study.sections.map((s) => (
        <Fragment key={s.title}>
          <section className="study-section">
            <h2>{s.title}</h2>
            <div className="study-body">
              {s.blocks.map((b, i) => <BlockView key={i} block={b} study={study} />)}
            </div>
          </section>
          {s.title === "Implementation" && <Method study={study} />}
        </Fragment>
      ))}

      <section className="study-section">
        <h2>Skills shown</h2>
        <div className="study-body"><ul className="chips">{study.skills.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </section>

      <section className="study-section">
        <h2>What&apos;s verified</h2>
        <div className="study-body">
          <div className="scroll" tabIndex={0} role="region" aria-label="Status of each claim">
            <table className="data">
              <thead><tr><th scope="col">Claim</th><th scope="col">Status</th><th scope="col">Basis</th></tr></thead>
              <tbody>
                {study.claims.map((c) => (
                  <tr key={c.claim}>
                    <th scope="row">{c.claim}</th>
                    <td><Status status={c.status} /></td>
                    <td>{c.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {study.project && study.project.links.length > 0 && (
            <div className="btns">
              {study.project.links.map((l) => (
                <a key={l.url} href={l.url} className="btn" target="_blank" rel="noopener noreferrer">{l.label}</a>
              ))}
            </div>
          )}
        </div>
      </section>

      <nav className="next" aria-label="More case studies">
        <Link href={`/work/${next.slug}`}>Next: {next.name} →</Link>
        <Link href="/#contact" className="btn">Get in touch</Link>
      </nav>
    </article>
  );
}
