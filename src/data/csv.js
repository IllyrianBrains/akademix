/** Columns the opportunities sheet must have (order does not matter). */
export const OPPORTUNITY_COLUMNS = [
  "id",
  "status",
  "title",
  "fields",
  "date",
  "location",
  "category",
  "description",
  "person_name",
  "person_title",
  "linkedin_url",
];

const stripBom = (text) => (text.charCodeAt(0) === 0xfeff ? text.slice(1) : text);

export function parseCsv(input) {
  const text = stripBom(input);
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') quoted = false;
      else field += character;
    } else if (character === '"') quoted = true;
    else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (character !== "\r") field += character;
  }

  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

/** Returns the required columns missing from the CSV header row. */
export function missingColumns(text, required = OPPORTUNITY_COLUMNS) {
  const [header = []] = parseCsv(text);
  const present = new Set(header.map((value) => value.trim()));
  return required.filter((column) => !present.has(column));
}

export function csvToObjects(text) {
  const [header = [], ...rows] = parseCsv(text);
  const headers = header.map((value) => value.trim());
  return rows
    .filter((row) => row.some((value) => value.trim()))
    .map((row) =>
      Object.fromEntries(
        headers.map((key, index) => [key, (row[index] || "").trim()]),
      ),
    );
}

export const splitList = (value = "") =>
  value
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);
