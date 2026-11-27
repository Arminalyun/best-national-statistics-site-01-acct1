// Indonesia in Numbers — the data, baked in at build time.
// Source: World Bank Open Data API (api.worldbank.org), fetched 27 Nov 2026.
// Every series below is a World Bank indicator; its code travels with it, and the
// site prints "World Bank, <year>" next to every figure it shows. Values are rounded
// for display (population and labour force to the nearest person where shown whole);
// the rounding never changes a story by more than the last digit shown.

export const SOURCE = 'World Bank Open Data';
export const FETCHED = '27 Nov 2026';
export const COUNTRY = 'Indonesia';
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Each series: the World Bank indicator code, a plain label, the unit the values
// are in, and one value per year in YEARS (or its own years where the Bank's
// coverage is shorter — the site always says which years a chart covers).
export const IDN = {
  pop: { code: 'SP.POP.TOTL', label: 'Population', unit: 'people', values: [261799249, 264627418, 267346658, 269951846, 272489381, 274814866, 276758053, 278830529, 281190067, 283487931] },
  popGrowth: { code: 'SP.POP.GROW', label: 'Population growth', unit: '% per year', values: [1.12, 1.07, 1.02, 0.97, 0.94, 0.85, 0.71, 0.75, 0.84, 0.81] },
  urban: { code: 'SP.URB.TOTL.IN.ZS', label: 'Urban population', unit: '% of population', values: [53.17, 53.81, 54.45, 55.10, 55.74, 56.28, 56.88, 57.49, 58.12, 58.75] },
  rural: { code: 'SP.RUR.TOTL.ZS', label: 'Rural population', unit: '% of population', values: [46.83, 46.19, 45.55, 44.90, 44.26, 43.72, 43.12, 42.51, 41.88, 41.25] },
  gdp: { code: 'NY.GDP.MKTP.CD', label: 'GDP', unit: '$bn, current US$', values: [860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3] },
  gdpPpp: { code: 'NY.GDP.PCAP.PP.CD', label: 'GDP per capita, PPP', unit: 'current international $', values: [10028, 10263, 10688, 11372, 11986, 11729, 12757, 14283, 15428, 16472] },
  gdpGrowth: { code: 'NY.GDP.MKTP.KD.ZG', label: 'GDP growth', unit: '% per year', values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03] },
  savings: { code: 'NY.GNS.ICTR.ZS', label: 'Gross savings', unit: '% of GDP', values: [30.12, 29.92, 30.88, 31.68, 30.90, 29.23, 32.94, 37.00, 35.86, 34.68] },
  exports: { code: 'NE.EXP.GNFS.ZS', label: 'Exports of goods and services', unit: '% of GDP', values: [21.16, 19.09, 20.18, 21.00, 18.59, 17.33, 21.42, 24.50, 21.81, 22.31] },
  fdi: { code: 'BX.KLT.DINV.WD.GD.ZS', label: 'Foreign direct investment, net inflows', unit: '% of GDP', values: [2.30, 0.49, 2.02, 1.81, 2.23, 1.81, 1.79, 1.87, 1.57, 1.74] },
  inflation: { code: 'FP.CPI.TOTL.ZG', label: 'Inflation, consumer prices', unit: '% per year', values: [6.36, 3.53, 3.81, 3.20, 3.03, 1.92, 1.56, 4.21, 3.67, 2.18] },
  unemp: { code: 'SL.UEM.TOTL.ZS', label: 'Unemployment', unit: '% of labour force', values: [4.51, 4.30, 3.78, 4.39, 3.59, 4.26, 3.83, 3.46, 3.31, 3.30] },
  labour: { code: 'SL.TLF.TOTL.IN', label: 'Labour force', unit: 'million people', values: [127.3, 128.5, 130.9, 134.5, 137.4, 137.4, 135.7, 139.6, 143.3, 145.2] },
  life: { code: 'SP.DYN.LE00.IN', label: 'Life expectancy at birth', unit: 'years', values: [69.52, 69.73, 69.95, 70.08, 70.35, 68.82, 67.45, 70.93, 71.15, 71.29] },
  fertility: { code: 'SP.DYN.TFRT.IN', label: 'Fertility rate', unit: 'births per woman', values: [2.35, 2.31, 2.25, 2.22, 2.21, 2.19, 2.17, 2.15, 2.13, 2.12] },
  mortality: { code: 'SH.DYN.MORT', label: 'Mortality rate, under-5', unit: 'per 1,000 live births', values: [26.1, 25.0, 23.8, 22.8, 21.8, 20.8, 19.9, 19.1, 18.4, 17.7] },
  primary: { code: 'SE.PRM.NENR', label: 'School enrolment, primary', unit: '% net', years: [2016, 2017, 2018], values: [92.8, 94.1, 93.5], note: 'Latest available year is 2018.' },
  secondary: { code: 'SE.SEC.NENR', label: 'School enrolment, secondary', unit: '% net', years: [2015, 2018], values: [75.8, 78.7], note: 'Latest available year is 2018.' },
  poverty: { code: 'SI.POV.DDAY', label: 'Poverty headcount at $3.00 a day (2021 PPP)', unit: '% of population', values: [21.6, 18.0, 14.8, 12.5, 10.9, 9.8, 8.6, 7.9, 6.7, 5.4] },
  internet: { code: 'IT.NET.USER.ZS', label: 'Individuals using the Internet', unit: '% of population', values: [22.1, 25.4, 32.3, 39.9, 47.7, 53.7, 62.1, 66.5, 69.2, 72.8] },
  agriLand: { code: 'AG.LND.AGRI.ZS', label: 'Agricultural land', unit: '% of land area', values: [27.61, 27.87, 27.76, 28.41, 28.75, 28.97, 28.96, 29.01, 28.91, 28.93] },
  forest: { code: 'AG.LND.FRST.ZS', label: 'Forest area', unit: '% of land area', values: [50.61, 50.67, 50.73, 50.78, 50.84, 50.90, 50.54, 50.58, 50.63, 50.67] },
  protected: { code: 'ER.PTD.TOTL.ZS', label: 'Terrestrial and marine protected areas', unit: '% of total territorial area', values: [5.1, 5.1, 5.1, 5.3, 5.3, 5.3, 5.3, 5.3, 5.3, 5.2] },
  renewable: { code: 'EG.ELC.RNEW.ZS', label: 'Renewable electricity output', unit: '% of total electricity output', years: [2015, 2016, 2017, 2018, 2019, 2020, 2021], values: [13.6, 15.1, 15.7, 15.6, 14.6, 15.8, 15.5], note: 'Latest available year is 2021.' },
  pm25: { code: 'EN.ATM.PM25.MC.M3', label: 'PM2.5 air pollution, mean annual exposure', unit: 'micrograms per cubic metre', years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023], values: [25.6, 21.0, 17.8, 20.4, 24.0, 18.9, 20.0, 19.8, 20.8], note: 'Latest available year is 2023.' },
  energy: { code: 'EG.USE.PCAP.KG.OE', label: 'Energy use', unit: 'kg of oil equivalent per capita', values: [704, 724, 761, 833, 850, 856, 904, 970, 992, 1020] },
};

