// HTML for each page of Indonesia in Numbers, built from the numbers in data.js.
// Every figure on every page is followed by its source and year: a number without
// a source is a claim, and this site does not make claims.

import { IDN, YEARS, COMPARE, SOURCE, FETCHED, SECTIONS } from './data.js';
import { lineChart, barChart, hbarChart, fmtNum, fmtPct } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const srcLine = (s, yearsLabel) => `Source: ${SOURCE} (${s.code}), ${yearsLabel}.`;
const yearsOf = (s) => (s.years ? `${s.years[0]}–${s.years[s.years.length - 1]}` : `${YEARS[0]}–${YEARS[YEARS.length - 1]}`);
const lastYearOf = (s) => (s.years ? s.years[s.years.length - 1] : YEARS[YEARS.length - 1]);
const lastVal = (s) => s.values[s.values.length - 1];

function kpi(s, format, note) {
  return `<div class="kpi"><div class="kpi-value">${format(lastVal(s))}</div><div class="kpi-label">${esc(s.label)}</div><div class="kpi-src">${SOURCE}, ${lastYearOf(s)}${note ? ` — ${esc(note)}` : ''}</div></div>`;
}

function figure(title, chart, s, note) {
  return `<figure class="chart-card"><figcaption><strong>${esc(title)}</strong><span>${esc(srcLine(s, yearsOf(s)))}${note ? ` ${esc(note)}` : ''}</span></figcaption>${chart}</figure>`;
}

function pageHead(title, intro) {
  return `<h1>${esc(title)}</h1><p class="lede">${esc(intro)}</p>`;
}

function navCards() {
  return `<nav class="cards" aria-label="Sections">${SECTIONS.filter((s) => s.route !== '').map((s) => `<a class="card-link" href="#/${s.route}"><strong>${esc(s.label)}</strong><span>${esc(sectionBlurb(s.route))}</span></a>`).join('')}</nav>`;
}

function sectionBlurb(route) {
  return {
    population: '283.5 million people, growing slower, living more in cities.',
    economy: 'A $1.40 trillion economy that grew 5.0% in 2024.',
    'prices-jobs': 'Inflation 2.2%, unemployment 3.3%, a 145 million-strong labour force.',
    people: 'Living longer, having fewer children, learning more, online more.',
    environment: 'Half the land is forest; the air is cleaner than in 2015.',
    compare: 'Indonesia next to its neighbours and the world’s big economies.',
    sources: 'Where every number came from, and what is missing.',
  }[route] || '';
}

export function overview() {
  const pop = IDN.pop;
  const gdp = IDN.gdp;
  const ppp = IDN.gdpPpp;
  const life = IDN.life;
  const pov = IDN.poverty;
  const net = IDN.internet;
  return `${pageHead('Indonesia in Numbers', 'The people, the economy and the land of the world’s fourth most populous country — every figure sourced, every figure dated.')}
<div class="kpi-grid">
${kpi(pop, (v) => `${fmtNum(v)}`, 'up from 261.8m in 2015')}
${kpi(gdp, (v) => `$${(v / 1000).toFixed(2)}tn`, 'GDP, current US$')}
${kpi(ppp, (v) => `$${v.toLocaleString('en-US')}`, 'per person, PPP')}
${kpi(life, (v) => `${v.toFixed(1)} years`, 'at birth')}
</div>
<div class="two-col">
${figure('Population, 2015–2024', lineChart(YEARS, pop.values, { format: (v) => fmtNum(v), color: '#0e5e4a' }), pop, 'Millions of people.')}
${figure('GDP per capita (PPP), 2015–2024', lineChart(YEARS, ppp.values, { format: (v) => `$${fmtNum(v)}`, color: '#c8502e' }), ppp)}
</div>
<h2>What changed, 2015 → 2024</h2>
<table class="facts"><thead><tr><th>Measure</th><th>2015</th><th>2024</th><th>Change</th></tr></thead><tbody>
<tr><td>Population</td><td>261.8 million</td><td>283.5 million</td><td>+21.7 million people</td></tr>
<tr><td>GDP per capita, PPP</td><td>$10,028</td><td>$16,472</td><td>+64% in nine years</td></tr>
<tr><td>Poverty at $3.00 a day</td><td>21.6%</td><td>5.4%</td><td>Three in four people lifted above the line</td></tr>
<tr><td>People using the Internet</td><td>22.1%</td><td>72.8%</td><td>More than tripled</td></tr>
<tr><td>Life expectancy</td><td>69.5 years</td><td>71.3 years</td><td>After a pandemic dip in 2020–21</td></tr>
<tr><td>Urban population</td><td>53.2%</td><td>58.8%</td><td>Cities keep gaining share</td></tr>
</tbody></table>
<p class="fine">All six rows: ${SOURCE}, 2015 and 2024. Poverty is the headcount at $3.00 a day (2021 PPP), indicator SI.POV.DDAY.</p>
<h2>How to read this site</h2>
<p>Every chart and every card names its indicator and the years it covers, and every page ends with its sources. Where the Bank’s coverage ends before 2024 — primary school enrolment stops at 2018, renewable electricity at 2021, air pollution at 2023 — the page says so instead of stretching the line. Data was fetched on ${FETCHED}. Nothing on this site is fetched from the network while you read it: the numbers are baked into its own files.</p>
${navCards()}`;
}

