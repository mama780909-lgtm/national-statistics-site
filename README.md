# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mama780909-lgtm/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mama780909-lgtm/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Stateside Numbers** — a statistical almanac of the United States that runs in a web browser from its own static files, with no build step and no network request. It opens on the country at a glance: 340.1 million people, a $29.75 trillion economy, 4.0% unemployment and 78.5 years of life expectancy, each figure credited to the agency that counted it.

Four pages, each reached from the nav:

- **Overview** — eight headline indicator cards (population, GDP, income, jobs, inflation, schooling, life expectancy), a line chart of a century of population growth, and the fastest-growing states since 2020.
- **Economy** — GDP by year as columns, output by industry as bars, and unemployment against inflation in paired columns with the full 2015–2024 table underneath.
- **People** — the fifteen largest states with their share of the nation, the population by age band, and a short fact list (median age, urban share, households, largest city).
- **Society** — everyday prices from milk to a median home, how far schooling goes, a life-expectancy chart showing the pandemic dip and recovery, and health indicators from infant mortality to the uninsured rate.

Every figure travels with its source and year, in the small source line under each chart and table. The site's source is split by job under `app/`: `data.js` (every series and its citation), `charts.js` (the SVG chart builders), `views.js` (the four pages) and `main.js` (the hash router), styled by `style.css`.

## Run it

Serve `app/` with the small development server and open it in a browser:

```sh
node serve.ts          # http://localhost:8080
```

Or rehearse the hand-in exactly as the grader runs it (copies `app/` and `screenshots/` out and writes `dossier.json` with the vendored make.fun library in `vendor/`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The screenshots in `screenshots/` are real renders of this site's own code (three desktop views at 1280×800 and the Society page at a 390×844 phone size); `shots.json` lists which view each one shows.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
