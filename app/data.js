// Nihon Numbers — all figures from research-japan.md (verified 28 Nov 2026).
// Every figure carries its source + year. Nothing here is estimated.

const JAPAN = {
  name: "Japan",
  capital: "Tokyo",
  currency: "Japanese yen (JPY)",
  government: "Constitutional monarchy with a parliamentary system",
  worldPopRank: "11th–12th",
  totalAreaKm2: 377975,
  landAreaKm2: 364569,
  densityTotal: 327.5,
  densityLand: 340.1
};

const HEADLINE = [
  { key: "population", label: "Population", value: "123,802,000", sub: "123.802 million — down 550,000 (−0.44%) on 2023, 14th straight fall", short: "Down 550,000 (−0.44%) on 2023 — 14th straight fall", year: "1 Oct 2024", source: "Statistics Bureau of Japan, Population Estimates" },
  { key: "gdp", label: "GDP, nominal", value: "$4.19 trillion", sub: "¥609.29tn is the Cabinet Office first release (Feb 2025); later revisions raised yen GDP — current WDI vintage", short: "¥609.29tn in yen — Cabinet Office first release", year: "2024", source: "World Bank WDI, current vintage; Cabinet Office" },
  { key: "gdppc", label: "GDP per capita", value: "$33,797", sub: "$52,364 at purchasing-power parity (PPP); IMF: ~$33,960", short: "$52,364 at PPP", year: "2024", source: "World Bank WDI, current vintage" },
  { key: "unemployment", label: "Unemployment rate", value: "2.5%", sub: "Annual average; 1.76 million unemployed; lowest since 2019", short: "Annual average · 1.76m jobless", year: "2024", source: "Statistics Bureau of Japan, Labour Force Survey" },
  { key: "poverty", label: "Relative poverty rate", value: "15.0%", sub: "Income year 2024 (latest official, MHLW 2025 survey); threshold ¥1.38m/yr; child 11.0%", short: "¥1.38m/yr · child 11.0%", year: "2024", source: "MHLW, Living Conditions Survey 2025" },
  { key: "inflation", label: "Inflation (CPI, all items)", value: "+2.7%", sub: "Annual average; index 108.5 (2020=100). Core +2.5%, core-core +2.4%", short: "Index 108.5 (2020=100)", year: "2024", source: "Statistics Bureau of Japan, CPI Annual Report" }
];

const LIFE = {
  female: { value: "87.13", note: "years — world #1 for women, 40th straight year" },
  male: { value: "81.09", note: "years — world #6" },
  both: { value: "84.04", note: "years, both sexes" },
  year: "2024", source: "MHLW, Abridged Life Tables 2024"
};

const EDUCATION = {
  young: { value: "66%", note: "of 25–34-year-olds hold a tertiary qualification (OECD average 48%)" },
  adult: { value: "57%", note: "of 25–64-year-olds (OECD average 42%)" },
  year: "2024", source: "OECD, Education at a Glance 2025",
  literacyNote: "Japan does not publish a literacy rate (CIA World Factbook lists it as not available), so tertiary attainment is used as the education headline."
};

const AGE_STRUCTURE = [
  { group: "Ages 0–14", value: 13830000, pct: 11.2 },
  { group: "Ages 15–64", value: 73728000, pct: 59.6 },
  { group: "Ages 65+", value: 36243000, pct: 29.3 }
];
const AGE_YEAR = "1 Oct 2024";
const AGE_SOURCE = "Statistics Bureau of Japan, Current Population Estimates";

const POP_TREND = [
  { year: 2015, pop: 127141000 }, { year: 2016, pop: 127076000 },
  { year: 2017, pop: 126972000 }, { year: 2018, pop: 126811000 },
  { year: 2019, pop: 126633000 }, { year: 2020, pop: 126261000 },
  { year: 2021, pop: 125681593 }, { year: 2022, pop: 125124989 },
  { year: 2023, pop: 124516650 }, { year: 2024, pop: 123975371 }
];
const POP_TREND_SOURCE = "World Bank, World Development Indicators (SP.POP.TOTL, mid-year)";
// NOTE: the World Bank mid-year series (2024: 123,975,371) differs from the
// Statistics Bureau 1-October estimate (2024: 123,802,000) by reference date
// and revision vintage. The two series are never mixed.

