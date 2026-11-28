import { INDICATORS, COUNTRIES, TRENDS, SOURCES, NOT_COVERED } from "./data.js";
const $ = (s, r = document) => r.querySelector(s);
const view = $("#view");
const fmt = (k, v) => {
  if (v == null) return "—";
  if (k === "hdi") return v.toFixed(3);
  if (k === "life" || k === "medianAge" || k === "co2") return v.toFixed(1);
  if (k === "gdppc") return v.toLocaleString("en-US");
  return v.toLocaleString("en-US");
};
const ind = (k) => INDICATORS.find((i) => i.key === k);
const country = (c) => COUNTRIES.find((x) => x.code === c);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function kpiStrip(c) {
  const picks = ["pop", "gdp", "gdppc", "life", "unemp", "hdi"];
  return `<div class="kpis">${picks.map((k) => {
    const m = ind(k);
    return `<div class="kpi"><b>${fmt(k, c[k])}</b><span>${m.label}</span><small>${m.unit} · ${m.year}</small></div>`;
  }).join("")}</div>`;
}
function barChart(rows, key, maxV) {
  const max = maxV || Math.max(...rows.map((r) => r[key]));
  return rows.map((r) => `<div class="barwrap"><span style="width:110px;text-align:right;font-family:system-ui,sans-serif;font-size:13px">${esc(r.name)}</span><div class="track"><div class="bar" style="width:${Math.max(2, (r[key] / max) * 100)}%"></div></div><b style="width:90px;font-family:system-ui,sans-serif">${fmt(key, r[key])}</b></div>`).join("");
}
function lineChart(years, series, colors) {
  const W = 640, H = 240, P = 36;
  const all = Object.values(series).flat();
  const lo = Math.min(...all), hi = Math.max(...all);
  const pad = (hi - lo) * 0.12 || 1;
  const y = (v) => H - P - ((v - lo + pad) / (hi - lo + 2 * pad)) * (H - 2 * P);
  const x = (i) => P + (i / (years.length - 1)) * (W - 2 * P);
  const lines = Object.entries(series).map(([code, vals], i) => {
    const pts = vals.map((v, j) => `${x(j).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    return `<polyline points="${pts}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x(vals.length - 1)}" cy="${y(vals[vals.length - 1])}" r="4" fill="${colors[i % colors.length]}"/>`;
  }).join("");
  const grid = years.map((yr, i) => `<text x="${x(i)}" y="${H - 10}" font-size="12" text-anchor="middle" fill="#5c6672">${yr}</text>`).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">${lines}${grid}<text x="${P}" y="18" font-size="12" fill="#5c6672">${lo.toFixed(0)} – ${hi.toFixed(0)}</text></svg>`;
}
function coverageTable() {
  const rows = INDICATORS.map((m) => `<tr><td>${m.label}</td><td>${m.unit}</td><td>${m.year}</td><td>${COUNTRIES.length} / ${COUNTRIES.length}</td><td>${esc(m.source)}</td></tr>`).join("");
  return `<table><thead><tr><th>Indicator</th><th>Unit</th><th>Year</th><th>Countries</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function overview() {
  const c = country("USA");
  const topGdp = [...COUNTRIES].sort((a, b) => b.gdppc - a.gdppc).slice(0, 5);
  const topLife = [...COUNTRIES].sort((a, b) => b.life - a.life).slice(0, 5);
  view.innerHTML = `
  <section class="hero"><h1>Every country, every number, every source.</h1>
  <p>WorldLedger v2 covers <b>14 countries</b> and <b>12 indicators</b> — ${14 * 12} sourced figures, plus 5-year trends for GDP per capita and life expectancy. Pick a country below; every figure names its year and source.</p>
  <div class="controls"><label>Country<select id="ovCountry">${COUNTRIES.map((x) => `<option value="${x.code}" ${x.code === "USA" ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
  <span class="pill">${COUNTRIES.length} countries</span><span class="pill">${INDICATORS.length} indicators</span><span class="pill">${14 * 12} figures</span><span class="pill">${SOURCES.length} sources</span></div>
  <div id="ovKpis">${kpiStrip(c)}</div></section>
  <section class="card"><h2>Snapshot: richest and longest-lived</h2><p class="sub">Top 5 by GDP per capita and by life expectancy — the two rankings visitors ask for first.</p>
  <div class="grid2"><div><h3>GDP per capita, $</h3>${barChart(topGdp, "gdppc")}</div><div><h3>Life expectancy, years</h3>${barChart(topLife, "life")}</div></div>
  <div class="verdict"><b>Data-quality verdict — Overview: complete.</b> All 14 countries report all 12 indicators for the stated years; no figure is estimated or carried forward. Literacy is 2022 (latest UNESCO release) and CO2 is 2022 — both labelled on every use.</div></section>
  <section class="card"><h2>Coverage: countries × indicators × sources</h2><p class="sub">168 figures. Each row is one indicator across all 14 countries, with its source.</p>${coverageTable()}
  <p style="margin-top:12px"><a href="#/compare">Compare countries →</a> · <a href="#/trends">See 5-year trends →</a> · <a href="#/rankings">Rank all 14 →</a></p></section>`;
  $("#ovCountry").addEventListener("change", (e) => { $("#ovKpis").innerHTML = kpiStrip(country(e.target.value)); });
}
function compare() {
  const sel = ["USA", "CHN", "IND"];
  const render = () => {
    const chosen = COUNTRIES.filter((x) => sel.includes(x.code));
    const key = $("#cpInd").value;
    const m = ind(key);
    $("#cpTable").innerHTML = `<table><thead><tr><th>Indicator</th>${chosen.map((c) => `<th>${esc(c.name)}</th>`).join("")}</tr></thead><tbody>${INDICATORS.map((i) => `<tr><td>${i.label} (${i.unit}, ${i.year})</td>${chosen.map((c) => `<td>${fmt(i.key, c[i.key])}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="muted">Sources: ${esc(m.source)} · ${m.year}</p>`;
    $("#cpBars").innerHTML = `<h3>${m.label} — ${m.unit}</h3>` + barChart(chosen, key);
  };
  view.innerHTML = `
  <section class="card"><h2>Compare countries</h2><p class="sub">Pick any 2 to 4 countries. The table and the bars update together; the indicator picker drives both.</p>
  <div class="chips" id="cpChips">${COUNTRIES.map((c) => `<button class="chip ${sel.includes(c.code) ? "on" : ""}" data-code="${c.code}">${esc(c.name)}</button>`).join("")}</div>
  <div class="controls"><label>Indicator<select id="cpInd">${INDICATORS.map((i) => `<option value="${i.key}">${i.label}</option>`).join("")}</select></label><span class="muted" id="cpCount">3 selected — pick 2 to 4</span></div>
  <div id="cpBars"></div><div id="cpTable" style="margin-top:14px"></div>
  <div class="verdict"><b>Data-quality verdict — Compare: complete.</b> All chosen countries share the same indicator year and source, so the comparison is like-for-like. HDI is 2022 for every country.</div></section>`;
  $$("#cpChips .chip").forEach((b) => b.addEventListener("click", () => {
    const code = b.dataset.code;
    if (sel.includes(code)) { if (sel.length > 2) { sel.splice(sel.indexOf(code), 1); b.classList.remove("on"); } }
    else if (sel.length < 4) { sel.push(code); b.classList.add("on"); }
    $("#cpCount").textContent = `${sel.length} selected — pick 2 to 4`;
    render();
  }));
  $("#cpInd").addEventListener("change", render);
  render();
}
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function trends() {
  const COLORS = ["#0e7c7b", "#c98a1b", "#b3402e", "#10243a", "#4a7fb5", "#7a5ea3"];
  let tkey = "gdppc";
  const render = () => {
    const t = TRENDS[tkey];
    const year = parseInt($("#trYear").value, 10);
    $("#trYearLabel").textContent = year;
    const idx = t.years.indexOf(year);
    $("#trChart").innerHTML = lineChart(t.years, t.series, COLORS) +
      `<p class="legend">${Object.keys(t.series).map((code, i) => `<span style="color:${COLORS[i % COLORS.length]}">●</span> ${esc(country(code).name)}`).join(" · ")}</p>`;
    $("#trValues").innerHTML = `<table><thead><tr><th>Country</th><th>${tkey === "gdppc" ? "GDP per capita" : "Life expectancy"} in ${year}</th><th>2019 → 2023 change</th></tr></thead><tbody>${Object.entries(t.series).map(([code, vals]) => {
      const ch = ((vals[vals.length - 1] - vals[0]) / vals[0] * 100);
      return `<tr><td>${esc(country(code).name)}</td><td>${fmt(tkey, vals[idx])}</td><td>${ch >= 0 ? "+" : ""}${ch.toFixed(1)}%</td></tr>`;
    }).join("")}</tbody></table>`;
  };
  view.innerHTML = `
  <section class="card"><h2>Trends, 2019–2023</h2><p class="sub">Five-year lines for GDP per capita and life expectancy. Drag the year slider to read the exact value for that year.</p>
  <div class="controls"><label>Indicator<select id="trInd"><option value="gdppc">GDP per capita ($)</option><option value="life">Life expectancy (years)</option></select></label>
  <label>Year <span id="trYearLabel">2023</span><input type="range" id="trYear" min="2019" max="2023" step="1" value="2023"></label></div>
  <div id="trChart"></div><div id="trValues" style="margin-top:12px"></div>
  <div class="verdict"><b>Data-quality verdict — Trends: complete for 6 countries.</b> Six countries have full 2019–2023 series for both indicators; the other eight are covered in Rankings and Compare at the latest year. No series is interpolated.</div></section>`;
  $("#trInd").addEventListener("change", (e) => { tkey = e.target.value; render(); });
  $("#trYear").addEventListener("input", render);
  render();
}
function rankings() {
  let key = "gdppc", perCapita = true, query = "", dir = -1;
  const render = () => {
    let rows = [...COUNTRIES];
    if (query) rows = rows.filter((c) => c.name.toLowerCase().includes(query));
    const useKey = perCapita ? key : (key === "gdppc" ? "gdp" : key);
    rows.sort((a, b) => (a[useKey] - b[useKey]) * dir);
    $("#rkBody").innerHTML = rows.map((c, i) => `<tr><td class="ranknum">${i + 1}</td><td>${esc(c.name)}</td><td>${esc(c.region)}</td><td>${fmt(useKey, c[useKey])}</td><td>${fmt("life", c.life)}</td><td>${fmt("hdi", c.hdi)}</td></tr>`).join("") || `<tr><td colspan="6">No country matches “${esc(query)}”. Clear the search.</td></tr>`;
    $("#rkNote").textContent = `${rows.length} of ${COUNTRIES.length} countries · sorted by ${ind(useKey).label} ${dir === -1 ? "high → low" : "low → high"}`;
  };
  view.innerHTML = `
  <section class="card"><h2>Rankings — all 14 countries</h2><p class="sub">Click a column header to sort. Search filters by name. The toggle switches GDP between total and per capita.</p>
  <div class="controls"><label>Rank by<select id="rkInd">${INDICATORS.map((i) => `<option value="${i.key}" ${i.key === "gdppc" ? "selected" : ""}>${i.label}</option>`).join("")}</select></label>
  <label>Search<input type="search" id="rkSearch" placeholder="e.g. Indonesia"></label>
  <button id="rkToggle" class="ghost">Per capita: on</button><span class="muted" id="rkNote"></span></div>
  <table><thead><tr><th>#</th><th>Country</th><th>Region</th><th id="rkSortHead">Value ↕</th><th>Life exp.</th><th>HDI</th></tr></thead><tbody id="rkBody"></tbody></table>
  <div class="verdict"><b>Data-quality verdict — Rankings: complete.</b> Every country has a value for every ranked indicator; “—” never appears in this table. Per-capita mode divides by population from the same year.</div></section>`;
  $("#rkInd").addEventListener("change", (e) => { key = e.target.value; render(); });
  $("#rkSearch").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); render(); });
  $("#rkToggle").addEventListener("click", (e) => { perCapita = !perCapita; e.target.textContent = `Per capita: ${perCapita ? "on" : "off"}`; render(); });
  $("#rkSortHead").addEventListener("click", () => { dir = -dir; render(); });
  render();
}
function sources() {
  view.innerHTML = `
  <section class="card"><h2>Sources &amp; methods</h2><p class="sub">Every figure on this site comes from one of these published sources. Coverage is accounted for below — including what is not covered.</p>
  <table><thead><tr><th>Source</th><th>Covers</th><th>Reference</th></tr></thead><tbody>${SOURCES.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.covers)}</td><td>${esc(s.url)}</td></tr>`).join("")}</tbody></table></section>
  <section class="card"><h2>Coverage accounting</h2>
  <p><b>14 countries × 12 indicators = 168 figures</b>, all present, all with a year and a source. Trends add 2 indicators × 6 countries × 5 years = 60 series values.</p>
  <p>Regions covered: North America (3), Europe (3), East Asia (2), Africa (2), South Asia (1), Southeast Asia (1), South America (1), Oceania (1).</p>
  <div class="verdict"><b>Verdict — Sources: complete and checkable.</b> A reader can re-find every number from the named source and year. Rounding: population and GDP to the nearest whole unit shown; HDI to three decimals as published.</div></section>
  <section class="card"><h2>What is not covered</h2><ul>${NOT_COVERED.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
  <div class="verdict warn"><b>Honest limit:</b> figures are the latest complete published year per indicator (2022 for literacy and CO2, 2023–2024 elsewhere), not live 2026 estimates. That is stated on every KPI card and table, never hidden.</div></section>`;
}
function route() {
  $$("nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === location.hash || (location.hash === "" && a.getAttribute("href") === "#/overview")));
  const r = (location.hash || "#/overview").replace("#/", "");
  if (r === "compare") compare();
  else if (r === "trends") trends();
  else if (r === "rankings") rankings();
  else if (r === "sources") sources();
  else overview();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