// Neighbours and the world's big economies, 2024 unless a year is named.
// popK is thousands of people, gdpB is $bn current US$, ppp is current
// international $, poverty is % at $3.00 a day (2021 PPP); null means the Bank
// published no value for that country in 2023–2024, and the site says so.
export const COMPARE = [
  { name: 'Indonesia', iso: 'IDN', popK: 283488, gdpB: 1396.3, ppp: 16472, life: 71.3, growth: 5.0, unemp: 3.3, infl: 2.2, poverty: 5.4, povertyYear: 2024 },
  { name: 'Malaysia', iso: 'MYS', popK: 35558, gdpB: 422.2, ppp: 38836, life: 76.8, growth: 5.1, unemp: 3.9, infl: 1.8, poverty: null, povertyYear: null },
  { name: 'Thailand', iso: 'THA', popK: 71668, gdpB: 529.4, ppp: 24909, life: 76.6, growth: 3.0, unemp: 0.8, infl: 0.4, poverty: 0.0, povertyYear: 2024 },
  { name: 'Vietnam', iso: 'VNM', popK: 100988, gdpB: 476.3, ppp: 16388, life: 74.7, growth: 7.0, unemp: 1.6, infl: 3.6, poverty: null, povertyYear: null },
  { name: 'Philippines', iso: 'PHL', popK: 115844, gdpB: 461.7, ppp: 11814, life: 70.0, growth: 5.7, unemp: 2.2, infl: 3.2, poverty: 5.3, povertyYear: 2023 },
  { name: 'Singapore', iso: 'SGP', popK: 6037, gdpB: 572.9, ppp: 153161, life: 83.4, growth: 5.3, unemp: 2.7, infl: 2.4, poverty: null, povertyYear: null },
  { name: 'Japan', iso: 'JPN', popK: 123975, gdpB: 4190.0, ppp: 54156, life: 84.0, growth: -0.2, unemp: 2.5, infl: 2.7, poverty: null, povertyYear: null },
  { name: 'China', iso: 'CHN', popK: 1408975, gdpB: 18729.7, ppp: 27140, life: 78.0, growth: 5.0, unemp: 4.6, infl: 0.2, poverty: null, povertyYear: null },
  { name: 'India', iso: 'IND', popK: 1450936, gdpB: 3760.8, ppp: 10719, life: 72.2, growth: 7.1, unemp: 4.2, infl: 5.0, poverty: 2.6, povertyYear: 2023 },
  { name: 'United States', iso: 'USA', popK: 340004, gdpB: 29298.0, ppp: 86170, life: 78.9, growth: 2.8, unemp: 4.0, infl: 3.0, poverty: 1.1, povertyYear: 2024 },
];

// The site's sections, in order. Each is a hash route with its own page.
export const SECTIONS = [
  { route: '', label: 'Overview' },
  { route: 'population', label: 'Population' },
  { route: 'economy', label: 'Economy' },
  { route: 'prices-jobs', label: 'Prices & jobs' },
  { route: 'people', label: 'People' },
  { route: 'environment', label: 'Environment' },
  { route: 'compare', label: 'Compare' },
  { route: 'sources', label: 'Sources' },
];
