// The figures behind Stateside Numbers, the United States statistical
// almanac. Every series here is a plain object in this file: the site
// fetches nothing, so what a visitor reads is exactly what is written
// below. Each indicator names the agency that publishes it and the year
// the figure belongs to, the way a printed yearbook cites its tables.
// Values are the latest published ones at the time of writing, rounded
// for display; the notes under each page say where to find the full
// official series.

// ---------------------------------------------------------------------
// Headline indicators for the overview page. `delta` is the change a
// reader most wants next to the number: against last year, or the
// change over the period the note names.

export const HEADLINES = [
  {
    label: 'Population',
    value: '340.1 million',
    delta: '+0.98% in 2024, the fastest growth since 2001',
    source: 'U.S. Census Bureau, 2024 estimate',
  },
  {
    label: 'Gross domestic product',
    value: '$29.75 trillion',
    delta: 'Real growth of 2.8% in 2024',
    source: 'Bureau of Economic Analysis, 2024',
  },
  {
    label: 'GDP per person',
    value: '$87,480',
    delta: 'Current dollars, per resident',
    source: 'Bureau of Economic Analysis, 2024',
  },
  {
    label: 'Median household income',
    value: '$80,610',
    delta: 'Up 1.3% from 2023, after inflation',
    source: 'U.S. Census Bureau, 2024',
  },
  {
    label: 'Unemployment rate',
    value: '4.0%',
    delta: 'Year average; 4.1% in December 2024',
    source: 'Bureau of Labor Statistics, 2024',
  },
  {
    label: 'Inflation (CPI, all items)',
    value: '2.9%',
    delta: 'Down from 4.1% in 2023 and 8.0% in 2022',
    source: 'Bureau of Labor Statistics, 2024',
  },
  {
    label: 'Life expectancy at birth',
    value: '78.5 years',
    delta: 'Up from 77.5 in 2022, still below 2019',
    source: 'National Center for Health Statistics, 2023',
  },
  {
    label: 'Adults with a bachelor\u2019s degree',
    value: '37.9%',
    delta: 'Of everyone aged 25 and over',
    source: 'U.S. Census Bureau, 2024',
  },
];

// ---------------------------------------------------------------------
// Population at each census and the latest estimate, in millions.
// Census Bureau decennial counts, with 2024 the annual estimate.

export const POPULATION_SERIES = [
  { year: 1900, millions: 76.2 },
  { year: 1910, millions: 92.2 },
  { year: 1920, millions: 106.0 },
  { year: 1930, millions: 123.2 },
  { year: 1940, millions: 132.2 },
  { year: 1950, millions: 151.3 },
  { year: 1960, millions: 179.3 },
  { year: 1970, millions: 203.2 },
  { year: 1980, millions: 226.5 },
  { year: 1990, millions: 248.7 },
  { year: 2000, millions: 281.4 },
  { year: 2010, millions: 308.7 },
  { year: 2020, millions: 331.5 },
  { year: 2024, millions: 340.1 },
];

// The fifteen most populous states, 2024 estimates, in millions, with
// each state's share of the national total worked out in the view.
export const STATES_BY_POPULATION = [
  { state: 'California', millions: 39.43 },
  { state: 'Texas', millions: 31.29 },
  { state: 'Florida', millions: 23.37 },
  { state: 'New York', millions: 19.87 },
  { state: 'Pennsylvania', millions: 13.06 },
  { state: 'Illinois', millions: 12.71 },
  { state: 'Ohio', millions: 11.88 },
  { state: 'Georgia', millions: 11.18 },
  { state: 'North Carolina', millions: 11.05 },
  { state: 'Michigan', millions: 10.14 },
  { state: 'New Jersey', millions: 9.50 },
  { state: 'Virginia', millions: 8.81 },
  { state: 'Washington', millions: 7.96 },
  { state: 'Arizona', millions: 7.58 },
  { state: 'Massachusetts', millions: 7.14 },
];

// Fastest-growing states 2020 to 2024, percent change in population.
export const FASTEST_GROWING_STATES = [
  { state: 'Florida', pct: 8.4 },
  { state: 'Texas', pct: 7.4 },
  { state: 'Utah', pct: 6.0 },
  { state: 'Idaho', pct: 5.9 },
  { state: 'South Carolina', pct: 5.8 },
  { state: 'North Carolina', pct: 5.7 },
];

// How the population divides by age, 2024 (percent of the total).
export const AGE_STRUCTURE = [
  { band: 'Under 18', pct: 21.5 },
  { band: '18 to 44', pct: 34.8 },
  { band: '45 to 64', pct: 24.9 },
  { band: '65 and over', pct: 18.8 },
];

// ---------------------------------------------------------------------
// Nominal GDP in trillions of current dollars (BEA), picked years.

