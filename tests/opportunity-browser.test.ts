import { describe, expect, it } from "vitest";
import opportunities, { filterCategoriesOf, groupOpportunities, isFundingScheme } from "../src/data/opportunities";
import { profileOf, profilesOf } from "../src/data/profiles.js";
import {
  deadlineBadge,
  deadlineState,
  filtersToSearch,
  matchesOpportunity,
  normalize,
  sortByFit,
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

describe("multiple choices", () => {
  const card = { search: "x", category: "funding scheme|master", fields: "a", country: "itali", deadline: "2027-01-20" };
  const matches = (filters: object) => matchesOpportunity(card, { query: "", ...filters }, today);

  it("matches any choice within a filter", () => {
    expect(matches({ category: ["phd application", "master"] })).toBe(true);
    expect(matches({ category: ["phd application"] })).toBe(false);
    expect(matches({ location: ["zvicër", "itali"], deadline: ["passed", "next30"] })).toBe(true);
    expect(matches({ category: [], field: [], location: [], deadline: [] })).toBe(true);
  });

  it("requires every filter that is set", () => {
    expect(matches({ category: ["master"], location: ["zvicër"] })).toBe(false);
  });

  it("repeats the key in the URL", () => {
    expect(filtersToSearch({ category: ["master", "a, b"], query: "" }, "?category=old"))
      .toBe("?category=master&category=a%2C+b");
  });
});

describe("profiles", () => {
  it("recognises names and categories, in display order", () => {
    expect(profilesOf(["Doktoraturë", "Masters application", "Master", "STEM"])).toEqual(["Student master", "Doktorant"]);
  });

  it("match any or all choices, and combine with the category", () => {
    const card = { search: "", category: "funding scheme|bursë shtetërore", profile: "student master|doktorant", fields: "a|b" };
    const matches = (filters: object) => matchesOpportunity(card, { query: "", ...filters }, today);
    expect(matches({ profile: ["student master", "pasdoktorant"] })).toBe(true);
    expect(matches({ profile: ["student master", "pasdoktorant"], profileMatch: "all" })).toBe(false);
    expect(matches({ profile: ["student master", "doktorant"], profileMatch: "all" })).toBe(true);
    expect(matches({ profile: ["student master"], category: ["phd application"] })).toBe(false);
    expect(matches({ category: ["bursë shtetërore", "phd application"], categoryMatch: "all" })).toBe(false);
    expect(matches({ field: ["a", "b"], fieldMatch: "all" })).toBe(true);
    expect(matches({ field: ["a", "c"], fieldMatch: "all" })).toBe(false);
    expect(matches({ profileMatch: "all", categoryMatch: "all", fieldMatch: "all" })).toBe(true);
  });

  it("are set for every funding scheme and kept out of its fields", () => {
    const schemes = opportunities.filter(isFundingScheme);
    expect(schemes.filter(({ profiles }) => !profiles.length).map(({ id }) => id)).toEqual([]);
    expect(opportunities.flatMap(({ fields }) => fields).filter(profileOf)).toEqual([]);
  });

  it("keeps state scholarships in both categories", () => {
    expect(filterCategoriesOf({ category: "Funding scheme", fundingType: "Bursë shtetërore studimi" }))
      .toEqual(["Funding scheme", "Bursë shtetërore"]);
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

describe("groups", () => {
  it("collect listings sharing a group, whatever its case, and leave the rest alone", () => {
    const items = [["a", "ERC"], ["b", ""], ["c", "erc "], ["d", ""]].map(([id, group]) => ({ id, group }));
    expect(groupOpportunities(items).map((block) => block.items.map(({ id }) => id))).toEqual([["a", "c"], ["b"], ["d"]]);
  });

  it("stack the published ERC grants", () => {
    const erc = groupOpportunities(opportunities).find(({ name }) => name === "ERC");
    expect(erc?.items).toHaveLength(6);
  });

  const advanced = { id: "advanced", title: "ERC Advanced Grant", profile: "senior", deadline: "2027-02-01" };
  const starting = { id: "starting", title: "ERC Starting Grant", profile: "postdoc|senior", deadline: "" };
  const closed = { id: "closed", title: "ERC Closed Grant", profile: "senior", deadline: "2027-01-01" };
  const order = (filters: object, items = [closed, starting, advanced]) =>
    sortByFit(items, filters, today).map((item: { id: string }) => item.id);

  it("put the listing made for the selected profile first", () => {
    expect(order({ profile: ["senior"] })).toEqual(["advanced", "starting", "closed"]);
    expect(order({ profile: ["postdoc", "senior"] })).toEqual(["starting", "advanced", "closed"]);
  });

  it("put a title matching the search first", () => {
    expect(order({ query: "advanced" })[0]).toBe("advanced");
    expect(order({ query: "ERC Closed" })[0]).toBe("closed");
  });

  it("keep the catalogue order without filters", () => {
    expect(order({}, [advanced, starting])).toEqual(["advanced", "starting"]);
    expect(order({}, [starting, advanced])).toEqual(["starting", "advanced"]);
  });
});
