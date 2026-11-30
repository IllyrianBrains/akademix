import { describe, expect, it } from "vitest";
import { countryOf } from "../src/data/countries.js";
import { opportunityStatistics } from "../src/data/opportunity-statistics";

const item = (date: string, location: string, category: string, fields: string[], name = "") => ({
  date,
  location,
  category,
  fields,
  person: { name, title: "", linkedinUrl: "" },
});

describe("countryOf", () => {
  it("takes the last part of the location", () => {
    expect(countryOf("Vienna, Austria")).toBe("Austri");
    expect(countryOf("Cambridge, MA, USA")).toBe("SHBA");
    expect(countryOf("United States")).toBe("SHBA");
    expect(countryOf("Europe, Online")).toBe("Online");
    expect(countryOf("Tirana")).toBe("Tirana");
    expect(countryOf("")).toBe("");
  });
});

describe("opportunityStatistics", () => {
  const items = [
    item("2027-01-10", "Berlin, Germany", "PhD application", ["Data Science", "Physics"], "A"),
    item("2026-10-01", "Gjermani", "Conference", ["Data Science"], "A"),
    item("", "Europe, Online", "Funding deadline", ["Research"], "B"),
  ];
  const stats = opportunityStatistics(items, "2026-11-29");
  const metric = (label: string) => stats.metrics.find(([l]) => l === label)?.[1];
  const group = (title: string) => stats.groups.find((g) => g.title === title)?.rows;

  it("computes headline metrics from the catalogue", () => {
    expect(metric("Mundësi në katalog")).toBe(3);
    expect(metric("Me afat të hapur")).toBe(1);
    expect(metric("Fusha akademike")).toBe(3);
    expect(metric("Shtete")).toBe(1); // "Online" is not a country
    expect(metric("Persona kontakti")).toBe(2);
  });

  it("groups by country, field and deadline status", () => {
    expect(group("Sipas shtetit")).toEqual([
      { label: "Gjermani", count: 2 },
      { label: "Online", count: 1 },
    ]);
    expect(group("Fushat më të shpeshta")?.[0]).toEqual({ label: "Data Science", count: 2 });
    expect(group("Statusi i afateve")).toEqual([
      { label: "Të hapura", count: 1 },
      { label: "Kanë kaluar", count: 1 },
      { label: "Pa afat", count: 1 },
    ]);
    expect(group("Afatet sipas muajit")?.map((r) => r.label)).toEqual(["2026-10", "2027-01"]);
  });
});