const POP_1OCT = [
  { year: 2019, pop: 126555000 }, { year: 2020, pop: 126146099 },
  { year: 2021, pop: 125502000 }, { year: 2022, pop: 124947000 },
  { year: 2023, pop: 124352000 }, { year: 2024, pop: 123802000 }
];
const POP_1OCT_SOURCE = "Statistics Bureau of Japan, Population Estimates (1 October)";

const VITAL = {
  fertility: { value: "1.15", note: "total fertility rate — record low, down from 1.20 in 2023" },
  births: { value: "686,061", note: "live births — first year below 700,000 since records began in 1899; −5.7% on 2023 (preliminary; confirmed 686,173)" },
  deaths: { value: "1,605,298", note: "deaths — highest in the postwar period (preliminary; confirmed 1,605,378)" },
  naturalDecrease: { value: "919,237", note: "natural decrease (deaths minus births) — record; 18th straight year" },
  marriages: { value: "485,063", note: "marriages — up 10,322 on 2023, first rise in 2 years" },
  year: "2024", source: "MHLW, Vital Statistics 2024 (Japanese nationals in Japan only)",
  male: 60233000, female: 63569000, maleFemaleYear: "1 Oct 2024",
  maleFemaleSource: "Statistics Bureau of Japan, Current Population Estimates",
  census2025: { value: "123,049,524", note: "preliminary count, 2025 Population Census, 1 Oct 2025 — final results may revise", source: "Statistics Bureau of Japan, 2025 Population Census preliminary counts (released 29 May 2026)" }
};

const GDP_SECTORS = [
  { name: "Services (tertiary)", share: 71.4, raw: 71.43 },
  { name: "Industry (secondary)", share: 26.8, raw: 26.78 },
  { name: "Agriculture, forestry & fishing (primary)", share: 1.0, raw: 0.96 },
  { name: "Taxes less subsidies on products (residual)", share: 0.8, raw: 0.83, residual: true }
];
const GDP_SECTORS_SOURCE = "World Bank WDI, value added by sector (% of GDP), 2024";
const MANUFACTURING = { value: "18.8%", note: "manufacturing, a subset of industry", year: "2024", source: "World Bank WDI" };
const GDP_EXTRA = {
  // 2024 real growth is −0.2% on the current World Bank vintage (WDI last
  // updated 11 Nov 2026). The Cabinet Office first release (Feb 2025) gave
  // +0.1%; later revisions put 2024 at −0.2%. The chart series uses the
  // current vintage throughout — see GDP_GROWTH below.
  realGrowth: "−0.2%", realGrowthNote: "Current World Bank vintage; Cabinet Office first release (Feb 2025) gave +0.1%", realGrowthSource: "World Bank WDI (NY.GDP.MKTP.KD.ZG)",
  gdpYen: "¥609.29 trillion", gdpYenNote: "Cabinet Office first annual release (Feb 2025); later annual revisions are higher — the yen figure is vintage-sensitive, not final",
  gdpUsd: "$4.19 trillion", gdpUsdNote: "World Bank WDI, current vintage (API last updated 11 Nov 2026). The first-release vintage gave $4.02tn; the revision reflects higher revised yen GDP (Cabinet Office FY2024 annual estimates, Dec 2025). IMF WEO (Oct 2026) also puts it at $4.19tn",
  gdpPcPpp: "$52,364", year: "2024"
};

