// Hand-rolled SVG charts. No library, no framework: every chart on the site is
// drawn by these two functions from the numbers in data.js, so the first load
// stays small and every pixel is accounted for.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Short human numbers: 283487931 -> "283.5m", 1396301788461 -> "$1.40tn" is done
// by callers; this one handles plain magnitudes.
export function fmtNum(v, digits = 1) {
  const abs = Math.abs(v);
  if (abs >= 1e9) return `${(v / 1e9).toFixed(digits)}bn`;
  if (abs >= 1e6) return `${(v / 1e6).toFixed(digits)}m`;
  if (abs >= 1e3) return `${(v / 1e3).toFixed(digits)}k`;
  return String(Math.round(v * 10) / 10);
}

export function fmtPct(v, digits = 1) {
  return `${v.toFixed(digits)}%`;
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const stepRaw = span / count;
  const mag = 10 ** Math.floor(Math.log10(stepRaw));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const ticks = [];
  for (let t = lo; t <= max + step * 0.5; t += step) ticks.push(t);
  return { lo, hi: ticks[ticks.length - 1], ticks };
}

// A line chart. years and values are parallel arrays. opts: {w, h, color,
// format (value -> label), yLabel, area (fill under the line), zero (draw a
// zero line for series that cross it)}.
export function lineChart(years, values, opts = {}) {
  const w = opts.w ?? 640;
  const h = opts.h ?? 260;
  const padL = 56;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const color = opts.color ?? '#0e5e4a';
  const format = opts.format ?? ((v) => String(v));
  const vals = values.filter((v) => v !== null && v !== undefined);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const yMin = opts.floor !== undefined ? Math.min(min, opts.floor) : min - span * 0.08;
  const yMax = max + span * 0.08;
  const { ticks } = niceTicks(yMin, yMax, 4);
  const tMin = Math.min(...ticks);
  const tMax = Math.max(...ticks);
  const x = (i) => padL + (i * (w - padL - padR)) / (years.length - 1);
  const y = (v) => padT + (1 - (v - tMin) / (tMax - tMin)) * (h - padT - padB);
  const pts = years.map((yr, i) => [x(i), y(values[i]), yr, values[i]]);
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${y(tMin).toFixed(1)} L${pts[0][0].toFixed(1)},${y(tMin).toFixed(1)} Z`;
  const grid = ticks
    .map((t) => `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${w - padR}" y2="${y(t).toFixed(1)}" stroke="#e3dccb" stroke-width="1"/><text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5c6b66">${esc(format(t))}</text>`)
    .join('');
  const xLabels = years
    .filter((_, i) => i % 2 === 0 || i === years.length - 1)
    .map((yr) => `<text x="${x(years.indexOf(yr)).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#5c6b66">${yr}</text>`)
    .join('');
  const dots = pts
    .map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="#fff" stroke="${color}" stroke-width="2"><title>${p[2]}: ${esc(format(p[3]))}</title></circle>`)
    .join('');
  const zero = opts.zero
    ? `<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${w - padR}" y2="${y(0).toFixed(1)}" stroke="#8a7a5f" stroke-width="1" stroke-dasharray="4 3"/>`
    : '';
  const last = pts[pts.length - 1];
  const endLabel = `<text x="${(last[0] - 4).toFixed(1)}" y="${Math.max(12, last[1] - 10).toFixed(1)}" text-anchor="end" font-size="13" font-weight="700" fill="${color}">${esc(format(last[3]))}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart, ${years[0]} to ${years[years.length - 1]}" preserveAspectRatio="xMidYMid meet">${grid}${zero}${opts.area === false ? '' : `<path d="${area}" fill="${color}" opacity="0.10"/>`}<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${endLabel}${xLabels}</svg>`;
}

// A vertical bar chart. labels are short (years or names). Negative values
// hang below the zero line in the accent colour.
export function barChart(labels, values, opts = {}) {
  const w = opts.w ?? 640;
  const h = opts.h ?? 260;
  const padL = 56;
  const padR = 14;
  const padT = 22;
  const padB = 30;
  const color = opts.color ?? '#0e5e4a';
  const negColor = opts.negColor ?? '#c8502e';
  const format = opts.format ?? ((v) => String(v));
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const { ticks } = niceTicks(min, max, 4);
  const tMin = Math.min(...ticks, 0);
  const tMax = Math.max(...ticks, 0);
  const y = (v) => padT + (1 - (v - tMin) / (tMax - tMin)) * (h - padT - padB);
  const slot = (w - padL - padR) / labels.length;
  const bw = Math.min(44, slot * 0.62);
  const bars = labels
    .map((lb, i) => {
      const v = values[i];
      const bx = padL + slot * i + (slot - bw) / 2;
      const by = v >= 0 ? y(v) : y(0);
      const bh = Math.abs(y(v) - y(0));
      return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="3" fill="${v >= 0 ? color : negColor}"><title>${esc(lb)}: ${esc(format(v))}</title></rect><text x="${(bx + bw / 2).toFixed(1)}" y="${(v >= 0 ? by - 6 : by + bh + 14).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${v >= 0 ? color : negColor}">${esc(format(v))}</text><text x="${(bx + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#5c6b66">${esc(lb)}</text>`;
    })
    .join('');
  const grid = ticks
    .map((t) => `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${w - padR}" y2="${y(t).toFixed(1)}" stroke="#e3dccb" stroke-width="1"/><text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5c6b66">${esc(format(t))}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" preserveAspectRatio="xMidYMid meet">${grid}${bars}</svg>`;
}

// A horizontal bar chart for comparing countries. rows: [{label, value}].
// Sorted by the caller; the longest bar is full width.
export function hbarChart(rows, opts = {}) {
  const w = opts.w ?? 640;
  const rowH = 34;
  const h = rows.length * rowH + 18;
  const padL = 118;
  const padR = 74;
  const color = opts.color ?? '#0e5e4a';
  const highlight = opts.highlight ?? null;
  const format = opts.format ?? ((v) => String(v));
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows
    .map((r, i) => {
      const y0 = 8 + i * rowH;
      const bw = Math.max(2, ((w - padL - padR) * r.value) / max);
      const fill = highlight && r.label === highlight ? '#c8502e' : color;
      const weight = highlight && r.label === highlight ? '700' : '400';
      return `<text x="${padL - 10}" y="${y0 + 17}" text-anchor="end" font-size="12.5" font-weight="${weight}" fill="#16211d">${esc(r.label)}</text><rect x="${padL}" y="${y0}" width="${bw.toFixed(1)}" height="20" rx="3" fill="${fill}"><title>${esc(r.label)}: ${esc(format(r.value))}</title></rect><text x="${(padL + bw + 8).toFixed(1)}" y="${y0 + 16}" font-size="12" font-weight="600" fill="#16211d">${esc(format(r.value))}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Comparison chart" preserveAspectRatio="xMidYMid meet">${bars}</svg>`;
}