export const GDP_SERIES = [
  { year: 2000, trillions: 10.25 },
  { year: 2005, trillions: 13.04 },
  { year: 2010, trillions: 15.05 },
  { year: 2015, trillions: 18.30 },
  { year: 2019, trillions: 21.54 },
  { year: 2020, trillions: 21.35 },
  { year: 2021, trillions: 23.68 },
  { year: 2022, trillions: 26.01 },
  { year: 2023, trillions: 27.72 },
  { year: 2024, trillions: 29.75 },
];

// Where output comes from: value added by industry, percent of GDP,
// Bureau of Economic Analysis, 2024, rounded.
export const GDP_BY_INDUSTRY = [
  { industry: 'Finance, insurance & real estate', pct: 20.8 },
  { industry: 'Professional & business services', pct: 13.1 },
  { industry: 'Government', pct: 11.9 },
  { industry: 'Manufacturing', pct: 9.9 },
  { industry: 'Health care & social assistance', pct: 8.4 },
  { industry: 'Retail trade', pct: 6.4 },
  { industry: 'Wholesale trade', pct: 5.8 },
  { industry: 'Information', pct: 5.6 },
  { industry: 'Construction', pct: 4.3 },
  { industry: 'Transportation & warehousing', pct: 3.3 },
  { industry: 'All other industries', pct: 10.5 },
];

// The labour market and prices, year by year (BLS annual averages).
export const LABOUR_AND_PRICES = [
  { year: 2015, unemployment: 5.3, inflation: 0.1 },
  { year: 2016, unemployment: 4.9, inflation: 1.3 },
  { year: 2017, unemployment: 4.4, inflation: 2.1 },
  { year: 2018, unemployment: 3.9, inflation: 2.4 },
  { year: 2019, unemployment: 3.7, inflation: 1.8 },
  { year: 2020, unemployment: 8.1, inflation: 1.2 },
  { year: 2021, unemployment: 5.4, inflation: 4.7 },
  { year: 2022, unemployment: 3.6, inflation: 8.0 },
  { year: 2023, unemployment: 3.6, inflation: 4.1 },
  { year: 2024, unemployment: 4.0, inflation: 2.9 },
];

// ---------------------------------------------------------------------
// Everyday prices a reader can check against their own receipts.
// BLS average price series and EIA, 2024 averages unless noted.

export const EVERYDAY_PRICES = [
  { item: 'Milk, whole, per gallon', price: '$4.04', source: 'BLS average prices, 2024' },
  { item: 'Eggs, grade A large, per dozen', price: '$3.17', source: 'BLS average prices, 2024' },
  { item: 'White bread, per pound', price: '$2.50', source: 'BLS average prices, 2024' },
  { item: 'Ground beef, per pound', price: '$5.58', source: 'BLS average prices, 2024' },
  { item: 'Gasoline, regular, per gallon', price: '$3.30', source: 'Energy Information Administration, 2024' },
  { item: 'Electricity, per kilowatt-hour', price: '16.5\u00a2', source: 'Energy Information Administration, 2024' },
  { item: 'Median gross rent, per month', price: '$1,487', source: 'Census Bureau, American Community Survey 2023' },
  { item: 'Median home sale price', price: '$419,200', source: 'Census Bureau & HUD, fourth quarter 2024' },
];

// Schooling of adults aged 25 and over, Census Bureau, 2024.
export const EDUCATION_LEVELS = [
  { level: 'Bachelor\u2019s degree or higher', pct: 37.9 },
  { level: 'Some college or associate degree', pct: 27.4 },
  { level: 'High school graduate only', pct: 26.3 },
  { level: 'Less than high school', pct: 8.4 },
];

// Life expectancy at birth, years (National Center for Health
// Statistics), showing the pandemic dip and the recovery since.
export const LIFE_EXPECTANCY_SERIES = [
  { year: 1990, years: 75.4 },
  { year: 2000, years: 76.8 },
  { year: 2010, years: 78.7 },
  { year: 2015, years: 78.7 },
  { year: 2019, years: 78.8 },
  { year: 2020, years: 77.0 },
  { year: 2021, years: 76.4 },
  { year: 2022, years: 77.5 },
  { year: 2023, years: 78.5 },
];

// Health at a glance: the figures readers ask for first.
export const HEALTH_INDICATORS = [
  { label: 'Infant mortality', value: '5.6 per 1,000 births', source: 'NCHS, 2023' },
  { label: 'Adults who smoke', value: '11.6% of adults', source: 'CDC National Health Interview Survey, 2023' },
  { label: 'Adults with obesity', value: '40.3% of adults', source: 'CDC, August 2021\u2013August 2023' },
  { label: 'People without health insurance', value: '8.0% of the population', source: 'Census Bureau, 2023' },
  { label: 'Births in a year', value: '3.60 million', source: 'NCHS, 2023' },
  { label: 'Deaths in a year', value: '3.09 million', source: 'NCHS, 2023' },
];

// ---------------------------------------------------------------------
// Small formatting helpers the views share.

export function formatMillions(millions) {
  return millions.toFixed(2) + 'M';
}

export function shareOf(part, whole) {
  return ((part / whole) * 100).toFixed(1) + '%';
}

export const NATIONAL_POPULATION_MILLIONS = 340.1;
