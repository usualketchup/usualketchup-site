import Link from "next/link";
import type { CaseStudy } from "@/content";
import { freightRows, groupBy } from "@/content/freight";

const loop = ["Capture", "Define", "Delegate", "Verify", "Document"];

function Preview({ study }: { study: CaseStudy }) {
  if (study.project?.image) {
    return <img src={study.project.image} alt="" style={{ objectPosition: study.project.imagePosition ?? "top center" }} />;
  }
  if (study.slug === "freight-operations-analytics") {
    return (
      <div className="preview" aria-hidden="true">
        {groupBy(freightRows, (r) => r.carrier).map((c) => (
          <div className="bar" key={c.name}>
            <span>{c.name}</span>
            <i style={{ width: `${(c.onTimeRate ?? 0) * 100}%` }} />
            <span>{((c.onTimeRate ?? 0) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="preview" aria-hidden="true">
      {loop.map((step) => <div className={`step${step === "Verify" ? " done" : ""}`} key={step}>{step}</div>)}
    </div>
  );
}

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/work/${study.slug}`} className="card">
      <div className="shot">
        <Preview study={study} />
        <span className={`badge${study.inProgress ? " wip" : ""}`}>{study.status}</span>
      </div>
      <div className="tag">{study.number} · {study.tag}</div>
      <h3>{study.name}</h3>
      <div className="stat-line">{study.cardStat}</div>
      <p>{study.summary}{study.finance ? " Not financial advice." : ""}</p>
    </Link>
  );
}