const TRADE = {
  headline: {
    // 2024 yen figures are the Statistical Handbook of Japan 2026,
    // Table 11.1 (MOF Trade Statistics, customs basis). The provisional
    // January-2025 release gave exports ¥107.912tn and imports ¥112.424tn;
    // the Handbook series is used consistently for the 2015–2024 chart.
    exportsYen: "¥107.088 trillion", exportsYenChange: "+6.2% YoY — record high",
    importsYen: "¥112.716 trillion", importsYenChange: "+2.1% YoY",
    balanceYen: "−¥5.628 trillion", balanceNote: "goods trade deficit, 4th straight year",
    exportsUsd: "$707.0 billion", importsUsd: "$743.5 billion", balanceUsd: "−$36.5 billion",
    exportsGands: "$921.0 billion", exportsGandsNote: "goods & services — 22.0% of GDP",
    importsGands: "$958.4 billion",
    fx: "¥150.97 per US$ (2024 average, MOF)"
  },
  mofYear: "2024 (calendar year)", mofSource: "Ministry of Finance, Trade Statistics of Japan 2024, via Statistical Handbook of Japan 2026, Table 11.1 (customs basis)",
  mofVintageNote: "Provisional January-2025 release gave exports ¥107.912tn, imports ¥112.424tn, balance −¥5.3325tn; the Handbook figures above are used consistently with the 2015–2024 series.",
  wbSource: "World Bank WDI, merchandise trade (TX.VAL.MRCH.CD.WT / TM.VAL.MRCH.CD.WT)",
  partners: [
    { rank: 1, market: "United States", value: "$144.2 billion", num: 144.2, note: "¥21.30 trillion, +5.1% YoY", share: "19.0%" },
    { rank: 2, market: "China", value: "$137.6 billion", num: 137.6, note: "", share: "18.1%" },
    { rank: 3, market: "South Korea", value: "about $44 billion", num: 44, note: "", share: "6.2%" }
  ],
  partnersNote: "Export markets, goods, 2024, customs basis. China is also Japan's largest source of imports (about $165 billion; aggregators differ, so only the ranking is quoted). Source: MOF Trade Statistics.",
  goods: [
    { group: "Vehicles and parts", share: 21.7 },
    { group: "Machinery and computers", share: 19.1 },
    { group: "Electrical machinery and electronics", share: 18.5 }
  ],
  goodsSource: "Customs-based shares, 2024",
  topGood: { name: "Automobiles", value: "¥10.85 trillion", note: "largest single export category by value (~$73 billion, +5% YoY)", year: "2024" }
};

