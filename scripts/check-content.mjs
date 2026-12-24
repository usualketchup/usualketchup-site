// Checks the published freight figures and case-study links. Run with `npm test`.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(`../content/${path}`, import.meta.url), "utf8"));
const freight = read("freight.json");
const studies = read("case-studies.json");
const projects = read("projects.json");
const site = read("site.json");
const rows = freight.rows.map((r) => Object.fromEntries(freight.columns.map((c, i) => [c, r[i]])));

function totals(match = {}) {
  const picked = rows.filter((r) => Object.entries(match).every(([k, v]) => r[k] === v));
  const sum = (key) => picked.reduce((n, r) => n + r[key], 0);
  return {
    delivered: sum("delivered"),
    cancelled: sum("cancelled"),
    onTime: sum("onTime"),
    rate: ((100 * sum("onTime")) / sum("delivered")).toFixed(2),
    spend: (sum("actualCents") / 100).toFixed(2),
    cpm: (sum("actualCents") / 100 / sum("miles")).toFixed(2),
    variance: ((sum("actualCents") - sum("quotedCents")) / 100).toFixed(2),
  };
}

// Expected values come from the freight project's own validation.json and SQL.
assert.deepEqual(totals(), {
  delivered: 1170, cancelled: 30, onTime: 1073, rate: "91.71", spend: "647100.79", cpm: "1.81", variance: "16835.16",
});
const reno = totals({ mode: "FTL", destination: "Reno" });
assert.deepEqual([reno.delivered, reno.onTime, reno.rate, reno.cpm], [48, 42, "87.50", "2.89"]);
assert.equal(totals({ carrier: "Coastal Transit" }).rate, "95.83");
const sierra = totals({ carrier: "Sierra Haul" });
assert.deepEqual([sierra.rate, sierra.delivered - sierra.onTime], ["85.92", 39]);
const vegas = totals({ carrier: "Sierra Haul", mode: "LTL", destination: "Las Vegas" });
assert.deepEqual([vegas.delivered, vegas.onTime, vegas.rate], [36, 26, "72.22"]);

const sections = ["Business problem", "Technical approach", "Implementation", "Evidence", "Outcomes", "Limitations"];
for (const s of studies) {
  assert.deepEqual(s.sections.map((x) => x.title), sections, s.slug);
  if (s.extendsProject) assert.ok(projects.some((p) => p.slug === s.slug), `no project for ${s.slug}`);
}
for (const src of projects.flatMap((p) => [p.image, ...p.gallery.map((g) => g.src)]).filter(Boolean)) {
  assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `missing image ${src}`);
}
for (const r of site.resumes) {
  assert.ok(existsSync(new URL(`../public${r.file}`, import.meta.url)), `missing résumé ${r.file}`);
}
console.log(`ok: freight figures reconcile, ${studies.length} case studies complete`);
