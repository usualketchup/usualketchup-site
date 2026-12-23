import data from "./freight.json";

export type FreightRow = {
  month: string;
  carrier: string;
  mode: string;
  destination: string;
  delivered: number;
  cancelled: number;
  onTime: number;
  actualCents: number;
  quotedCents: number;
  miles: number;
};

export const freightRows = data.rows.map(
  (r) => Object.fromEntries(data.columns.map((c, i) => [c, r[i]])) as FreightRow,
);

// Rates are null when there is nothing to divide by, so the page can show a dash.
export function summarize(rows: FreightRow[]) {
  const sum = (key: "delivered" | "cancelled" | "onTime" | "actualCents" | "quotedCents" | "miles") =>
    rows.reduce((total, r) => total + r[key], 0);
  const delivered = sum("delivered");
  const onTime = sum("onTime");
  const actualCents = sum("actualCents");
  const miles = sum("miles");
  return {
    delivered,
    cancelled: sum("cancelled"),
    onTime,
    late: delivered - onTime,
    onTimeRate: delivered ? onTime / delivered : null,
    spend: actualCents / 100,
    costPerMile: miles ? actualCents / 100 / miles : null,
    variance: (actualCents - sum("quotedCents")) / 100,
  };
}

export function groupBy(rows: FreightRow[], key: (r: FreightRow) => string) {
  const groups = new Map<string, FreightRow[]>();
  for (const r of rows) groups.set(key(r), [...(groups.get(key(r)) ?? []), r]);
  return [...groups].map(([name, group]) => ({ name, ...summarize(group) }));
}
