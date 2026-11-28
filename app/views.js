// The four pages of the almanac. Each view is a function that returns
// the page's HTML from the figures in data.js and the charts in
// charts.js; main.js picks the view for the current route. Every figure
// travels with the agency and year that published it, in a small source
// line, the way a yearbook table carries its footnote.

import {
  AGE_STRUCTURE,
  EDUCATION_LEVELS,
  EVERYDAY_PRICES,
  FASTEST_GROWING_STATES,
  GDP_BY_INDUSTRY,
  GDP_SERIES,
  HEADLINES,
  HEALTH_INDICATORS,
  LABOUR_AND_PRICES,
  LIFE_EXPECTANCY_SERIES,
  NATIONAL_POPULATION_MILLIONS,
  POPULATION_SERIES,
  STATES_BY_POPULATION,
  formatMillions,
  shareOf,
} from './data.js';
import { barRows, columnChart, lineChart, pairedColumns } from './charts.js';

function sourceLine(text) {
  return `<p class="source-line">Source: ${text}</p>`;
}

function sectionHead(title, intro) {
  return `<div class="section-head"><h2>${title}</h2><p>${intro}</p></div>`;
}

// ---------------------------------------------------------------------
// Overview: the country on one page.

export function overviewView() {
  const cards = HEADLINES.map(
    (h) => `<article class="stat-card">
      <span class="stat-label">${h.label}</span>
      <span class="stat-value">${h.value}</span>
      <span class="stat-delta">${h.delta}</span>
      <span class="stat-source">${h.source}</span>
    </article>`,
  ).join('');

  const growthRows = FASTEST_GROWING_STATES.map((s) => ({ name: s.state, value: s.pct }));
  const populationLine = lineChart(
    POPULATION_SERIES.map((p) => ({ x: p.year, y: p.millions })),
    { unit: 'M residents', color: '#1d4e7e' },
  );

  return `
  <section class="hero">
    <p class="hero-kicker">The United States, measured</p>
    <h1>A country of 340 million people and a $29.8 trillion economy</h1>
    <p class="hero-text">
      Stateside Numbers is a statistical almanac of the United States: the headline figures a
      reader looks up first, the charts behind them, and the tables underneath, each one
      credited to the agency that counted it. Start here for the country at a glance, then
      follow the sections for the economy, the people, and everyday life.
    </p>
  </section>

  <section class="card-grid" aria-label="Headline indicators">${cards}</section>

  <section class="panel">
    ${sectionHead('A century of growth', 'Resident population of the United States at each census, with the 2024 estimate. The line steepens after 1950 and never turns down: the country has added people in every decade since records began.')}
    ${populationLine}
    ${sourceLine('U.S. Census Bureau, decennial censuses 1900\u20132020 and the 2024 national estimate.')}
  </section>

  <section class="panel">
    ${sectionHead('Where the growth is', 'Population change 2020 to 2024, fastest-growing states. The South and the Mountain West are gaining people several times faster than the national rate of 2.6%.')}
    ${barRows(growthRows, { unit: '%', color: '#8a3324' })}
    ${sourceLine('U.S. Census Bureau, state population estimates, 2020\u20132024.')}
  </section>`;
}

// ---------------------------------------------------------------------
// Economy: output, industries, jobs and prices over time.

export function economyView() {
  const gdpColumns = columnChart(
    GDP_SERIES.map((p) => ({ x: p.year, y: p.trillions })),
    { unit: 'T', color: '#8a3324' },
  );
  const industryRows = GDP_BY_INDUSTRY.map((r) => ({ name: r.industry, value: r.pct }));
  const paired = pairedColumns(
    LABOUR_AND_PRICES.map((r) => ({ year: r.year, a: r.unemployment, b: r.inflation })),
    {},
  );
  const labourRows = LABOUR_AND_PRICES.map(
    (r) => `<tr><td>${r.year}</td><td>${r.unemployment.toFixed(1)}%</td><td>${r.inflation.toFixed(1)}%</td></tr>`,
  ).join('');

  return `
  <section class="page-head">
    <p class="hero-kicker">Economy</p>
    <h1>What the country makes, and what work pays</h1>
    <p class="hero-text">
      Output has nearly tripled in nominal terms since 2000. Services produce four dollars in
      five; manufacturing, still the largest goods industry, is one dollar in ten. The labour
      market healed from the 2020 shock within two years, while prices took longer to settle.
    </p>
  </section>

  <section class="panel">
    ${sectionHead('Gross domestic product', 'Total output in current dollars. The 2020 dip is the pandemic year; the steep climb after it is partly real growth and partly the burst of inflation that followed.')}
    ${gdpColumns}
    ${sourceLine('Bureau of Economic Analysis, national accounts, 2000\u20132024.')}
  </section>

  <section class="panel">
    ${sectionHead('Output by industry', 'Each industry\u2019s share of GDP, 2024. Finance, insurance and real estate together are the largest block; government is counted at the cost of what it provides.')}
    ${barRows(industryRows, { unit: '%', color: '#1d4e7e' })}
    ${sourceLine('Bureau of Economic Analysis, value added by industry, 2024.')}
  </section>

  <section class="panel">
    ${sectionHead('Jobs and prices, year by year', 'Unemployment and inflation rarely peak together. In 2020 joblessness spiked while inflation slept; in 2022 the pattern reversed.')}
    ${paired}
    <table class="data-table">
      <thead><tr><th>Year</th><th>Unemployment rate</th><th>Inflation (CPI)</th></tr></thead>
      <tbody>${labourRows}</tbody>
    </table>
    ${sourceLine('Bureau of Labor Statistics, annual averages, 2015\u20132024.')}
  </section>`;
}