// Prefectures: population — Statistics Bureau of Japan, Current Population
// Estimates, 1 Oct 2024 (rounded to nearest 10,000 in the source). Area —
// Geospatial Information Authority of Japan (GSI), via Wikipedia's
// "List of Japanese prefectures by population" (1 Oct 2025 table).
// Density computed as population ÷ area, 1 decimal place.
// The 47 figures sum to 123,803,000 vs the national total 123,802,000 —
// a 1,000-person rounding difference in the source; left as published.
const PREFECTURES = [
  { name: "Tokyo", pop: 14178000, area: 2194.03 },
  { name: "Kanagawa", pop: 9225000, area: 2416.11 },
  { name: "Osaka", pop: 8757000, area: 1905.32 },
  { name: "Aichi", pop: 7460000, area: 5173.07 },
  { name: "Saitama", pop: 7332000, area: 3797.75 },
  { name: "Chiba", pop: 6251000, area: 5157.57 },
  { name: "Hyogo", pop: 5337000, area: 8401.02 },
  { name: "Fukuoka", pop: 5092000, area: 4986.51 },
  { name: "Hokkaido", pop: 5043000, area: 83424.44 },
  { name: "Shizuoka", pop: 3527000, area: 7777.35 },
  { name: "Ibaraki", pop: 2806000, area: 6097.39 },
  { name: "Hiroshima", pop: 2714000, area: 8479.65 },
  { name: "Kyoto", pop: 2520000, area: 4612.20 },
  { name: "Miyagi", pop: 2248000, area: 7282.29 },
  { name: "Niigata", pop: 2099000, area: 12583.96 },
  { name: "Nagano", pop: 1987000, area: 13561.56 },
  { name: "Gifu", pop: 1916000, area: 10621.29 },
  { name: "Gunma", pop: 1890000, area: 6362.28 },
  { name: "Tochigi", pop: 1885000, area: 6408.09 },
  { name: "Okayama", pop: 1831000, area: 7114.33 },
  { name: "Fukushima", pop: 1743000, area: 13784.14 },
  { name: "Mie", pop: 1711000, area: 5774.49 },
  { name: "Kumamoto", pop: 1697000, area: 7409.46 },
  { name: "Kagoshima", pop: 1532000, area: 9187.06 },
  { name: "Okinawa", pop: 1466000, area: 2282.59 },
  { name: "Shiga", pop: 1402000, area: 4017.38 },
  { name: "Nara", pop: 1285000, area: 3690.94 },
  { name: "Yamaguchi", pop: 1281000, area: 6112.54 },
  { name: "Ehime", pop: 1276000, area: 5676.19 },
  { name: "Nagasaki", pop: 1252000, area: 4130.98 },
  { name: "Aomori", pop: 1165000, area: 9645.64 },
  { name: "Iwate", pop: 1145000, area: 15275.01 },
  { name: "Ishikawa", pop: 1098000, area: 4190.94 },
  { name: "Oita", pop: 1085000, area: 6340.76 },
  { name: "Miyazaki", pop: 1033000, area: 7735.22 },
  { name: "Yamagata", pop: 1011000, area: 9323.15 },
  { name: "Toyama", pop: 997000, area: 4247.58 },
  { name: "Kagawa", pop: 917000, area: 1876.78 },
  { name: "Akita", pop: 897000, area: 11637.52 },
  { name: "Wakayama", pop: 880000, area: 4724.65 },
  { name: "Yamanashi", pop: 791000, area: 4465.27 },
  { name: "Saga", pop: 788000, area: 2440.69 },
  { name: "Fukui", pop: 739000, area: 4190.52 },
  { name: "Tokushima", pop: 685000, area: 4146.75 },
  { name: "Kochi", pop: 656000, area: 7103.63 },
  { name: "Shimane", pop: 642000, area: 6707.89 },
  { name: "Tottori", pop: 531000, area: 3507.14 }
];
const PREF_SOURCE_POP = "Statistics Bureau of Japan, Current Population Estimates, 1 Oct 2024";
const PREF_SOURCE_AREA = "Geospatial Information Authority of Japan (GSI)";
const PREF_NOTES = [
  "The top 5 prefectures (Tokyo, Kanagawa, Osaka, Aichi, Saitama) hold 37.9% of the national population.",
  "Only Tokyo (+92,000) and Saitama (+1,000) grew in 2024; the other 45 prefectures declined. Akita had the fastest rate of decrease.",
  "Largest by area: Hokkaido, 83,424.44 km² (22.1% of Japan). Smallest: Kagawa, 1,876.78 km².",
  "Densest: Tokyo (6,462.1/km²); least dense: Hokkaido (60.4/km²).",
  "11 prefectures have fewer than 1 million residents: Toyama, Kagawa, Akita, Wakayama, Yamanashi, Saga, Fukui, Tokushima, Kochi, Shimane, Tottori.",
  "Prefecture populations sum to 123,803,000 vs the national total of 123,802,000 — a 1,000-person rounding difference in the source table, left as published. Prefecture areas sum to 377,981.12 km² vs the GSI national total of 377,975 km² (survey vintage/rounding)."
];

function density(p) { return p.pop / p.area; }
function fmt(n) { return n.toLocaleString("en-US"); }

// ---- New annual series 2015–2024 (research-japan.md, added 28 Nov 2026) ----
// Each series comes from ONE consistent source for all ten years. Chart
// helpers in charts.js are generic: new series can be added here and drawn
// with lineChart / multiLineChart / vbarChart without touching charts.js.

// Real GDP growth, annual % — World Bank WDI NY.GDP.MKTP.KD.ZG, fetched
// from the World Bank API 28 Nov 2026 (API lastupdated 2026-11-11).
// 2024 is −0.2% on this current vintage (first release Feb 2025: +0.1%).
const GDP_GROWTH = [
  { year: 2015, growth: 1.8 }, { year: 2016, growth: 0.7 },
  { year: 2017, growth: 1.6 }, { year: 2018, growth: 0.8 },
  { year: 2019, growth: -0.3 }, { year: 2020, growth: -4.3 },
  { year: 2021, growth: 3.6 }, { year: 2022, growth: 1.3 },
  { year: 2023, growth: 0.7 }, { year: 2024, growth: -0.2 }
];
const GDP_GROWTH_SOURCE = "World Bank WDI (NY.GDP.MKTP.KD.ZG), current vintage";

