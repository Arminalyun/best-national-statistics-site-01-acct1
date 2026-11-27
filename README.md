# Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arminalyun/best-national-statistics-site-01-acct1/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arminalyun/best-national-statistics-site-01-acct1/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/)

The people, the economy and the land of Indonesia — a national statistics site
where every figure is real, sourced and dated. Built for the [make.fun best
national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539/).

## What it is

Eight sections, all reachable by link, all working in a desktop browser and on
a phone:

- **Overview** — the country in four big numbers, the decade in two charts, and
  what changed between 2015 and 2024.
- **Population** — 283.5 million people, growth slowing to 0.81% a year, cities
  now holding 58.8% of the country.
- **Economy** — a $1.40 trillion economy growing about 5% a year, GDP per
  capita (PPP) up 64% in nine years.
- **Prices & jobs** — inflation 2.2%, unemployment 3.3%, a 145 million-strong
  labour force.
- **People** — life expectancy 71.3 years after a pandemic dip, fertility near
  replacement, poverty at $3.00 a day down from 21.6% to 5.4%, Internet use
  more than tripled.
- **Environment** — half the land is forest, air pollution down since 2015,
  energy use up 45%.
- **Compare** — Indonesia next to nine neighbours and big economies, with a
  sortable table and charts you can filter by country.
- **Sources & method** — where every number came from, and what is missing.

## Where the numbers come from

Every figure is from the [World Bank Open Data
API](https://api.worldbank.org/v2/) (fetched 27 Nov 2026) and baked into the
site's own files — nothing is fetched from the network while you read it. Each
chart and card names its indicator code and the years it covers; where the
Bank's coverage ends early (school enrolment stops at 2018, renewable
electricity at 2021, air pollution at 2023), the page says so instead of
stretching the line.

## How it is built

Plain static files under `app/` — no framework, no build step, no network
request. Charts are hand-rolled SVG from `app/charts.js`; pages are built by
`app/views.js` from the baked data in `app/data.js`; `app/main.js` routes the
hash pages and wires the sortable table and country toggles. `main.ts` (Node
22, standard library only) copies `app/` and `screenshots/` to `/output` and
writes `dossier.json` with the vendored make.fun library.

## Run it

```sh
# serve app/ with any static server, then open http://localhost:8080/
# build the hand-in the grader sees:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
