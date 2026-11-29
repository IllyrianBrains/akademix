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

Opportunities come from a Google Sheet.

- Set `OPPORTUNITIES_CSV` to the sheet's share link or its published CSV link — in a
  local `.env` file for development, and as a repository secret for deployment.
- `npm run opportunities:sync` (run automatically before `dev` and `build`) downloads it
  to `src/data/opportunities.generated.csv`, which is git-ignored.
- Without `OPPORTUNITIES_CSV`, the committed demo file `src/data/opportunities.csv` is
  used. It contains demonstration entries only.
- In `dev`, a failed download only prints a warning. In `build`, it fails the build.

The sheet's first row must contain these columns (any order):

| Column | Notes |
| --- | --- |
| `id` | Unique, short id. Normalised to `a-z0-9-`; duplicates get a suffix. |
| `status` | Only rows with `published` appear on the site. |
| `title` | Required; rows without a title are skipped. |
| `fields` | Separate multiple fields with `;`. |
| `date` | Deadline as `YYYY-MM-DD`. Empty or invalid dates show as "Pa afat". |
| `location` | `City, Country`. The city is placed on the map if it is listed in `src/data/cities.ts`. |
| `category` | e.g. `PhD application`, `Masters application`, `Internship application`, `Funding deadline`, `Conference`. |
| `description` | Public text. Do not put private contacts here. |
| `person_name`, `person_title` | Public contact person for the opportunity. |
| `linkedin_url` | Optional. Only `https://` links on `linkedin.com` are shown. |
| `url` | Optional column: link to the official call or programme page (`http(s)` only). Shown as "Thirrja zyrtare". |

Problems found in the sheet (invalid dates, rejected links, renamed ids, cities missing
from the map) are printed as warnings during the build. A missing column stops the build.

## What the site generates

- `/` — catalogue with filters. The filter state is kept in the URL (`?query=`, `category`,
  `field`, `location`, `deadline`, `city`), so a filtered view can be shared. The map popups
  and the contact graph set the `city` filter.
- `/mundesi/<id>/` — one page per opportunity, for sharing and search engines.
- `/mundesi/<id>.ics` — calendar file for the deadline (all-day, reminder 7 days before).
- `/rss.xml` — feed of all published opportunities.

## Statistika

The standalone `/statistika/` page uses Chart.js. Opportunity figures are computed from
the catalogue. Member figures come from `src/data/network-statistics.json`: publish only
approved aggregate data, never individual records; groups under 5 are hidden. While
`"demo": true` is set, the page labels the member figures as demonstration data.

## Deploy

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`, which runs
`npm run build` (type check, tests, build) with the `OPPORTUNITIES_CSV` secret. The workflow
also runs daily at 05:00 UTC so new sheet rows go live without a commit (GitHub pauses
scheduled workflows after 60 days without repository activity).
The custom domain is set in `public/CNAME`.
