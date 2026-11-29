import { describe, expect, it } from "vitest";
import { deadlineCalendar, escapeIcsText, foldIcsLine } from "../src/data/ics";

describe("escapeIcsText", () => {
  it("escapes special characters and newlines", () => {
    expect(escapeIcsText("a\\b; c, d\ne")).toBe("a\\\\b\\; c\\, d\\ne");
  });
});

describe("foldIcsLine", () => {
  it("leaves short lines alone", () => {
    expect(foldIcsLine("SUMMARY:short")).toBe("SUMMARY:short");
  });

  it("folds long lines at 75 octets without splitting multi-byte characters", () => {
    const line = `DESCRIPTION:${"ë".repeat(100)}`;
    const folded = foldIcsLine(line);
    const encoder = new TextEncoder();
    for (const part of folded.split("\r\n")) {
      expect(encoder.encode(part).length).toBeLessThanOrEqual(75);
    }
    expect(folded.replaceAll("\r\n ", "")).toBe(line);
  });
});

describe("deadlineCalendar", () => {
  const ics = deadlineCalendar({
    uid: "phd-earth@akademix.illyrianbrains.org",
    date: "2027-12-31",
    summary: "Afati: PhD, Earth",
    description: "Line 1\nLine 2",
    location: "Vienna, Austria",
    url: "https://akademix.illyrianbrains.org/mundesi/phd-earth/",
    stamp: new Date("2026-11-29T10:00:00.000Z"),
  });

  it("is an all-day event ending the next day, across a year boundary", () => {
    expect(ics).toContain("DTSTART;VALUE=DATE:20271231\r\n");
    expect(ics).toContain("DTEND;VALUE=DATE:20280101\r\n");
  });

  it("uses CRLF line endings and escapes text fields", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics).toContain("SUMMARY:Afati: PhD\\, Earth\r\n");
    expect(ics).toContain("DESCRIPTION:Line 1\\nLine 2\r\n");
    expect(ics).toContain("DTSTAMP:20261129T100000Z\r\n");
  });
});
