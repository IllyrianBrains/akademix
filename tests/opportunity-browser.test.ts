import { describe, expect, it } from "vitest";
import {
  deadlineBadge,
  deadlineState,
  filtersToSearch,
  matchesOpportunity,
  normalize,
} from "../src/scripts/opportunity-browser.js";

const today = new Date("2027-01-10T15:00:00Z");

describe("deadlineState", () => {
  it.each([
    ["", "unknown"],
    ["2027-01-09", "passed"],
    ["2027-01-10", "next30"], // the deadline day itself is still open
    ["2027-02-09", "next30"],
    ["2027-02-10", "next90"],
    ["2027-04-10", "next90"],
    ["2027-06-01", "open"],
  ])("%s -> %s", (deadline, expected) => {
    expect(deadlineState(deadline, today)).toBe(expected);
  });

  it("does not depend on the time of day", () => {
    const lateEvening = new Date("2027-01-10T23:59:00Z");
    expect(deadlineState("2027-01-10", lateEvening)).toBe("next30");
  });
});

describe("normalize", () => {
  it("removes diacritics and lowercases", () => {
    expect(normalize("  Zürich Ëç ")).toBe("zurich ec");
  });
});

describe("matchesOpportunity", () => {
  const card = {
    search: "phd in earth system science vienna, austria elira kola",
    category: "phd application",
    fields: "earth sciences|climate science",
    country: "austri",
    deadline: "2027-01-20",
  };
  const none = { query: "", category: "", field: "", location: "", deadline: "" };

  it("matches with no filters", () => {
    expect(matchesOpportunity(card, none, today)).toBe(true);
  });

  it("matches search text ignoring accents", () => {
    expect(matchesOpportunity(card, { ...none, query: "Eliră" }, today)).toBe(true);
    expect(matchesOpportunity(card, { ...none, query: "berlin" }, today)).toBe(false);
  });

  it("matches a whole field, not a substring of one", () => {
    expect(matchesOpportunity(card, { ...none, field: "climate science" }, today)).toBe(true);
    expect(matchesOpportunity(card, { ...none, field: "science" }, today)).toBe(false);
  });

  it("filters by deadline window", () => {
    expect(matchesOpportunity(card, { ...none, deadline: "next30" }, today)).toBe(true);
    expect(matchesOpportunity(card, { ...none, deadline: "open" }, today)).toBe(true);
    expect(matchesOpportunity(card, { ...none, deadline: "passed" }, today)).toBe(false);
  });

  it("groups nationwide and city opportunities under the same country filter", () => {
    const filters = { ...none, location: "austri" };
    expect(matchesOpportunity(card, filters, today)).toBe(true);
    expect(matchesOpportunity({ ...card, search: "austri" }, filters, today)).toBe(true);
    expect(matchesOpportunity({ ...card, country: "gjermani" }, filters, today)).toBe(false);
  });

  it("filters by network membership", () => {
    const linked = { ...card, network: "yes" };
    const unlinked = { ...card, network: "no" };
    const match = (data: object, network: string) => matchesOpportunity(data, { ...none, network }, today);
    expect([match(linked, ""), match(unlinked, "")]).toEqual([true, true]);
    expect([match(linked, "yes"), match(unlinked, "yes")]).toEqual([true, false]);
    expect([match(linked, "no"), match(unlinked, "no")]).toEqual([false, true]);
  });

  it("excludes undated items from the 'upcoming' filter", () => {
    const undated = { ...card, deadline: "" };
    expect(matchesOpportunity(undated, { ...none, deadline: "open" }, today)).toBe(false);
  });
});

describe("deadlineBadge", () => {
  it.each([
    ["", ""],
    ["2027-01-09", "Afati ka kaluar"],
    ["2027-01-10", "Mbyllet sot"],
    ["2027-01-11", "Mbyllet nesër"],
    ["2027-01-20", "Mbyllet për 10 ditë"],
    ["2027-02-09", "Mbyllet për 30 ditë"],
    ["2027-02-10", ""],
  ])("%s -> %j", (deadline, expected) => {
    expect(deadlineBadge(deadline, today)).toBe(expected);
  });
});

describe("city filter", () => {
  const card = {
    search: "x",
    category: "c",
    fields: "",
    location: "wien, austria",
    city: "Vienna",
    deadline: "",
  };
  const none = { query: "", category: "", field: "", location: "", deadline: "", city: "" };

  it("matches the canonical city regardless of case", () => {
    expect(matchesOpportunity(card, { ...none, city: "vienna" }, today)).toBe(true);
    expect(matchesOpportunity(card, { ...none, city: "Berlin" }, today)).toBe(false);
  });
});

describe("filtersToSearch", () => {
  it("writes only non-empty filters and keeps unrelated params", () => {
    expect(
      filtersToSearch(
        { query: "data", category: "", field: "", location: "", deadline: "next30", city: "Zürich" },
        "?utm_source=newsletter&query=old",
      ),
    ).toBe("?utm_source=newsletter&query=data&deadline=next30&city=Z%C3%BCrich");
  });

  it("returns an empty string when nothing is set", () => {
    expect(filtersToSearch({}, "?query=old")).toBe("");
  });
});
