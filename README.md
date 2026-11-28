# WorldLedger v2 — National Statistics, Open & Sourced

![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)
![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/vjmunggahari-ui/best-national-statistics-site-20261126-0539-v2-ono10/rank.svg)
![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/vjmunggahari-ui/best-national-statistics-site-20261126-0539-v2-ono10/reward.svg)

14 countries, 12 indicators, 168 sourced figures — every number with its year and source.

## What it is

A static national-statistics site: pick a country and see its KPI strip; compare any 2–4 countries side by side; follow 5-year trends (2019–2023) for GDP per capita and life expectancy; rank all 14 countries with a live search, sortable columns and a per-capita toggle; and read full sources, coverage accounting and honest limits on the Sources & methods page.

## Coverage

- **14 countries:** United States, China, India, Japan, Germany, United Kingdom, France, Brazil, Indonesia, Nigeria, Egypt, Mexico, Canada, Australia
- **12 indicators:** population, GDP, GDP per capita, life expectancy, adult literacy, unemployment, inflation, CO2 per capita, internet users, median age, urban share, HDI
- **Sources:** World Bank WDI, UN World Population Prospects, UN World Urbanization Prospects, IMF WEO, UNESCO UIS, Global Carbon Budget, UNDP HDR
- **Trends:** GDP per capita and life expectancy, 2019–2023, for 6 countries (60 series values)

## Run it

Serve `app/` with any static server and open `index.html`. No build step, no network requests. `main.ts` (Node 22) copies `app/` and `screenshots/` to the output directory and writes `dossier.json`:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see LICENSE.
