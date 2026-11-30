import curatedCsv from "./curated-opportunities.csv?raw";
import { profileOf, profilesOf } from "./profiles.js";
import { csvToObjects, missingColumns, splitList } from "./csv.js";

// `npm run opportunities:sync` writes the Google Sheet export here (git-ignored).
// The catalogue also works with only the curated listings.
const generatedCsv = Object.values(
  import.meta.glob<string>("./opportunities.generated.csv", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
)[0];
for (const csv of [curatedCsv, generatedCsv]) {
  if (csv === undefined) continue;
  const missing = missingColumns(csv);
  if (missing.length) {
    throw new Error(
      `[opportunities] CSV is missing required column(s): ${missing.join(", ")}`,
    );
  }
}

export type Opportunity = {
  id: string;
  title: string;
  /** Family of similar schemes shown as one block (optional `group` column), e.g. ERC, or "". */
  group: string;
  fields: string[];
  /** Profiles of people the opportunity is for; see profiles.js. */
  profiles: string[];
  /** ISO date (YYYY-MM-DD), or "" when the row has no valid date. */
  date: string;
  openingDate?: string;
  additionalDeadline?: string;
  callNote?: string;
  location: string;
  category: string;
  description: string;
  fundingType?: string;
  exampleReference?: string;
  eligibility?: string;
  benefits?: string;
  application?: string;
  /** Official call / programme page (optional `url` column), validated http(s), or "". */
  url: string;
  person: {
    name: string;
    title: string;
    /** Validated https LinkedIn URL, or "". */
    linkedinUrl: string;
  };
};

export const isFundingScheme = (opportunity: Pick<Opportunity, "category">) =>
  opportunity.category.toLowerCase() === "funding scheme";

/** Funding rows whose `funding_type` starts with "Bursë shtetërore". */
export const isGovernmentScholarship = (opportunity: Pick<Opportunity, "category" | "fundingType">) =>
  isFundingScheme(opportunity) &&
  (opportunity.fundingType ?? "").toLowerCase().startsWith("bursë shtetërore");

/** Filter categories: the listing's own, plus Bursë shtetërore for state scholarships. */
export const filterCategoriesOf = (opportunity: Pick<Opportunity, "category" | "fundingType">) =>
  [opportunity.category, ...(isGovernmentScholarship(opportunity) ? ["Bursë shtetërore"] : [])];

/** The fictional example person shown for a funding scheme, or "". */
export const exampleReferenceOf = (opportunity: Pick<Opportunity, "category" | "exampleReference">) =>
  isFundingScheme(opportunity) ? (opportunity.exampleReference ?? "") : "";

type NetworkInput = Pick<Opportunity, "category" | "exampleReference" | "person">;

/** People linked to the opportunity in the network: its contact and/or example reference. */
export function networkPeopleOf(opportunity: NetworkInput) {
  const { name, title } = opportunity.person;
  const example = exampleReferenceOf(opportunity);
  return [
    ...(name ? [{ name, role: title }] : []),
    ...(example ? [{ name: example, role: "Shembull (person fiktiv)" }] : []),
  ];
}

/** Whether the opportunity is linked to a contact or reference in the network graph. */
export const isInNetwork = (opportunity: NetworkInput) => networkPeopleOf(opportunity).length > 0;

const warn = (message: string) => console.warn(`[opportunities] ${message}`);
const buildDate = new Date().toISOString().slice(0, 10);

export function formatOpportunityDate(value: string, month: "short" | "long" = "long") {
  return new Intl.DateTimeFormat("sq-AL", {
    day: "numeric",
    month,
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}

export function deadlineText(opportunity: Opportunity, month: "short" | "long" = "long") {
  if (opportunity.date) return formatOpportunityDate(opportunity.date, month);
  return opportunity.callNote || (isFundingScheme(opportunity) ? "Sipas thirrjes" : "Pa afat");
}

export function nextDeadline(first: string, additional: string, today = buildDate) {
  return additional > first && (!first || first < today) ? additional : first;
}

/** Returns the date if it is a real calendar date in YYYY-MM-DD form, else "". */
export function validDate(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const parsed = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
    ? value
    : "";
}

/** Only https links to linkedin.com are allowed into href attributes. */
export function safeLinkedinUrl(value: string): string {
  if (!value) return "";
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (
      url.protocol === "https:" &&
      (host === "linkedin.com" || host.endsWith(".linkedin.com"))
    ) {
      return url.href;
    }
  } catch {
    // fall through
  }
  return "";
}

/** Official links may point anywhere, but only over http(s). */
export function safeWebUrl(value: string): string {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    // fall through
  }
  return "";
}

/** Ids end up in DOM ids, so keep them to a safe slug. */
const toSlug = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

const seenIds = new Set<string>();
const opportunities: Opportunity[] = [];

// Legacy examples can still be present in an existing Google Sheet.
const demoTitles = new Map([
  ["phd-earth", "PhD in Earth System Science"],
  ["masters-data", "MSc in Data Science"],
  ["internship-policy", "Research Internship in Public Policy"],
  ["funding-mobility", "Early-Career Research Mobility Grant"],
  ["conference-ai", "Responsible AI Research Conference"],
  ["postdoc-ai", "Postdoctoral Researcher in Responsible AI"],
  ["training-gis", "Applied GIS for Environmental Research"],
  ["demo-01-1", "PhD in Machine Learning"],
  ["demo-01-2", "Symposium on Machine Learning"],
]);
const sheetRows = generatedCsv
  ? csvToObjects(generatedCsv).filter((row) => demoTitles.get(row.id) !== row.title)
  : [];

for (const row of [...sheetRows, ...csvToObjects(curatedCsv)]) {
  if (row.status !== "published") continue;

  const title = row.title ?? "";
  if (!title) {
    warn(`Skipping published row without a title (id "${row.id ?? ""}").`);
    continue;
  }

  const location = row.location?.trim();
  if (!location) {
    warn(`Skipping published row without a location (id "${row.id ?? ""}").`);
    continue;
  }

  const baseId = toSlug(row.id ?? "") || toSlug(title) || "opportunity";
  let id = baseId;
  for (let n = 2; seenIds.has(id); n += 1) id = `${baseId}-${n}`;
  if (id !== row.id) warn(`Id "${row.id ?? ""}" normalised to "${id}".`);
  seenIds.add(id);

  const firstDeadline = validDate(row.date ?? "");
  const additionalDeadline = validDate(row.additional_deadline ?? "");
  const openingDate = validDate(row.opening_date ?? "");
  for (const [column, value] of [
    ["date", firstDeadline],
    ["additional_deadline", additionalDeadline],
    ["opening_date", openingDate],
  ]) {
    if (row[column] && !value) warn(`Invalid ${column} "${row[column]}" for "${id}".`);
  }
  const date = nextDeadline(firstDeadline, additionalDeadline);

  const url = safeWebUrl(row.url ?? "");
  if (row.url && !url) warn(`Rejected invalid official URL for "${id}".`);

  const linkedinUrl = safeLinkedinUrl(row.linkedin_url ?? "");
  if (row.linkedin_url && !linkedinUrl) {
    warn(`Rejected non-LinkedIn or non-https URL for "${id}".`);
  }

  // Older sheets tag the profile among the fields.
  const fieldTags = splitList(row.fields);
  const profileTags = splitList(row.profiles);
  for (const tag of profileTags) {
    if (!profileOf(tag)) warn(`Unknown profile "${tag}" for "${id}".`);
  }

  opportunities.push({
    id,
    title,
    group: row.group ?? "",
    fields: fieldTags.filter((tag) => !profileOf(tag)),
    profiles: profilesOf([...profileTags, ...fieldTags, row.category ?? ""]),
    date,
    openingDate,
    additionalDeadline: additionalDeadline > date ? additionalDeadline : "",
    callNote: row.call_note,
    location,
    category: row.category || "Tjetër",
    description: row.description ?? "",
    fundingType: row.funding_type,
    exampleReference: row.example_reference,
    eligibility: row.eligibility,
    benefits: row.benefits,
    application: row.application,
    url,
    person: {
      name: row.person_name ?? "",
      title: row.person_title ?? "",
      linkedinUrl,
    },
  });
}

/**
 * Order: upcoming deadlines (soonest first), then undated items, then passed
 * deadlines (most recent first). "Today" is the build date; the catalogue's
 * date filter re-evaluates deadlines in the browser.
 */
export function compareOpportunities(
  a: Pick<Opportunity, "date">,
  b: Pick<Opportunity, "date">,
  today = new Date().toISOString().slice(0, 10),
): number {
  const group = (date: string) => (!date ? 1 : date >= today ? 0 : 2);
  const ga = group(a.date);
  const gb = group(b.date);
  if (ga !== gb) return ga - gb;
  if (ga === 0) return a.date.localeCompare(b.date);
  if (ga === 2) return b.date.localeCompare(a.date);
  return 0;
}

opportunities.sort((a, b) => compareOpportunities(a, b));

/** Blocks of listings sharing a group, in list order; other listings stand alone. */
export function groupOpportunities<T extends Pick<Opportunity, "id" | "group">>(items: T[]) {
  const blocks = new Map<string, { name: string; items: T[] }>();
  for (const item of items) {
    const slug = item.group && toSlug(item.group);
    const key = slug ? `group:${slug}` : `single:${item.id}`;
    const block = blocks.get(key);
    if (block) block.items.push(item);
    else blocks.set(key, { name: slug ? item.group : "", items: [item] });
  }
  return [...blocks.values()];
}

export default opportunities;
