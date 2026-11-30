# Akademix

Public Astro website for academic opportunities and collaboration, by Illyrian Brains.
Live at <https://akademix.illyrianbrains.org> (Albanian interface).

The growing academic network is private: no member directory, profiles or member data
are included. Keep membership records outside this repository and hosting platform.
Contributions open an email draft to the Illyrian Brains address; there is no backend
and nothing is published automatically.

## Run

Requires Node 22.12+ (see `.nvmrc`).

```sh
npm install
npm run dev      # syncs the sheet (if configured), then starts the dev server
npm test         # unit tests (vitest)
npm run build    # type check + tests + static build into dist/
```

## Opportunities data

Opportunities come from the curated catalogue and an optional Google Sheet.

- Set `OPPORTUNITIES_CSV` to the sheet's share link or its published CSV link — in a
  local `.env` file for development, and as a repository secret for deployment.
- `npm run opportunities:sync` (run automatically before `dev` and `build`) downloads it
  to `src/data/opportunities.generated.csv`, which is git-ignored.
- Without `OPPORTUNITIES_CSV`, the sync removes any previous local sheet export
  and the site uses only `src/data/curated-opportunities.csv`. Legacy demo entries
  from existing sheets are excluded from the catalogue.
- Use the `Funding scheme` category for recurring funding programmes. Their official
  links provide call-specific deadlines and eligibility.
- Every listing asks past winners to get in touch by email, so they can help people in
  the network apply.
- The main audience is Albanian students, researchers and communities in Albania, Kosovo,
  North Macedonia and the diaspora. Before publishing, confirm eligibility on the official
  page and name the eligible countries in `eligibility`. Archive listings this audience
  cannot use.
- In `dev`, a failed download only prints a warning. In `build`, it fails the build.

The sheet's first row must contain these columns (any order):

| Column | Notes |
| --- | --- |
| `id` | Unique, short id. Normalised to `a-z0-9-`; duplicates get a suffix. |
| `status` | Only rows with `published` appear on the site. Use `archived` to keep a listing without showing it. |
| `title` | Required; rows without a title are skipped. |
| `fields` | Separate detailed tags with `;`. The catalogue filter groups them according to `src/data/field-groups.js` and listings display the original tags. |
| `profiles` | Optional, separate with `;`: `Student bachelor`, `Student master`, `Doktorant`, `Pasdoktorant`, `Studiues me përvojë`, `Startup dhe kompani`, `Institucion`, `Shoqata Akademike`. Who the opportunity is for; shown as tags and in the Profili filter. Every `Funding scheme` needs at least one. |
| `group` | Optional. The family a scheme belongs to, e.g. `ERC`. Listings with the same group are stacked as one block in the catalogue, across the sheet and the curated file. |
| `date` | Deadline as `YYYY-MM-DD`. Empty or invalid dates show as "Pa afat". |
| `opening_date`, `additional_deadline` | Optional ISO dates for the call opening and a later submission cut-off. After the first cut-off passes, the later one becomes the primary deadline on the next build. |
| `call_note` | Optional short public timing note, such as a provisional date or pending announcement. |
| `location` | Required for publication. Use `City, Country` for a specific site, the applicable country or region for wider opportunities, or `Online` for remote opportunities. Cities listed in `src/data/cities.ts` appear on the map. |
| `category` | e.g. `PhD application`, `Masters application`, `Internship application`, `Funding deadline`, `Conference`. |
| `description` | Public text. Do not put private contacts here. |
| `eligibility`, `benefits`, `application` | Optional public details on who can apply, what the opportunity provides, and how to apply. |
| `funding_type` | Optional award type for `Funding scheme` entries, such as `Grant kërkimor` or `Bursë studimi`. Appears before eligibility, coverage and application. Start it with `Bursë shtetërore` to show the state-scholarship badge in the catalogue. |
| `example_reference` | Optional fictional name shown as a labelled example on funding details. Use the surname `Example`. |
| `person_name`, `person_title` | Public contact person for the opportunity. |
| `linkedin_url` | Optional. Only `https://` links on `linkedin.com` are shown. |
| `url` | Optional column: link to the official call or programme page (`http(s)` only). Shown as "Thirrja zyrtare". |

Problems found in the sheet (invalid dates, rejected links, renamed ids, cities missing
from the map) are printed as warnings during the build. A missing column stops the build.

## What the site generates

- `/` — catalogue with filters. Profile, category, field, location and date accept
  several choices, and a listing must match every filter that is set. Profili, Kategoria and Fusha
  can match any or all choices (`profileMatch`, `categoryMatch`, `fieldMatch`). The filter state is kept in the URL (`?query=`, `profile`, `category`,
  `field`, `location`, `deadline`, `network`, `city`), so a filtered view can be shared. The
  `location` filter groups by country. City map popups and the contact graph can set the `city` filter.
  The map and the funding deadlines show only the opportunities matching the filters.
  Listings sharing a `group` form one block, with the best fit for the filters in front:
  a title matching the search, then a deadline that has not passed, then more of the selected
  choices, then fewer other ones. Pages show ten blocks.
- `/mundesi/<id>/` — one page per opportunity, for sharing and search engines.
- `/mundesi/<id>.ics` — calendar file for the deadline (all-day, reminder 7 days before).
- `/rss.xml` — feed of all published opportunities.
- `/trajnime/` — training resources, edited by hand in `src/data/trainings.ts`.

European listings (`Evropë`) appear on the map at Brussels, and national listings (for example `Kosovë`) appear on the map at the capital set in
`src/components/OpportunityMap.astro`.

## Statistika

The standalone `/statistika/` page uses Chart.js. Catalogue figures are computed at build time
from the published opportunities (`src/data/opportunity-statistics.ts`): counts by category,
country (last part of `location`), field and deadline month, plus open/passed deadlines
relative to the build date. The career-path diagram on the same page is the exception:
its figures are entered by hand, with sources, in `src/data/career-paths.ts`.

## Deploy

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`, which runs
`npm run build` (type check, tests, build) with the `OPPORTUNITIES_CSV` secret. The workflow
also runs daily at 05:00 UTC so new sheet rows go live without a commit (GitHub pauses
scheduled workflows after 60 days without repository activity).
The custom domain is set in `public/CNAME`.
