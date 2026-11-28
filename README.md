[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/goldbee2303-cyber/makefun-natstats-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/goldbee2303-cyber/makefun-natstats-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Nihon Numbers — Japan in numbers

Entry for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

A national statistics site for Japan, original and working, running offline in a web browser on a desktop and on a phone from its own static files. Four pages, each reached by a link: Overview (6 key indicators + population trend), Population (trend, age structure, births/deaths), Economy (GDP, growth, sectors, trade), and Prefectures (all 47 in a sortable, searchable table). Every figure is real, shown with its source and year — nothing is estimated. Charts are hand-written SVG; every control works.

## Figures (all sourced on the site)
- Population 123,802,000 (1 Oct 2024, Statistics Bureau of Japan)
- GDP $4.19 trillion / ¥609.29 trillion (World Bank, current vintage Nov 2026 / Cabinet Office first release, 2024)
- GDP per capita $33,797 (World Bank, current vintage, 2024)
- Unemployment 2.5% (2024, Statistics Bureau of Japan)
- Relative poverty 15.0% (income year 2024, MHLW)
- CPI +2.7% (2024, Statistics Bureau of Japan)
- Life expectancy 84.04 years (MHLW, 2024)
- All 47 prefectures with population, area and density (Statistics Bureau of Japan / GSI)

## Run
```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, the kit's copy unchanged). Serve `app/` with any static server and open `app/index.html`.

## Files
- `app/` — the site (index.html, population.html, economy.html, prefectures.html, data.js, charts.js, style.css). No network: every file it loads is under `app/`.
- `screenshots/` — 4 real renders (overview, economy, prefectures, phone).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `LICENSE` — MIT.