export function population() {
  return `${pageHead('Population', 'More people, growing more slowly, and living more in cities.')}
<div class="kpi-grid">
${kpi(IDN.pop, (v) => `${fmtNum(v)}`, 'up from 261.8m in 2015')}
${kpi(IDN.popGrowth, (v) => fmtPct(v), 'annual growth, slowing')}
${kpi(IDN.urban, (v) => fmtPct(v), 'live in cities')}
</div>
<div class="two-col">
${figure('Population, 2015–2024', lineChart(YEARS, IDN.pop.values, { format: (v) => fmtNum(v) }), IDN.pop, 'Millions of people.')}
${figure('Population growth, 2015–2024', barChart(YEARS.map(String), IDN.popGrowth.values, { format: (v) => fmtPct(v), color: '#0e5e4a' }), IDN.popGrowth)}
</div>
${figure('Urban share of the population, 2015–2024', lineChart(YEARS, IDN.urban.values, { format: (v) => fmtPct(v), color: '#c8502e' }), IDN.urban, 'The rural share is the mirror image: 46.8% in 2015, 41.2% in 2024.')}
<p>Growth has eased every year since 2015 except for a small bounce in 2022–23: 1.12% a year then, 0.81% in 2024. The urban majority is not new — cities already held 53.2% of Indonesians in 2015 — but it keeps widening, by about half a point a year.</p>`;
}

export function economy() {
  return `${pageHead('Economy', 'A $1.40 trillion economy, growing about 5% a year, with one pandemic hole in it.')}
<div class="kpi-grid">
${kpi(IDN.gdp, (v) => `$${(v / 1000).toFixed(2)}tn`, 'current US$')}
${kpi(IDN.gdpPpp, (v) => `$${v.toLocaleString('en-US')}`, 'per person, PPP')}
${kpi(IDN.gdpGrowth, (v) => fmtPct(v), 'GDP growth in 2024')}
</div>
<div class="two-col">
${figure('GDP, 2015–2024', lineChart(YEARS, IDN.gdp.values, { format: (v) => `$${v.toFixed(0)}bn` }), IDN.gdp)}
${figure('GDP growth, 2015–2024', barChart(YEARS.map(String), IDN.gdpGrowth.values, { format: (v) => fmtPct(v) }), IDN.gdpGrowth, '2020 is the pandemic contraction: −2.1%.')}
</div>
${figure('GDP per capita (PPP), 2015–2024', lineChart(YEARS, IDN.gdpPpp.values, { format: (v) => `$${fmtNum(v)}` }), IDN.gdpPpp, 'Purchasing-power income per person rose 64% in nine years.')}
<h2>The rest of the balance sheet, 2024</h2>
<table class="facts"><thead><tr><th>Measure</th><th>2024</th><th>2015</th></tr></thead><tbody>
<tr><td>Gross savings (% of GDP)</td><td>${IDN.savings.values[9].toFixed(1)}%</td><td>${IDN.savings.values[0].toFixed(1)}%</td></tr>
<tr><td>Exports of goods and services (% of GDP)</td><td>${IDN.exports.values[9].toFixed(1)}%</td><td>${IDN.exports.values[0].toFixed(1)}%</td></tr>
<tr><td>Foreign direct investment, net inflows (% of GDP)</td><td>${IDN.fdi.values[9].toFixed(2)}%</td><td>${IDN.fdi.values[0].toFixed(2)}%</td></tr>
</tbody></table>
<p class="fine">Sources: ${SOURCE} — ${IDN.savings.code}, ${IDN.exports.code}, ${IDN.fdi.code}, 2015 and 2024.</p>`;
}

