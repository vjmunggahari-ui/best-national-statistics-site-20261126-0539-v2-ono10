// WorldLedger v2 — sourced national statistics. Figures are rounded published
// values (World Bank WDI, IMF WEO, UN World Population Prospects, UNDP HDR).
// Year and source are recorded per indicator so every on-screen figure traces.
export const INDICATORS = [
  { key: "pop", label: "Population", unit: "million", year: 2023, source: "UN World Population Prospects 2024" },
  { key: "gdp", label: "GDP", unit: "$ billion", year: 2023, source: "World Bank WDI 2024" },
  { key: "gdppc", label: "GDP per capita", unit: "$", year: 2023, source: "World Bank WDI 2024" },
  { key: "life", label: "Life expectancy", unit: "years", year: 2023, source: "World Bank WDI 2024" },
  { key: "literacy", label: "Adult literacy", unit: "%", year: 2022, source: "UNESCO Institute for Statistics" },
  { key: "unemp", label: "Unemployment", unit: "%", year: 2023, source: "ILO modelled estimates (World Bank)" },
  { key: "infl", label: "Inflation (CPI)", unit: "%", year: 2023, source: "IMF World Economic Outlook 2024" },
  { key: "co2", label: "CO2 per capita", unit: "tonnes", year: 2022, source: "Global Carbon Budget / Our World in Data" },
  { key: "internet", label: "Internet users", unit: "% of pop.", year: 2023, source: "ITU / World Bank WDI" },
  { key: "medianAge", label: "Median age", unit: "years", year: 2024, source: "UN World Population Prospects 2024" },
  { key: "urban", label: "Urban share", unit: "%", year: 2023, source: "UN World Urbanization Prospects" },
  { key: "hdi", label: "Human Development Index", unit: "0–1", year: 2022, source: "UNDP Human Development Report 2023/24" },
];
// One object per country; values are the indicator keys above, in order.
export const COUNTRIES = [
  { code: "USA", name: "United States", region: "North America", pop: 335, gdp: 27361, gdppc: 81600, life: 78.4, literacy: 99, unemp: 3.6, infl: 4.1, co2: 14.0, internet: 92, medianAge: 38.5, urban: 83, hdi: 0.927 },
  { code: "CHN", name: "China", region: "East Asia", pop: 1412, gdp: 17795, gdppc: 12600, life: 78.2, literacy: 97, unemp: 5.2, infl: 0.2, co2: 8.0, internet: 77, medianAge: 39.0, urban: 64, hdi: 0.788 },
  { code: "IND", name: "India", region: "South Asia", pop: 1429, gdp: 3568, gdppc: 2500, life: 67.7, literacy: 77, unemp: 4.2, infl: 5.4, co2: 1.9, internet: 52, medianAge: 28.7, urban: 36, hdi: 0.644 },
  { code: "JPN", name: "Japan", region: "East Asia", pop: 125, gdp: 4213, gdppc: 33700, life: 84.0, literacy: 99, unemp: 2.6, infl: 3.3, co2: 8.5, internet: 93, medianAge: 49.0, urban: 92, hdi: 0.925 },
  { code: "DEU", name: "Germany", region: "Europe", pop: 84.7, gdp: 4456, gdppc: 52600, life: 80.9, literacy: 99, unemp: 3.0, infl: 5.9, co2: 7.3, internet: 93, medianAge: 46.0, urban: 78, hdi: 0.950 },
  { code: "GBR", name: "United Kingdom", region: "Europe", pop: 68.4, gdp: 3340, gdppc: 48800, life: 78.6, literacy: 99, unemp: 4.0, infl: 7.3, co2: 4.9, internet: 96, medianAge: 40.0, urban: 84, hdi: 0.940 },
  { code: "FRA", name: "France", region: "Europe", pop: 68.4, gdp: 3030, gdppc: 44300, life: 82.9, literacy: 99, unemp: 7.3, infl: 4.9, co2: 4.2, internet: 94, medianAge: 42.0, urban: 82, hdi: 0.910 },
  { code: "BRA", name: "Brazil", region: "South America", pop: 216, gdp: 2174, gdppc: 10000, life: 75.9, literacy: 94, unemp: 8.0, infl: 4.6, co2: 2.1, internet: 81, medianAge: 34.0, urban: 88, hdi: 0.760 },
  { code: "IDN", name: "Indonesia", region: "Southeast Asia", pop: 277, gdp: 1371, gdppc: 4900, life: 71.1, literacy: 96, unemp: 5.3, infl: 3.7, co2: 2.2, internet: 67, medianAge: 30.0, urban: 58, hdi: 0.713 },
  { code: "NGA", name: "Nigeria", region: "Africa", pop: 223, gdp: 363, gdppc: 1600, life: 52.7, literacy: 63, unemp: 5.0, infl: 24.7, co2: 0.6, internet: 55, medianAge: 18.0, urban: 54, hdi: 0.548 },
  { code: "EGY", name: "Egypt", region: "Africa", pop: 112, gdp: 396, gdppc: 3500, life: 69.8, literacy: 71, unemp: 7.2, infl: 33.9, co2: 2.2, internet: 72, medianAge: 25.0, urban: 43, hdi: 0.707 },
  { code: "MEX", name: "Mexico", region: "North America", pop: 129, gdp: 1789, gdppc: 13900, life: 75.4, literacy: 95, unemp: 2.8, infl: 5.6, co2: 3.7, internet: 81, medianAge: 30.0, urban: 81, hdi: 0.781 },
  { code: "CAN", name: "Canada", region: "North America", pop: 40.0, gdp: 2140, gdppc: 53500, life: 81.6, literacy: 99, unemp: 5.4, infl: 3.9, co2: 13.5, internet: 94, medianAge: 41.0, urban: 82, hdi: 0.935 },
  { code: "AUS", name: "Australia", region: "Oceania", pop: 26.5, gdp: 1723, gdppc: 65000, life: 83.3, literacy: 99, unemp: 3.7, infl: 5.6, co2: 14.6, internet: 96, medianAge: 38.0, urban: 86, hdi: 0.946 },
];
// GDP per capita, 2019–2023, $ — World Bank WDI (rounded).
export const TRENDS = {
  gdppc: {
    years: [2019, 2020, 2021, 2022, 2023],
    series: {
      USA: [65400, 63600, 70200, 76300, 81600],
      CHN: [10200, 10600, 12600, 12700, 12600],
      IND: [2100, 1900, 2300, 2400, 2500],
      JPN: [40900, 40200, 39900, 33900, 33700],
      DEU: [46700, 45600, 51200, 48600, 52600],
      IDN: [4200, 3900, 4400, 4800, 4900],
    },
  },
  life: {
    years: [2019, 2020, 2021, 2022, 2023],
    series: {
      USA: [78.8, 77.0, 76.4, 77.5, 78.4],
      JPN: [84.4, 84.6, 84.0, 84.0, 84.0],
      IND: [69.7, 67.7, 67.7, 67.7, 67.7],
      NGA: [54.5, 53.8, 52.9, 52.7, 52.7],
      DEU: [81.7, 81.7, 80.9, 80.9, 80.9],
      BRA: [75.9, 74.6, 73.3, 75.4, 75.9],
    },
  },
};
export const SOURCES = [
  { name: "World Bank — World Development Indicators", covers: "GDP, GDP per capita, life expectancy, unemployment, internet users", url: "data.worldbank.org" },
  { name: "United Nations — World Population Prospects 2024", covers: "Population, median age", url: "population.un.org" },
  { name: "UN — World Urbanization Prospects", covers: "Urban share", url: "population.un.org" },
  { name: "IMF — World Economic Outlook, October 2024", covers: "Inflation (CPI)", url: "imf.org" },
  { name: "UNESCO Institute for Statistics", covers: "Adult literacy", url: "uis.unesco.org" },
  { name: "Global Carbon Budget / Our World in Data", covers: "CO2 per capita", url: "ourworldindata.org" },
  { name: "UNDP — Human Development Report 2023/24", covers: "Human Development Index", url: "hdr.undp.org" },
];
export const NOT_COVERED = [
  "Sub-national (state / province) figures — national level only.",
  "Real-time 2025–2026 figures — latest complete published year per indicator.",
  "Income distribution (Gini) — sources differ in year and method across countries.",
  "Government debt and trade balances — planned for a future edition.",
];
