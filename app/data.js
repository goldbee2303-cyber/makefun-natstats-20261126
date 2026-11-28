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
  { key: "population", label: "Population", value: "123,802,000", sub: "123.802 million — down 550,000 (−0.44%) on 2023, 14th consecutive annual decrease", year: "1 Oct 2024", source: "Statistics Bureau of Japan, Current Population Estimates" },
  { key: "gdp", label: "GDP, nominal", value: "$4.02 trillion", sub: "¥609.29 trillion (Cabinet Office first release); IMF puts it at $4.19 trillion — see Economy page", year: "2024", source: "World Bank WDI; Cabinet Office" },
  { key: "gdppc", label: "GDP per capita", value: "$32,465", sub: "$52,364 at purchasing-power parity (PPP); IMF: ~$33,960", year: "2024", source: "World Bank WDI" },
  { key: "unemployment", label: "Unemployment rate", value: "2.5%", sub: "Annual average; 1.76 million unemployed; lowest since 2019", year: "2024", source: "Statistics Bureau of Japan, Labour Force Survey" },
  { key: "poverty", label: "Relative poverty rate", value: "15.4%", sub: "Income year 2021 (latest official); threshold ¥1.27m/yr — 50% of median; child poverty 11.5%", year: "2021", source: "MHLW, Comprehensive Survey of Living Conditions 2022" },
  { key: "inflation", label: "Inflation (CPI, all items)", value: "+2.7%", sub: "Annual average; index 108.5 (2020=100). Core +2.5%, core-core +2.4%", year: "2024", source: "Statistics Bureau of Japan, CPI Annual Report" }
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
  realGrowth: "+0.1%", realGrowthSource: "World Bank WDI; Cabinet Office first release",
  gdpYen: "¥609.29 trillion", gdpYenNote: "Cabinet Office first annual release (Feb 2025); later annual revisions are higher — the yen figure is vintage-sensitive, not final",
  gdpUsd: "$4.02 trillion", gdpUsdNote: "World Bank WDI; IMF WEO (Oct 2026) puts it at $4.19 trillion — the difference is the exchange-rate conversion, not different yen GDP",
  gdpPcPpp: "$52,364", year: "2024"
};

const TRADE = {
  headline: {
    exportsYen: "¥107.912 trillion", exportsYenChange: "+6.2% YoY — record high",
    importsYen: "¥112.424 trillion", importsYenChange: "+1.8% YoY",
    balanceYen: "−¥5.3325 trillion", balanceNote: "goods trade deficit, 4th straight year",
    exportsUsd: "$707.0 billion", importsUsd: "$743.5 billion", balanceUsd: "−$36.5 billion",
    exportsGands: "$921.0 billion", exportsGandsNote: "goods & services — 22.0% of GDP",
    importsGands: "$958.4 billion",
    fx: "¥150.97 per US$ (2024 average, MOF)"
  },
  mofYear: "2024 (calendar year)", mofSource: "Ministry of Finance, Trade Statistics of Japan 2024 (customs basis)",
  wbSource: "World Bank WDI, merchandise trade (TX.VAL.MRCH.CD.WT / TM.VAL.MRCH.CD.WT)",
  partners: [
    { rank: 1, market: "United States", value: "$144.2 billion", note: "¥21.30 trillion, +5.1% YoY", share: "19.0%" },
    { rank: 2, market: "China", value: "$137.6 billion", note: "", share: "18.1%" },
    { rank: 3, market: "South Korea", value: "about $44 billion", note: "", share: "6.2%" }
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