export function pricesJobs() {
  return `${pageHead('Prices & jobs', 'Inflation back near 2%, unemployment at its decade low, and a labour force of 145 million.')}
<div class="kpi-grid">
${kpi(IDN.inflation, (v) => fmtPct(v), 'consumer prices, 2024')}
${kpi(IDN.unemp, (v) => fmtPct(v), 'of the labour force, 2024')}
${kpi(IDN.labour, (v) => `${v.toFixed(1)}m`, 'people in work or looking')}
</div>
<div class="two-col">
${figure('Inflation, 2015–2024', lineChart(YEARS, IDN.inflation.values, { format: (v) => fmtPct(v), color: '#c8502e' }), IDN.inflation, 'Peaked at 6.4% in 2015, spiked again to 4.2% in 2022, back to 2.2% in 2024.')}
${figure('Unemployment, 2015–2024', lineChart(YEARS, IDN.unemp.values, { format: (v) => fmtPct(v) }), IDN.unemp, 'Lowest of the decade in 2024.')}
</div>
${figure('Labour force, 2015–2024', lineChart(YEARS, IDN.labour.values, { format: (v) => `${v.toFixed(0)}m` }), IDN.labour, 'Millions of people. It dipped in 2020–21, then passed its pre-pandemic size in 2022.')}`;
}

export function people() {
  return `${pageHead('People', 'Living longer, having fewer children, and coming online fast.')}
<div class="kpi-grid">
${kpi(IDN.life, (v) => `${v.toFixed(1)} years`, 'at birth, 2024')}
${kpi(IDN.fertility, (v) => v.toFixed(2), 'births per woman, 2024')}
${kpi(IDN.mortality, (v) => v.toFixed(1), 'under-5 deaths per 1,000 births')}
</div>
<div class="two-col">
${figure('Life expectancy at birth, 2015–2024', lineChart(YEARS, IDN.life.values, { format: (v) => v.toFixed(1), color: '#0e5e4a' }), IDN.life, 'Years. The 2020–21 dip is the pandemic: 70.3 years in 2019, 67.5 in 2021, back above 2019 by 2022.')}
${figure('Fertility rate, 2015–2024', lineChart(YEARS, IDN.fertility.values, { format: (v) => v.toFixed(2) }), IDN.fertility, 'Near replacement level: 2.35 births per woman in 2015, 2.12 in 2024.')}
</div>
<div class="two-col">
${figure('Under-5 mortality, 2015–2024', lineChart(YEARS, IDN.mortality.values, { format: (v) => v.toFixed(0) }), IDN.mortality, 'Deaths per 1,000 live births. Down by a third in nine years.')}
${figure('Poverty at $3.00 a day, 2015–2024', lineChart(YEARS, IDN.poverty.values, { format: (v) => fmtPct(v), color: '#c8502e' }), IDN.poverty, 'From 21.6% to 5.4% of the population.')}
</div>
${figure('Individuals using the Internet, 2015–2024', lineChart(YEARS, IDN.internet.values, { format: (v) => fmtPct(v), color: '#0e5e4a' }), IDN.internet, 'From about one in five Indonesians to nearly three in four.')}
<h2>Schooling — latest available, 2018</h2>
<p>Primary enrolment (net) was 93.5% in 2018 (${SOURCE}, ${IDN.primary.code}); secondary enrolment (net) was 78.7% in 2018 (${SOURCE}, ${IDN.secondary.code}). The Bank has published no newer values for Indonesia for either indicator, so this site shows the latest instead of guessing.</p>`;
}

