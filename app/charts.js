// Charts drawn as inline SVG, built from the series in data.js. No
// library: each builder takes plain rows and returns an SVG string the
// views drop into the page. Every chart carries its own axis labels and
// value labels, so a screenshot of the chart alone still says what it
// shows and in what units.

// A line chart for a series over time: points joined in order, the
// first and last values labelled, the area under the line washed in.
export function lineChart(points, options) {
  const { width = 720, height = 300, unit = '', color = '#1d4e7e' } = options;
  const pad = { top: 26, right: 18, bottom: 34, left: 52 };
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  let yMin = Math.min(...ys);
  let yMax = Math.max(...ys);
  const span = yMax - yMin || 1;
  yMin -= span * 0.15;
  yMax += span * 0.2;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const sx = (x) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = (y) => pad.top + (1 - (y - yMin) / (yMax - yMin)) * plotH;

  const ticks = 4;
  let grid = '';
  for (let i = 0; i <= ticks; i += 1) {
    const v = yMin + ((yMax - yMin) * i) / ticks;
    const y = sy(v);
    grid += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" class="grid-line"/>`;
    grid += `<text x="${pad.left - 8}" y="${y + 4}" class="axis-label" text-anchor="end">${Math.round(v)}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${sx(xMax).toFixed(1)},${sy(yMin)} L${sx(xMin).toFixed(1)},${sy(yMin)} Z`;
  const first = points[0];
  const last = points[points.length - 1];
  const dots = points
    .map((p) => `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="3" fill="${color}"/>`)
    .join('');
  const xLabels = points
    .filter((_, i) => i % Math.ceil(points.length / 7) === 0 || i === points.length - 1)
    .map((p) => `<text x="${sx(p.x)}" y="${height - 10}" class="axis-label" text-anchor="middle">${p.x}</text>`)
    .join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart" aria-label="Line chart, ${unit}">
    ${grid}
    <path d="${area}" fill="${color}" opacity="0.10"/>
    <path d="${path}" fill="none" stroke="${color}" stroke-width="2.5"/>
    ${dots}
    <text x="${sx(first.x) + 2}" y="${sy(first.y) - 10}" class="value-label">${first.y}${unit}</text>
    <text x="${sx(last.x)}" y="${sy(last.y) - 10}" class="value-label" text-anchor="end">${last.y}${unit}</text>
    ${xLabels}
  </svg>`;
}

// Vertical columns for a series over time (GDP by year).
export function columnChart(points, options) {
  const { width = 720, height = 300, unit = '', color = '#8a3324' } = options;
  const pad = { top: 26, right: 14, bottom: 34, left: 46 };
  const ys = points.map((p) => p.y);
  const yMax = Math.max(...ys) * 1.12;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const step = plotW / points.length;
  const barW = Math.min(44, step * 0.62);
  const sy = (y) => pad.top + (1 - y / yMax) * plotH;

  let grid = '';
  for (let i = 0; i <= 4; i += 1) {
    const v = (yMax * i) / 4;
    const y = sy(v);
    grid += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" class="grid-line"/>`;
    grid += `<text x="${pad.left - 8}" y="${y + 4}" class="axis-label" text-anchor="end">${Math.round(v)}</text>`;
  }
  const bars = points
    .map((p, i) => {
      const x = pad.left + step * i + (step - barW) / 2;
      const y = sy(p.y);
      const labelEvery = points.length > 8 ? 2 : 1;
      const value = i === points.length - 1 || i % labelEvery === 0
        ? `<text x="${x + barW / 2}" y="${y - 6}" class="value-label" text-anchor="middle">${p.y}${unit}</text>`
        : '';
      return `<rect x="${x}" y="${y}" width="${barW}" height="${pad.top + plotH - y}" fill="${color}" rx="2"/>
        ${value}
        <text x="${x + barW / 2}" y="${height - 10}" class="axis-label" text-anchor="middle">${p.x}</text>`;
    })
    .join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart" aria-label="Column chart, ${unit}">${grid}${bars}</svg>`;
}

// Horizontal bars for shares and rankings: one labelled row per entry,
// the bar scaled to the largest value, the value printed at its end.
export function barRows(rows, options) {
  const { unit = '%', color = '#1d4e7e', max = null } = options || {};
  const ceiling = max ?? Math.max(...rows.map((r) => r.value));
  const items = rows
    .map((r) => {
      const pct = Math.max(1.5, (r.value / ceiling) * 100);
      return `<div class="bar-row">
        <span class="bar-name">${r.name}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></span></span>
        <span class="bar-value">${r.value}${unit}</span>
      </div>`;
    })
    .join('');
  return `<div class="bar-rows">${items}</div>`;
}

// Two thin series side by side over the same years, drawn as paired
// columns with a legend: used for unemployment against inflation.
export function pairedColumns(rows, options) {
  const { width = 720, height = 280 } = options;
  const pad = { top: 30, right: 14, bottom: 34, left: 40 };
  const yMax = Math.max(...rows.flatMap((r) => [r.a, r.b])) * 1.15;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const step = plotW / rows.length;
  const barW = Math.min(16, step * 0.3);
  const sy = (v) => pad.top + (1 - v / yMax) * plotH;
  const base = pad.top + plotH;

  let grid = '';
  for (let i = 0; i <= 3; i += 1) {
    const v = (yMax * i) / 3;
    const y = sy(v);
    grid += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" class="grid-line"/>`;
    grid += `<text x="${pad.left - 8}" y="${y + 4}" class="axis-label" text-anchor="end">${v.toFixed(0)}%</text>`;
  }
  const bars = rows
    .map((r, i) => {
      const cx = pad.left + step * i + step / 2;
      return `<rect x="${cx - barW - 1}" y="${sy(r.a)}" width="${barW}" height="${base - sy(r.a)}" fill="#1d4e7e" rx="1.5"/>
        <rect x="${cx + 1}" y="${sy(r.b)}" width="${barW}" height="${base - sy(r.b)}" fill="#c08a2d" rx="1.5"/>
        <text x="${cx}" y="${height - 10}" class="axis-label" text-anchor="middle">${r.year}</text>`;
    })
    .join('');
  const legend = `<g class="chart-legend">
      <rect x="${pad.left}" y="6" width="12" height="12" fill="#1d4e7e"/><text x="${pad.left + 18}" y="17" class="legend-label">Unemployment rate</text>
      <rect x="${pad.left + 190}" y="6" width="12" height="12" fill="#c08a2d"/><text x="${pad.left + 208}" y="17" class="legend-label">Inflation (CPI)</text>
    </g>`;

  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart" aria-label="Paired columns: unemployment and inflation by year">${legend}${grid}${bars}</svg>`;
}
