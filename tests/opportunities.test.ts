import { describe, expect, it } from "vitest";
import opportunities, {
  isInNetwork,
  compareOpportunities,
  nextDeadline,
  safeLinkedinUrl,
  safeWebUrl,
  validDate,
} from "../src/data/opportunities";
import { cityName } from "../src/data/cities";

describe("nextDeadline", () => {
  it("switches to the second cut-off after the first day ends", () => {
    expect(nextDeadline("2027-03-10", "2027-09-16", "2027-03-10")).toBe("2027-03-10");
    expect(nextDeadline("2027-03-10", "2027-09-16", "2027-03-11")).toBe("2027-09-16");
    expect(nextDeadline("2027-03-10", "", "2027-03-11")).toBe("2027-03-10");
  });
});

describe("validDate", () => {
  it.each([
    ["2027-01-15", "2027-01-15"],
    ["2028-02-29", "2028-02-29"], // leap year
    ["2027-02-29", ""],
    ["2027-02-31", ""],
    ["15/01/2027", ""],
    ["", ""],
  ])("%s -> %j", (input, expected) => {
    expect(validDate(input)).toBe(expected);
  });
});

describe("safeLinkedinUrl", () => {
  it.each([
    ["https://www.linkedin.com/in/someone", "https://www.linkedin.com/in/someone"],
    ["https://linkedin.com/in/x", "https://linkedin.com/in/x"],
    ["http://www.linkedin.com/in/x", ""],
    ["javascript:alert(1)", ""],
    ["https://evil.example.com/linkedin.com", ""],
    ["https://linkedin.com.evil.example/in/x", ""],
    ["10", ""],
    ["", ""],
  ])("%s -> %j", (input, expected) => {
    expect(safeLinkedinUrl(input)).toBe(expected);
  });
});

describe("compareOpportunities", () => {
  it("orders upcoming soonest-first, then undated, then passed most-recent-first", () => {
    const dates = ["2027-01-01", "", "2026-12-01", "2027-03-01", "2026-11-01", "2027-01-20"];
    const sorted = dates
      .map((date) => ({ date }))
      .sort((a, b) => compareOpportunities(a, b, "2027-01-10"))
      .map((o) => o.date);
    expect(sorted).toEqual(["2027-01-20", "2027-03-01", "", "2027-01-01", "2026-12-01", "2026-11-01"]);
  });
});

describe("isInNetwork", () => {
  const person = { name: "", title: "", linkedinUrl: "" };
  it.each([
    ["Conference", "", "Elira", true],
    ["Funding scheme", "Elira Example", "", true],
    ["Conference", "Elira Example", "", false], // examples only apply to funding schemes
    ["Funding scheme", "", "", false],
  ])("%s, example %j, contact %j -> %s", (category, exampleReference, name, expected) => {
    expect(isInNetwork({ category, exampleReference, person: { ...person, name } })).toBe(expected);
  });
});

describe("published catalogue", () => {
  it("has unique, DOM-safe ids", () => {
    const ids = opportunities.map((o) => o.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9_-]+$/);
  });

  it("only contains valid dates and safe links", () => {
    for (const o of opportunities) {
      expect(o.date === "" || validDate(o.date) === o.date).toBe(true);
      expect(o.person.linkedinUrl === "" || safeLinkedinUrl(o.person.linkedinUrl) !== "").toBe(true);
    }
  });
});

describe("cityName", () => {
  it("maps aliases to one canonical city", () => {
    expect(cityName("Wien, Austria")).toBe(cityName("Vienna, Austria"));
  });

  it("keeps unknown places as written", () => {
    expect(cityName("Europe, Online")).toBe("Europe");
  });

  it("distinguishes Cambridge in the UK from Cambridge in Massachusetts", () => {
    expect(cityName("Cambridge, Mbretëri e Bashkuar")).toBe("Cambridge");
    expect(cityName("Cambridge, MA, USA")).toBe("Cambridge (Massachusetts)");
    expect(cityName("Cambridge (Massachusetts), SHBA")).toBe("Cambridge (Massachusetts)");
  });
});

describe("safeWebUrl", () => {
  it.each([
    ["https://www.uni-wien.ac.at/phd", "https://www.uni-wien.ac.at/phd"],
    ["http://example.org/call", "http://example.org/call"],
    ["javascript:alert(1)", ""],
    ["mailto:someone@example.org", ""],
    ["www.example.org", ""],
    ["", ""],
  ])("%s -> %j", (input, expected) => {
    expect(safeWebUrl(input)).toBe(expected);
  });
});