// ---------------------------------------------------------------------
// People: states, ages, and where everyone lives.

export function peopleView() {
  const stateRows = STATES_BY_POPULATION.map(
    (s, i) => `<tr><td>${i + 1}</td><td>${s.state}</td><td>${formatMillions(s.millions)}</td><td>${shareOf(s.millions, NATIONAL_POPULATION_MILLIONS)}</td></tr>`,
  ).join('');
  const ageRows = AGE_STRUCTURE.map((a) => ({ name: a.band, value: a.pct }));

  return `
  <section class="page-head">
    <p class="hero-kicker">People</p>
    <h1>Who lives here, and where</h1>
    <p class="hero-text">
      Three in ten Americans live in California, Texas or Florida. The median age is
      39.1 years and rising slowly: nearly one resident in five is now 65 or older, a share
      that was one in eight in 2000.
    </p>
  </section>

  <section class="panel">
    ${sectionHead('The fifteen largest states', 'Population at the 2024 estimates. Together these fifteen states hold 69% of the country; the other thirty-five share the rest.')}
    <table class="data-table">
      <thead><tr><th>#</th><th>State</th><th>Population</th><th>Share of the U.S.</th></tr></thead>
      <tbody>${stateRows}</tbody>
    </table>
    ${sourceLine('U.S. Census Bureau, state population estimates, 2024.')}
  </section>

  <section class="panel">
    ${sectionHead('The population by age', 'Share of all residents in each age band, 2024. The 65-and-over band is the fastest growing of the four, which is why so much of the almanac\u2019s health section concerns older Americans.')}
    ${barRows(ageRows, { unit: '%', color: '#476b3f' })}
    ${sourceLine('U.S. Census Bureau, national population by age, 2024.')}
  </section>

  <section class="panel facts-panel">
    ${sectionHead('People, in short', 'The handful of facts about the population that come up most often.')}
    <dl class="fact-list">
      <div><dt>Median age</dt><dd>39.1 years (Census Bureau, 2024)</dd></div>
      <div><dt>Live in urban areas</dt><dd>80.0% of the population (2020 census)</dd></div>
      <div><dt>Born outside the U.S.</dt><dd>14.3% of residents (Census Bureau, 2023)</dd></div>
      <div><dt>Households</dt><dd>131.3 million, averaging 2.5 people (2024)</dd></div>
      <div><dt>Most populous city</dt><dd>New York City, 8.48 million (2024 estimate)</dd></div>
      <div><dt>Least populous state</dt><dd>Wyoming, 0.59 million (2024 estimate)</dd></div>
    </dl>
  </section>`;
}

// ---------------------------------------------------------------------
// Society: prices on the shelf, schooling, and health.

export function societyView() {
  const priceRows = EVERYDAY_PRICES.map(
    (p) => `<tr><td>${p.item}</td><td class="price-cell">${p.price}</td><td>${p.source}</td></tr>`,
  ).join('');
  const educationRows = EDUCATION_LEVELS.map((e) => ({ name: e.level, value: e.pct }));
  const lifeLine = lineChart(
    LIFE_EXPECTANCY_SERIES.map((p) => ({ x: p.year, y: p.years })),
    { unit: ' years', color: '#476b3f' },
  );
  const healthCards = HEALTH_INDICATORS.map(
    (h) => `<article class="stat-card">
      <span class="stat-label">${h.label}</span>
      <span class="stat-value stat-value-small">${h.value}</span>
      <span class="stat-source">${h.source}</span>
    </article>`,
  ).join('');

  return `
  <section class="page-head">
    <p class="hero-kicker">Society</p>
    <h1>Prices, schooling and health</h1>
    <p class="hero-text">
      The statistics of ordinary life: what a gallon of milk costs, how far schooling goes,
      and how long people live. Life expectancy has recovered most of what the pandemic took,
      and a bachelor\u2019s degree is now held by more than a third of adults.
    </p>
  </section>

  <section class="panel">
    ${sectionHead('Everyday prices', 'Average prices for the items in a weekly shop, plus the two big ones: rent and a home. Averages hide wide regional spreads \u2014 gasoline differs by more than a dollar a gallon between the cheapest and dearest states.')}
    <table class="data-table">
      <thead><tr><th>Item</th><th>Average price</th><th>Published by</th></tr></thead>
      <tbody>${priceRows}</tbody>
    </table>
    ${sourceLine('Bureau of Labor Statistics average price series; Energy Information Administration; Census Bureau.')}
  </section>

  <section class="panel">
    ${sectionHead('How far schooling goes', 'Highest level completed by adults aged 25 and over, 2024. Nine in ten finished high school; the bachelor\u2019s-or-higher share has doubled since 1990.')}
    ${barRows(educationRows, { unit: '%', color: '#c08a2d' })}
    ${sourceLine('U.S. Census Bureau, Current Population Survey, 2024.')}
  </section>

  <section class="panel">
    ${sectionHead('Life expectancy', 'Expected years of life at birth. Three decades of slow gains, a sharp pandemic fall in 2020\u201321, and a recovery that by 2023 had reclaimed most of the loss.')}
    ${lifeLine}
    ${sourceLine('National Center for Health Statistics, national vital statistics, 1990\u20132023.')}
  </section>

  <section class="card-grid" aria-label="Health indicators">${healthCards}</section>`;
}