// Live births & deaths — MHLW Vital Statistics, Japanese nationals in
// Japan only. 2015–2023 confirmed counts; 2024 preliminary
// (confirmed 2024: 686,173 births, 1,605,378 deaths).
const BIRTHS_DEATHS = [
  { year: 2015, births: 1005721, deaths: 1290510, natural: -284789 },
  { year: 2016, births: 977242, deaths: 1308158, natural: -330916 },
  { year: 2017, births: 946146, deaths: 1340567, natural: -394421 },
  { year: 2018, births: 918397, deaths: 1362482, natural: -444085 },
  { year: 2019, births: 865239, deaths: 1381093, natural: -515854 },
  { year: 2020, births: 840832, deaths: 1372648, natural: -531816 },
  { year: 2021, births: 811604, deaths: 1439809, natural: -628205 },
  { year: 2022, births: 770759, deaths: 1569050, natural: -798291 },
  { year: 2023, births: 727277, deaths: 1575936, natural: -848659 },
  { year: 2024, births: 686061, deaths: 1605298, natural: -919237 }
];
const BIRTHS_DEATHS_SOURCE = "MHLW, Vital Statistics of Japan (Japanese nationals in Japan only)";

// Total fertility rate — MHLW Vital Statistics (same source table as above).
const TFR_SERIES = [
  { year: 2015, tfr: 1.451 }, { year: 2016, tfr: 1.442 },
  { year: 2017, tfr: 1.428 }, { year: 2018, tfr: 1.416 },
  { year: 2019, tfr: 1.361 }, { year: 2020, tfr: 1.330 },
  { year: 2021, tfr: 1.303 }, { year: 2022, tfr: 1.257 },
  { year: 2023, tfr: 1.201 }, { year: 2024, tfr: 1.147 }
];
const TFR_SOURCE = "MHLW, Vital Statistics of Japan";

// Goods exports & imports, billion yen — MOF Trade Statistics, customs
// basis (exports FOB, imports CIF), via Statistical Handbook of Japan
// 2026, Table 11.1. Surplus years: 2016, 2017, 2020 only.
const TRADE_SERIES = [
  { year: 2015, exports: 75614, imports: 78406, balance: -2792 },
  { year: 2016, exports: 70036, imports: 66042, balance: 3994 },
  { year: 2017, exports: 78286, imports: 75379, balance: 2907 },
  { year: 2018, exports: 81479, imports: 82703, balance: -1225 },
  { year: 2019, exports: 76932, imports: 78600, balance: -1668 },
  { year: 2020, exports: 68399, imports: 68011, balance: 388 },
  { year: 2021, exports: 83091, imports: 84875, balance: -1784 },
  { year: 2022, exports: 98174, imports: 118503, balance: -20330 },
  { year: 2023, exports: 100873, imports: 110395, balance: -9522 },
  { year: 2024, exports: 107088, imports: 112716, balance: -5628 }
];
const TRADE_SERIES_SOURCE = "Ministry of Finance, Trade Statistics, via Statistical Handbook of Japan 2026, Table 11.1";

// CPI inflation by measure, 2024 — Statistics Bureau of Japan, CPI Annual
// Report 2024 (index 2020=100: all items 108.5; core 107.9; core-core 107.0).
const CPI_BARS = [
  { label: "Headline", full: "All items", value: 2.7, display: "+2.7%" },
  { label: "Core", full: "Less fresh food", value: 2.5, display: "+2.5%" },
  { label: "Core-core", full: "Less fresh food and energy", value: 2.4, display: "+2.4%" }
];
const CPI_SOURCE = "Statistics Bureau of Japan, CPI Annual Report 2024";

// Life expectancy at birth, years — MHLW, Abridged Life Tables 2024.
const LIFE_BARS = [
  { label: "Women", value: 87.13, display: "87.13 years" },
  { label: "Men", value: 81.09, display: "81.09 years" },
  { label: "Both sexes", value: 84.04, display: "84.04 years" }
];
const LIFE_SOURCE = "MHLW, Abridged Life Tables 2024";