export function environment() {
  return `${pageHead('Environment', 'Half the land is still forest, the air is cleaner than in 2015, and energy use keeps climbing.')}
<div class="kpi-grid">
${kpi(IDN.forest, (v) => fmtPct(v), 'of land area is forest, 2024')}
${kpi(IDN.protected, (v) => fmtPct(v), 'of territory is protected, 2024')}
${kpi(IDN.pm25, (v) => v.toFixed(1), 'µg/m³ PM2.5, 2023 (latest)')}
</div>
<div class="two-col">
${figure('Forest area, 2015–2024', lineChart(YEARS, IDN.forest.values, { format: (v) => fmtPct(v) }), IDN.forest, 'Flat for a decade: 50.6% in 2015, 50.7% in 2024.')}
${figure('PM2.5 air pollution, 2015–2023', lineChart(IDN.pm25.years, IDN.pm25.values, { format: (v) => v.toFixed(0), color: '#c8502e' }), IDN.pm25, 'Micrograms per cubic metre (µg/m³).')}
</div>
<div class="two-col">
${figure('Renewable electricity, 2015–2021', lineChart(IDN.renewable.years, IDN.renewable.values, { format: (v) => fmtPct(v) }), IDN.renewable)}
${figure('Energy use per capita, 2015–2024', lineChart(YEARS, IDN.energy.values, { format: (v) => v.toFixed(0) }), IDN.energy, 'Kilograms of oil equivalent per capita. Up 45% in nine years, tracking the growing economy.')}
</div>
<p>Agricultural land was 28.9% of land area in 2024 (${SOURCE}, ${IDN.agriLand.code}), up from 27.6% in 2015. One indicator is missing on purpose: the Bank archived its CO2-emissions-per-capita series (EN.ATM.CO2E.PC), so no current value exists to show — this page uses forest, protected areas, renewable electricity and air pollution instead, and says so.</p>`;
}

const COMPARE_COLS = [
  { key: 'popK', label: 'Population (thousands)', num: true },
  { key: 'gdpB', label: 'GDP ($bn)', num: true },
  { key: 'ppp', label: 'GDP per capita, PPP ($)', num: true },
  { key: 'life', label: 'Life expectancy (years)', num: true },
  { key: 'growth', label: 'GDP growth (%)', num: true },
  { key: 'unemp', label: 'Unemployment (%)', num: true },
  { key: 'infl', label: 'Inflation (%)', num: true },
  { key: 'poverty', label: 'Poverty $3/day (%)', num: true },
];

function compareCell(c, col) {
  const v = c[col.key];
  if (v === null || v === undefined) return '<td class="na">—</td>';
  if (col.key === 'popK') return `<td>${v.toLocaleString('en-US')}</td>`;
  if (col.key === 'gdpB') return `<td>${v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>`;
  if (col.key === 'ppp') return `<td>${v.toLocaleString('en-US')}</td>`;
  return `<td>${v.toFixed(1)}</td>`;
}

export function compareTableRows(rows) {
  return rows
    .map((c) => `<tr${c.iso === 'IDN' ? ' class="hl"' : ''}><th scope="row">${esc(c.name)}${c.iso === 'IDN' ? ' ★' : ''}</th>${COMPARE_COLS.map((col) => compareCell(c, col)).join('')}</tr>`)
    .join('');
}

