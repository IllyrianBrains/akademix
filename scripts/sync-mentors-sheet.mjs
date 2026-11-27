// Builds src/data/mentors.json from the same Google Sheet the main website uses
// for its member directory (illyrianbrains.org/anetaret), so mentor data never
// sits in git — this file is regenerated on every dev/build and is gitignored.
//
// Set MEMBERS_SHEET_CSV_URL to the sheet's published-CSV link (in .env locally,
// as a repo secret in CI — never commit it, it's not meant to be public).
//
// A member becomes a public mentor only when BOTH columns say "ok":
//   status — the website's existing review flag (member is public at all)
//   mentor — consent to be listed as a mentor (new column; blank = not a mentor)
// Optional mentoring columns: mentor-description (public, mentoring-focused
// profile text), mentor-experience (years), mentor-tools, languages, company,
// and available
// ("no" hides the "available" badge; anything else = available).
// Fields come from fieldsOfExpertise (comma-separated) + specialty
// (semicolon-separated), same as the website. "email" is never read.
//
// Runs automatically before `dev`/`build` (see package.json) — re-run by hand
// with: npm run mentors:sync

import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const CSV_URL = process.env.MEMBERS_SHEET_CSV_URL;
const DATA_PATH = fileURLToPath(
  new URL('../src/data/mentors.json', import.meta.url),
);

function parseCsv(text) {
  const rows = [];
  let row = [],
    field = '',
    inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (c === '\r') {
      /* skip, \n handles the line break */
    } else field += c;
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const splitList = (value, separator = ';') =>
  (value || '')
    .split(separator)
    .map((v) => v.trim())
    .filter(Boolean);
const isOk = (value) => (value || '').trim().toLowerCase() === 'ok';
const yearsFrom = (value) => {
  const match = String(value || '').match(/\d+(?:[.,]\d+)?/);
  return match ? Number.parseFloat(match[0].replace(',', '.')) : undefined;
};
// Bios in the sheet came from the forum and still carry <br> and HTML entities.
const plainText = (value) =>
  value
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

function mentorsFromCsv(text) {
  const [header, ...records] = parseCsv(text);
  const col = (name) => header.indexOf(name);
  const idx = Object.fromEntries(
    [
      'name',
      'username',
      'city',
      'country',
      'fieldsOfExpertise',
      'specialty',
      'bio',
      'mentor-description',
      'mentor-experience',
      'mentor-tools',
      'title',
      'company',
      'linkedinUrl',
      'avatar',
      'languages',
      'available',
      'status',
      'mentor',
    ].map((name) => [name, col(name)]),
  );
  for (const required of ['name', 'username', 'mentor']) {
    if (idx[required] === -1)
      throw new Error(
        `Sheet header must include a "${required}" column. Got: ${header.join(', ')}`,
      );
  }
  const get = (r, i) => (i === -1 ? '' : (r[i] || '').trim());

  return records
    .filter(
      (r) =>
        get(r, idx.name) &&
        isOk(get(r, idx.status)) &&
        isOk(get(r, idx.mentor)),
    )
    .map((r) => {
      const name = get(r, idx.name);
      const expertiseFields = [
        ...new Set(splitList(get(r, idx.fieldsOfExpertise), ',')),
      ];
      const specialties = [...new Set(splitList(get(r, idx.specialty)))];
      const fields = [...new Set([...expertiseFields, ...specialties])];
      const location = [get(r, idx.city), get(r, idx.country)]
        .filter(Boolean)
        .join(', ');
      const bio = plainText(get(r, idx.bio));
      const mentorDescription = plainText(get(r, idx['mentor-description']));
      const mentorExperience = yearsFrom(get(r, idx['mentor-experience']));
      const mentorTools = get(r, idx['mentor-tools'])
        .split(/[;,]/)
        .map((tool) => tool.trim())
        .filter(Boolean);
      return {
        id: get(r, idx.username),
        name,
        initials: name
          .split(/\s+/)
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        role: get(r, idx.title) || 'Anëtar i rrjetit',
        ...(get(r, idx.company) && { company: get(r, idx.company) }),
        location,
        ...(get(r, idx.city) && { city: get(r, idx.city) }),
        expertiseFields,
        specialties,
        fields,
        languages: splitList(get(r, idx.languages)),
        bio,
        ...(mentorDescription && { mentorDescription }),
        ...(mentorExperience !== undefined && { mentorExperience }),
        ...(mentorTools.length && { mentorTools }),
        ...(get(r, idx.linkedinUrl) && { linkedin: get(r, idx.linkedinUrl) }),
        available: get(r, idx.available).toLowerCase() !== 'no',
        ...(get(r, idx.avatar) && { photo: get(r, idx.avatar) }),
      };
    });
}

async function main() {
  if (!CSV_URL) {
    console.warn(
      'MEMBERS_SHEET_CSV_URL not set — writing an empty mentors.json, the site will show demo profiles. Set it in .env (locally) or as a repo secret (CI) to load real mentors.',
    );
    await writeFile(DATA_PATH, '[]\n');
    return;
  }
  const response = await fetch(CSV_URL, {
    headers: { 'User-Agent': 'mentoring.illyrianbrains.org-build' },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const mentors = mentorsFromCsv(await response.text());
  await writeFile(DATA_PATH, JSON.stringify(mentors, null, 2) + '\n');
  console.log(`Wrote ${mentors.length} mentor(s) to src/data/mentors.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
