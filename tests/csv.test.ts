import { describe, expect, it } from "vitest";
import {
  csvToObjects,
  missingColumns,
  OPPORTUNITY_COLUMNS,
  parseCsv,
  splitList,
} from "../src/data/csv.js";

describe("parseCsv", () => {
  it("parses quoted fields with commas, newlines and escaped quotes", () => {
    const text = 'a,b,c\n"Vienna, Austria","line 1\nline 2","say ""hi"""\n';
    expect(parseCsv(text)).toEqual([
      ["a", "b", "c"],
      ["Vienna, Austria", "line 1\nline 2", 'say "hi"'],
    ]);
  });

  it("handles CRLF line endings and a missing trailing newline", () => {
    expect(parseCsv("a,b\r\n1,2\r\n3,4")).toEqual([
      ["a", "b"],
      ["1", "2"],
      ["3", "4"],
    ]);
  });

  it("strips a UTF-8 byte order mark", () => {
    const [header] = parseCsv("﻿id,title\n1,x");
    expect(header[0]).toBe("id");
  });
});

describe("csvToObjects", () => {
  it("maps rows to trimmed objects and skips blank rows", () => {
    const rows = csvToObjects("id, title \n 1 , First \n,\n2,Second");
    expect(rows).toEqual([
      { id: "1", title: "First" },
      { id: "2", title: "Second" },
    ]);
  });

  it("fills missing trailing cells with empty strings", () => {
    expect(csvToObjects("a,b,c\n1")).toEqual([{ a: "1", b: "", c: "" }]);
  });
});

describe("missingColumns", () => {
  it("returns nothing when all required columns are present", () => {
    expect(missingColumns(OPPORTUNITY_COLUMNS.join(",") + "\n")).toEqual([]);
  });

  it("lists the columns that are missing", () => {
    const header = OPPORTUNITY_COLUMNS.filter((c) => c !== "date").join(",");
    expect(missingColumns(header)).toEqual(["date"]);
  });
});

describe("splitList", () => {
  it("splits on semicolons and drops empty items", () => {
    expect(splitList(" Physics ; ;Climate Science;")).toEqual([
      "Physics",
      "Climate Science",
    ]);
  });
});