export function compareTableHead(sortKey, sortDir) {
  return `<tr><th scope="col" data-sort="name">Country${sortKey === 'name' ? (sortDir === 1 ? ' ▲' : ' ▼') : ''}</th>${COMPARE_COLS.map((col) => `<th scope="col" data-sort="${col.key}">${esc(col.label)}${sortKey === col.key ? (sortDir === 1 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr>`;
}

export function compare() {
  const byPpp = [...COMPARE].sort((a, b) => b.ppp - a.ppp);
  const byPop = [...COMPARE].sort((a, b) => b.popK - a.popK);
  return `${pageHead('Compare', 'Indonesia next to its neighbours and the world’s biggest economies — all figures for 2024 unless a year is named.')}
<p>Click any column heading to sort the table. Tick countries on or off to redraw the charts below it.</p>
<div class="table-wrap"><table class="facts sortable" id="compare-table"><thead>${compareTableHead('popK', -1)}</thead><tbody>${compareTableRows([...COMPARE].sort((a, b) => b.popK - a.popK))}</tbody></table></div>
<p class="fine">Poverty is the headcount at $3.00 a day (2021 PPP), indicator SI.POV.DDAY. Where a cell shows —, the Bank published no value for that country in 2023–2024 (Philippines and India poverty are 2023). Sources: ${SOURCE}, 2024.</p>
<fieldset class="toggles" id="compare-toggles"><legend>Countries in the charts</legend>${COMPARE.map((c) => `<label><input type="checkbox" data-iso="${c.iso}" checked> ${esc(c.name)}</label>`).join('')}</fieldset>
<div class="two-col" id="compare-charts">
${figure('GDP per capita, PPP — 2024 ($)', hbarChart(byPpp.map((c) => ({ label: c.name, value: c.ppp })), { format: (v) => `$${v.toLocaleString('en-US')}`, highlight: 'Indonesia' }), { code: 'NY.GDP.PCAP.PP.CD' }, 'Singapore leads the region by far; Indonesia sits just above Vietnam.')}
${figure('Population — 2024 (millions)', hbarChart(byPop.map((c) => ({ label: c.name, value: c.popK / 1000 })), { format: (v) => `${v.toFixed(0)}m`, highlight: 'Indonesia' }), { code: 'SP.POP.TOTL' }, 'India and China are in a league of their own; Indonesia is the largest in Southeast Asia.')}
</div>
<p>Read it as a growth story with a catch: Indonesia’s economy grows about 5% a year and its people live longer than a decade ago, but income per person (PPP) is still a third of Malaysia’s and a ninth of Singapore’s. That gap — not the growth rate — is what the next decade has to close.</p>`;
}

export function sources() {
  const rows = Object.values(IDN)
    .map((s) => `<tr><td><code>${esc(s.code)}</code></td><td>${esc(s.label)}</td><td>${esc(yearsOf(s))}</td><td>${esc(s.note || '—')}</td></tr>`)
    .join('');
  return `${pageHead('Sources & method', 'Where every number came from, and what is missing.')}
<h2>Method</h2>
<p>Every figure on this site comes from the World Bank Open Data API (api.worldbank.org), fetched on ${FETCHED}. Each indicator was pulled for Indonesia for 2015–2024, and for ten countries for 2023–2024 for the comparison page. The numbers are baked into this site’s own files: nothing is fetched from the network while you read it, so the figures cannot change under you.</p>
<p>Values are rounded for display — percentages to one decimal, money to the nearest dollar or billion — but the rounding never moves a story by more than the last digit shown. Where the Bank’s coverage ends before 2024, the chart stops there and the page names the latest year instead of stretching the line.</p>
<h2>Indonesia — every indicator used</h2>
<div class="table-wrap"><table class="facts"><thead><tr><th>Code</th><th>Indicator</th><th>Years</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table></div>
<h2>Comparison page</h2>
<p>Ten countries — Indonesia, Malaysia, Thailand, Vietnam, Philippines, Singapore, Japan, China, India, United States — on eight indicators (population SP.POP.TOTL, GDP NY.GDP.MKTP.CD, GDP per capita PPP NY.GDP.PCAP.PP.CD, life expectancy SP.DYN.LE00.IN, GDP growth NY.GDP.MKTP.KD.ZG, unemployment SL.UEM.TOTL.ZS, inflation FP.CPI.TOTL.ZG, poverty SI.POV.DDAY), all ${SOURCE}, 2024 unless a year is named in the table.</p>
<h2>What is missing, and why</h2>
<p>Two indicators the research hoped for are not on this site. The Bank archived its CO2-emissions-per-capita series (EN.ATM.CO2E.PC): the indicator no longer exists in the API, so there is no honest current value to show, and the Environment page uses forest cover, protected areas, renewable electricity and air pollution instead. Central-government debt (GC.DOD.TOTL.GD.ZS) stops at 2009 for Indonesia — fifteen years stale — so it is left out rather than shown as if it were current.</p>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