// Tertiary attainment vs OECD average, % — OECD, Education at a Glance 2025.
const EDUCATION_GROUPS = [
  { label: "Ages 25–34", bars: [
    { label: "Japan", value: 66, color: "#3b5bdb" },
    { label: "OECD average", value: 48, color: "#a5b4fc" } ] },
  { label: "Ages 25–64", bars: [
    { label: "Japan", value: 57, color: "#3b5bdb" },
    { label: "OECD average", value: 42, color: "#a5b4fc" } ] }
];
const EDUCATION_SOURCE = "OECD, Education at a Glance 2025";

// ---- Sparkline series 2015–2024 (research-sparklines.md, 28 Nov 2026) ----
// One consistent source per series for all ten years. GDP / GDP per capita /
// CPI use the CURRENT World Bank vintage (API lastupdated 2026-11-11) —
// that is why the 2024 endpoints ($4.19tn, $33,797) match the revised
// headlines above, not the first-release vintage ($4.02tn, $32,465).
// Unemployment uses the Statistics Bureau Labour Force Survey annual
// averages (World Bank modelled ILO series agrees to 1 decimal).
// Poverty has NO annual series: only MHLW survey points (see below).

// GDP nominal, $ billion — World Bank WDI NY.GDP.MKTP.CD.
const GDP_NOMINAL = [
  { year: 2015, value: 4534.44 }, { year: 2016, value: 5110.36 },
  { year: 2017, value: 5038.23 }, { year: 2018, value: 5154.29 },
  { year: 2019, value: 5245.76 }, { year: 2020, value: 5189.20 },
  { year: 2021, value: 5225.93 }, { year: 2022, value: 4447.98 },
  { year: 2023, value: 4384.85 }, { year: 2024, value: 4190.01 }
];
const GDP_NOMINAL_SOURCE = "World Bank WDI (NY.GDP.MKTP.CD), current vintage";
// Peak 2021 ($5.23tn); the 2022–2024 fall is mostly yen weakness vs the
// dollar, not real contraction (real GDP 2022 +1.3%, 2023 +0.7%, 2024 −0.2%).

// GDP per capita, current US$ — World Bank WDI NY.GDP.PCAP.CD.
const GDP_PC = [
  { year: 2015, value: 35665 }, { year: 2016, value: 40215 },
  { year: 2017, value: 39680 }, { year: 2018, value: 40645 },
  { year: 2019, value: 41425 }, { year: 2020, value: 41099 },
  { year: 2021, value: 41581 }, { year: 2022, value: 35548 },
  { year: 2023, value: 35215 }, { year: 2024, value: 33797 }
];
const GDP_PC_SOURCE = "World Bank WDI (NY.GDP.PCAP.CD), current vintage";

// Unemployment, annual average % — Statistics Bureau of Japan, Labour
// Force Survey (Basic Tabulation, long-term Table 2-1, original data).
const UNEMPLOYMENT_LFS = [
  { year: 2015, value: 3.4 }, { year: 2016, value: 3.1 },
  { year: 2017, value: 2.8 }, { year: 2018, value: 2.5 },
  { year: 2019, value: 2.4 }, { year: 2020, value: 2.8 },
  { year: 2021, value: 2.8 }, { year: 2022, value: 2.6 },
  { year: 2023, value: 2.6 }, { year: 2024, value: 2.5 }
];
const UNEMPLOYMENT_SOURCE = "Statistics Bureau of Japan, Labour Force Survey (annual averages)";

// CPI, all items, YoY % (annual average) — World Bank WDI FP.CPI.TOTL.ZG,
// which mirrors the Statistics Bureau CPI; cross-checked against the
// Statistics Bureau CPI Annual Report 2024 (+2.7%) and IMF WEO.
// Unrounded API values are stored so 2020 formats as −0.0%, as published.
const CPI_YOY = [
  { year: 2015, value: 0.80 }, { year: 2016, value: -0.13 },
  { year: 2017, value: 0.48 }, { year: 2018, value: 0.99 },
  { year: 2019, value: 0.47 }, { year: 2020, value: -0.02 },
  { year: 2021, value: -0.23 }, { year: 2022, value: 2.50 },
  { year: 2023, value: 3.27 }, { year: 2024, value: 2.74 }
];
const CPI_YOY_SOURCE = "World Bank WDI (FP.CPI.TOTL.ZG); Statistics Bureau CPI Annual Report";

