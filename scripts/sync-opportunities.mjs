import { writeFile, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { missingColumns } from '../src/data/csv.js';

const CSV_URL = process.env.OPPORTUNITIES_CSV;
// --optional (used by `npm run dev`): warn and keep going if the download
// fails, instead of stopping the dev server. Builds stay strict.
const OPTIONAL = process.argv.includes('--optional');

// Git-ignored; the catalogue combines this export with its curated listings.
const DATA_PATH = fileURLToPath(
  new URL('../src/data/opportunities.generated.csv', import.meta.url),
);

function getCsvUrl(value) {
  const url = new URL(value);

  if (url.hostname !== 'docs.google.com') {
    return url.href;
  }

  // Already a published CSV link
  if (url.searchParams.get('output') === 'csv') {
    return url.href;
  }

  const match = url.pathname.match(
    /\/spreadsheets\/d\/([^/]+)/
  );

  if (!match) {
    throw new Error('Invalid Google Sheets URL.');
  }

  const spreadsheetId = match[1];

  const gid =
    url.searchParams.get('gid') ||
    new URLSearchParams(url.hash.slice(1)).get('gid') ||
    '0';

  return (
    `https://docs.google.com/spreadsheets/d/${spreadsheetId}` +
    `/export?format=csv&gid=${encodeURIComponent(gid)}`
  );
}

async function main() {
  if (!CSV_URL) {
    await rm(DATA_PATH, { force: true });
    console.warn(
      'OPPORTUNITIES_CSV not set — using the curated catalogue.'
    );
    return;
  }

  const downloadUrl = getCsvUrl(CSV_URL);

  console.log('Downloading opportunities from Google Sheets...');

  const response = await fetch(downloadUrl, {
    redirect: 'follow',
    signal: AbortSignal.timeout(30000),
    headers: {
      'User-Agent': 'akademix.illyrianbrains.org-build',
    },
  });

  if (!response.ok) {
    throw new Error(`CSV download failed: HTTP ${response.status}`);
  }

  const csv = await response.text();

  if (!csv.trim() || /^\s*</.test(csv)) {
    throw new Error(
      'Invalid CSV response. Check Google Sheets sharing permissions.'
    );
  }

  const missing = missingColumns(csv);
  if (missing.length) {
    throw new Error(
      `Sheet is missing required column(s): ${missing.join(', ')}. ` +
        'Check the header row of the Google Sheet.',
    );
  }

  await mkdir(dirname(DATA_PATH), { recursive: true });
  await writeFile(DATA_PATH, csv, 'utf8');

  console.log('Updated src/data/opportunities.generated.csv');
}

main().catch((err) => {
  if (OPTIONAL) {
    console.warn(`Opportunities sync skipped: ${err.message}`);
    return;
  }
  console.error(err.message);
  process.exit(1);
});
