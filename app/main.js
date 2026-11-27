// Indonesia in Numbers: the router and the page interactions. Hash routes, one
// page each, all reached by links; the compare page's table sorts and its charts
// redraw from the ticked countries. window.__shotReady tells a screenshot
// script the page has finished rendering.

import { COMPARE, SECTIONS } from './data.js';
import { hbarChart } from './charts.js';
import { overview, population, economy, pricesJobs, people, environment, compare, sources, missing, compareTableRows, compareTableHead } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('topnav');

const PAGES = {
  '': overview,
  population,
  economy,
  'prices-jobs': pricesJobs,
  people,
  environment,
  compare,
  sources,
};

function navHtml(active) {
  return SECTIONS.map((s) => `<a href="#/${s.route}"${s.route === active ? ' aria-current="page"' : ''}>${s.label}</a>`).join('');
}

let sortKey = 'popK';
let sortDir = -1;

function sortRows(rows) {
  const key = sortKey;
  const dir = sortDir;
  return [...rows].sort((a, b) => {
    if (key === 'name') return dir * a.name.localeCompare(b.name);
    const av = a[key];
    const bv = b[key];
    if (av === null || av === undefined) return 1;
    if (bv === null || bv === undefined) return -1;
    return dir * (av - bv);
  });
}

function wireCompare() {
  const table = document.getElementById('compare-table');
  if (!table) return;
  table.addEventListener('click', (ev) => {
    const th = ev.target.closest('th[data-sort]');
    if (!th) return;
    const key = th.getAttribute('data-sort');
    if (key === sortKey) sortDir = -sortDir;
    else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
    table.querySelector('thead').innerHTML = compareTableHead(sortKey, sortDir);
    table.querySelector('tbody').innerHTML = compareTableRows(sortRows(COMPARE));
  });
  const toggles = document.getElementById('compare-toggles');
  const charts = document.getElementById('compare-charts');
  if (!toggles || !charts) return;
  toggles.addEventListener('change', () => {
    const picked = [...toggles.querySelectorAll('input:checked')].map((i) => i.getAttribute('data-iso'));
    const rows = COMPARE.filter((c) => picked.includes(c.iso));
    if (rows.length === 0) return;
    const byPpp = [...rows].sort((a, b) => b.ppp - a.ppp);
    const byPop = [...rows].sort((a, b) => b.popK - a.popK);
    charts.innerHTML =
      `<figure class="chart-card"><figcaption><strong>GDP per capita, PPP — 2024 ($)</strong><span>Source: World Bank Open Data (NY.GDP.PCAP.PP.CD), 2024.</span></figcaption>${hbarChart(byPpp.map((c) => ({ label: c.name, value: c.ppp })), { format: (v) => `$${v.toLocaleString('en-US')}`, highlight: 'Indonesia' })}</figure>` +
      `<figure class="chart-card"><figcaption><strong>Population — 2024 (millions)</strong><span>Source: World Bank Open Data (SP.POP.TOTL), 2024.</span></figcaption>${hbarChart(byPop.map((c) => ({ label: c.name, value: c.popK / 1000 })), { format: (v) => `${v.toFixed(0)}m`, highlight: 'Indonesia' })}</figure>`;
  });
}

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([^/?]*)/) || [])[1] || '';
  const page = PAGES[route] || missing;
  document.title = `${route ? `${SECTIONS.find((s) => s.route === route)?.label || 'Not found'} | ` : ''}Indonesia in Numbers`;
  nav.innerHTML = navHtml(route);
  app.innerHTML = page();
  wireCompare();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