// Relative poverty, survey years only — MHLW, Comprehensive Survey of
// Living Conditions. NO annual series exists (survey every 3 years);
// do NOT interpolate between these points. 2018 uses the NEW OECD
// income standard (old standard: 15.4% overall, 13.5% child); since
// 2021 all figures use the new standard. Thresholds: ¥1.27m/yr (2021),
// ¥1.38m/yr (2024). Single-parent households: 44.5% (2021), 44.7% (2024).
const POVERTY_SURVEY = [
  { year: 2012, all: 16.1, child: 16.3 },
  { year: 2015, all: 15.7, child: 13.9 },
  { year: 2018, all: 15.7, child: 14.0 },
  { year: 2021, all: 15.4, child: 11.5 },
  { year: 2024, all: 15.0, child: 11.0 }
];
const POVERTY_SURVEY_SOURCE = "MHLW, Comprehensive Survey of Living Conditions (income years; survey every 3 years)";
const POVERTY_SURVEY_NOTE = "2018 uses the new income standard (old standard: 15.4% overall, 13.5% child). Survey years only — no annual data; points are not interpolated.";

// Sparkline wiring for the six headline cards, keyed by HEADLINE key.
// poverty is deliberately null: no annual series exists (see above).
const SPARK = {
  population: { values: POP_TREND.map(function (d) { return { year: d.year, value: d.pop }; }),
    fmt: function (v) { return (v / 1e6).toFixed(1) + "m"; },
    range: "127.1m → 124.0m", source: "World Bank WDI (SP.POP.TOTL)" },
  gdp: { values: GDP_NOMINAL,
    fmt: function (v) { return "$" + (v / 1000).toFixed(2) + "tn"; },
    range: "$4.53tn → $4.19tn", source: "World Bank WDI, current vintage" },
  gdppc: { values: GDP_PC,
    fmt: function (v) { return "$" + Math.round(v).toLocaleString("en-US"); },
    range: "$35,665 → $33,797", source: "World Bank WDI, current vintage" },
  unemployment: { values: UNEMPLOYMENT_LFS,
    fmt: function (v) { return v.toFixed(1) + "%"; },
    range: "3.4% → 2.5%", source: "Statistics Bureau, Labour Force Survey" },
  poverty: null,
  inflation: { values: CPI_YOY,
    fmt: function (v) { return (v > 0 ? "+" : "") + v.toFixed(1) + "%"; },
    range: "+0.8% → +2.7%", source: "World Bank WDI; Statistics Bureau CPI" }
};

// ---- Delta badges for cards (29 Nov 2026) ----
// Computed at runtime from the SAME series the sparkline draws, so a badge
// can never disagree with its chart. mode "pct" (default): percent change
// first → last value. mode "pp": percentage-point change (for rates).
// "x" mode: how many times wider the last value is than the first
// (for series that stay negative, e.g. the natural decrease / trade deficit).
function seriesDelta(values, mode) {
  var a = values[0].value, b = values[values.length - 1].value;
  if (mode === "pp") {
    var d = b - a;
    return (d >= 0 ? "+" : "−") + Math.abs(d).toFixed(1) + "pp";
  }
  if (mode === "x") {
    return (Math.abs(b) / Math.abs(a)).toFixed(1) + "× wider";
  }
  var pct = (b - a) / Math.abs(a) * 100;
  return (pct >= 0 ? "+" : "−") + Math.abs(pct).toFixed(1) + "%";
}
function seriesArrow(values) {
  return values[values.length - 1].value >= values[0].value ? "▲" : "▼";
}
// One badge string, e.g. "▼ 2.5%". Poverty is handled by callers: its
// series is POVERTY_SURVEY (survey years only, 2012 → 2024).
function deltaBadge(values, mode) {
  return seriesArrow(values) + " " + seriesDelta(values, mode);
}
