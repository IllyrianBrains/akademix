import type { Opportunity } from "./opportunities";

export type StatRow = { label: string; count: number };
export type StatGroup = {
  title: string;
  kind: "horizontal" | "bar" | "doughnut";
  rows: StatRow[];
};

type StatInput = Pick<Opportunity, "date" | "location" | "category" | "fields" | "person">;

/** Country is the last comma-separated part of the location ("Vienna, Austria" → "Austria"). */
export function countryOf(location: string): string {
  const parts = location.split(",").map((part) => part.trim()).filter(Boolean);
  return parts.at(-1) ?? "";
}

const countBy = (values: string[]): StatRow[] => {
  const counts = new Map<string, number>();
  for (const value of values) {
    if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts].map(([label, count]) => ({ label, count }));
};

const byCountDesc = (rows: StatRow[]) =>
  rows.sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

/**
 * All figures on /statistika/ are derived from the published catalogue.
 * "today" is the build date (YYYY-MM-DD); the site rebuilds daily.
 */
export function opportunityStatistics(
  items: StatInput[],
  today = new Date().toISOString().slice(0, 10),
) {
  const open = items.filter((item) => item.date && item.date >= today).length;
  const passed = items.filter((item) => item.date && item.date < today).length;
  const undated = items.length - open - passed;

  const categories = byCountDesc(countBy(items.map((item) => item.category)));
  const countries = byCountDesc(countBy(items.map((item) => countryOf(item.location))));
  const fields = byCountDesc(countBy(items.flatMap((item) => item.fields)));
  const months = countBy(items.map((item) => item.date.slice(0, 7))).sort((a, b) =>
    a.label.localeCompare(b.label),
  );
  const contacts = new Set(items.map((item) => item.person.name).filter(Boolean));

  const metrics: [string, number][] = [
    ["Mundësi në katalog", items.length],
    ["Me afat të hapur", open],
    ["Kategori", categories.length],
    ["Fusha akademike", fields.length],
    ["Shtete", countries.filter((row) => row.label !== "Online").length],
    ["Persona kontakti", contacts.size],
  ];

  const groups: StatGroup[] = [
    { title: "Sipas kategorisë", kind: "horizontal" as const, rows: categories },
    { title: "Sipas shtetit", kind: "horizontal" as const, rows: countries },
    { title: "Fushat më të shpeshta", kind: "horizontal" as const, rows: fields.slice(0, 10) },
    { title: "Afatet sipas muajit", kind: "bar" as const, rows: months },
    {
      title: "Statusi i afateve",
      kind: "doughnut" as const,
      rows: [
        { label: "Të hapura", count: open },
        { label: "Kanë kaluar", count: passed },
        { label: "Pa afat", count: undated },
      ].filter((row) => row.count > 0),
    },
  ].filter((group) =>
    // A one-slice doughnut says nothing; the open count is already a metric.
    group.kind === "doughnut" ? group.rows.length > 1 : group.rows.length > 0,
  );

  return { metrics, groups, today };
}
