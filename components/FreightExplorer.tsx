"use client";

import { useState } from "react";
import { freightRows, groupBy, summarize, type FreightRow } from "@/content/freight";

type FilterKey = "month" | "carrier" | "mode" | "destination";

const months: Record<string, string> = { "2026-09": "September", "2026-10": "October", "2026-11": "November" };
const filters: { key: FilterKey; label: string }[] = [
  { key: "month", label: "Ship month" },
  { key: "carrier", label: "Carrier" },
  { key: "mode", label: "Mode" },
  { key: "destination", label: "Destination" },
];
const options = Object.fromEntries(
  filters.map((f) => [f.key, [...new Set(freightRows.map((r) => r[f.key]))].sort()]),
) as Record<FilterKey, string[]>;
const none: Record<FilterKey, string> = { month: "", carrier: "", mode: "", destination: "" };

const count = (n: number) => n.toLocaleString("en-US");
const pct = (n: number | null) => (n === null ? "–" : `${(n * 100).toFixed(2)}%`);
const usd = (n: number | null, digits = 0) =>
  n === null
    ? "–"
    : n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });

function Bars({ title, rows, by }: { title: string; rows: FreightRow[]; by: (r: FreightRow) => string }) {
  const groups = groupBy(rows, by).filter((g) => g.delivered > 0);
  return (
    <div>
      <h3>{title}</h3>
      <ul className="bars">
        {groups.map((g) => (
          <li className="bar" key={g.name} title={`${g.name}: ${count(g.onTime)} of ${count(g.delivered)} delivered on time`}>
            <span>{g.name}</span>
            <span aria-hidden="true"><i style={{ width: `${(g.onTimeRate ?? 0) * 100}%` }} /></span>
            <span>{pct(g.onTimeRate)}</span>
            <span>{count(g.delivered)} loads</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FreightExplorer() {
  const [selected, setSelected] = useState(none);
  const rows = freightRows.filter((r) => filters.every(({ key }) => !selected[key] || r[key] === selected[key]));
  const s = summarize(rows);
  const lanes = groupBy(rows, (r) => `${r.destination}|${r.mode}`)
    .filter((l) => l.delivered > 0)
    .sort((a, b) => (a.onTimeRate ?? 0) - (b.onTimeRate ?? 0) || a.name.localeCompare(b.name));

  return (
    <div className="explorer" role="group" aria-label="Interactive freight report, simulated data">
      <div className="label muted">Interactive report · simulated data</div>
      <div className="filters">
        {filters.map((f) => (
          <label key={f.key}>
            {f.label}
            <select value={selected[f.key]} onChange={(e) => setSelected({ ...selected, [f.key]: e.target.value })}>
              <option value="">All</option>
              {options[f.key].map((o) => <option key={o} value={o}>{months[o] ?? o}</option>)}
            </select>
          </label>
        ))}
        <button type="button" onClick={() => setSelected(none)}>Reset</button>
      </div>

      <p role="status">
        {s.delivered + s.cancelled === 0
          ? "No shipments match these filters."
          : `${count(s.delivered + s.cancelled)} of 1,200 simulated shipments selected.`}
      </p>

      <dl className="tiles">
        <div><dt>On-time rate</dt><dd>{pct(s.onTimeRate)}<small>{count(s.onTime)} on time</small></dd></div>
        <div><dt>Delivered</dt><dd>{count(s.delivered)}<small>{count(s.cancelled)} cancelled</small></dd></div>
        <div><dt>Late</dt><dd>{count(s.late)}<small>of delivered loads</small></dd></div>
        <div><dt>Freight spend</dt><dd>{usd(s.spend)}<small>delivered only</small></dd></div>
        <div><dt>Cost per mile</dt><dd>{usd(s.costPerMile, 2)}<small>weighted by miles</small></dd></div>
        <div><dt>Above quote</dt><dd>{usd(s.variance)}<small>actual minus quoted</small></dd></div>
      </dl>

      {s.delivered > 0 && (
        <>
          <Bars title="On-time rate by carrier" rows={rows} by={(r) => r.carrier} />
          <Bars title="On-time rate by ship month" rows={rows} by={(r) => months[r.month]} />
          <div className="scroll" tabIndex={0} role="region" aria-label="Lane and mode performance">
            <table className="data">
              <caption>Lanes from Los Angeles, lowest on-time rate first</caption>
              <thead>
                <tr>
                  <th scope="col">Destination</th><th scope="col">Mode</th>
                  <th scope="col" className="num">Delivered</th><th scope="col" className="num">Late</th>
                  <th scope="col" className="num">On time</th><th scope="col" className="num">Cost / mile</th>
                </tr>
              </thead>
              <tbody>
                {lanes.map((l) => {
                  const [destination, mode] = l.name.split("|");
                  return (
                    <tr key={l.name}>
                      <th scope="row">{destination}</th><td>{mode}</td>
                      <td className="num">{count(l.delivered)}</td><td className="num">{count(l.late)}</td>
                      <td className="num">{pct(l.onTimeRate)}</td><td className="num">{usd(l.costPerMile, 2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
      <p>All carriers and shipments are fictional. This is a web prototype, not a Power BI report. Check the number of loads before comparing small groups.</p>
    </div>
  );
}
