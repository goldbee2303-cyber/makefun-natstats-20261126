// Nihon Numbers — per-view initialisation (one job: render a view once).
// Each function runs the first time its view is shown (the router calls
// it; it is never run while the view is hidden, so sparklines measure a
// real container width). All figures come from data.js — nothing here
// changes a number, a source or a year. Content is the four original
// pages' inline scripts, with container ids renamed to the SPA ids.
window.NihonViews = (function () {

  // ---- Overview -------------------------------------------------------
  function initOverview() {
    // Headline indicator cards, bento layout: Population + GDP are heroes
    // (span 2, large sparkline); the other four are standard. Each card:
    // label, big value + blue delta badge computed from the same series
    // the sparkline draws, large sparkline, one short context line,
    // source + year footer. Poverty has no annual series, so its card
    // draws the 5 survey-year points (2012–2024, evenly spaced 3 years
    // apart) instead.
    var wrap = document.getElementById("headline-cards");
    var HERO = { population: true, gdp: true };
    HEADLINE.forEach(function (h) {
      var card = document.createElement("div");
      card.className = "card" + (HERO[h.key] ? " hero" : "");
      var sp = SPARK[h.key];
      var delta = "";
      var sparkHtml = "";
      if (sp) {
        var mode = (h.key === "unemployment" || h.key === "inflation") ? "pp" : "pct";
        delta = "<span class='delta'>" + deltaBadge(sp.values, mode) + "</span>";
        sparkHtml = "<div class='spark' id='spark-" + h.key + "'></div>" +
          "<p class='spark-range'>" + sp.range + " · 2015–2024</p>";
      } else if (h.key === "poverty") {
        var pv = POVERTY_SURVEY.map(function (d) { return { year: d.year, value: d.all }; });
        delta = "<span class='delta'>" + deltaBadge(pv, "pp") + "</span>";
        sparkHtml = "<div class='spark' id='spark-poverty'></div>" +
          "<p class='spark-range'>16.1% → 15.0% · survey years</p>";
      }
      card.innerHTML =
        "<p class='label'>" + h.label + "</p>" +
        "<p class='value-row'><span class='value'>" + h.value + "</span>" + delta + "</p>" +
        sparkHtml +
        "<p class='sub'>" + h.short + "</p>" +
        "<p class='src'><b>" + h.year + "</b> · " + h.source + "</p>";
      wrap.appendChild(card);
      if (sp) {
        sparkline("spark-" + h.key, sp.values, { height: HERO[h.key] ? 56 : 40, fmt: sp.fmt,
          label: "Trend 2015 to 2024: " + h.label + ", " + sp.range });
      } else if (h.key === "poverty") {
        sparkline("spark-poverty", pv, { height: 40,
          fmt: function (v) { return v.toFixed(1) + "%"; },
          label: "Relative poverty by survey year: 16.1% in 2012 to 15.0% in 2024" });
      }
    });

    renderJapanMap("overview-map", { mode: "density" });

    lineChart("ov-pop-trend-chart", POP_TREND, { height: 130, label: "Line chart: Japan's population fell from 127.1 million in 2015 to 124.0 million in 2024" });
    donutChart("ov-gdp-donut", GDP_SECTORS, { height: 150, label: "Donut chart: services 71.4%, industry 26.8%, agriculture 1.0% of GDP in 2024" });
    ageBarChart("ov-age-chart", AGE_STRUCTURE, { height: 170, label: "Bar chart: ages 0 to 14, 11.2%; ages 15 to 64, 59.6%; ages 65 and over, 29.3%" });
  }

  // ---- Population -----------------------------------------------------
  function initPopulation() {
    // Card sparklines, 2015–2024 (one consistent source each; see data.js).
    // Hero cards get a 56px sparkline, standard cards 40px. Delta badges
    // are computed from the same series the sparkline draws.
    sparkline("spark-pop", SPARK.population.values, { height: 56, fmt: SPARK.population.fmt, label: "Trend 2015 to 2024: population, 127.1m to 124.0m" });
    sparkline("spark-tfr", TFR_SERIES.map(function (d) { return { year: d.year, value: d.tfr }; }),
      { height: 56, fmt: function (v) { return v.toFixed(2); }, label: "Trend 2015 to 2024: total fertility rate, 1.45 to 1.15" });
    sparkline("spark-births", BIRTHS_DEATHS.map(function (d) { return { year: d.year, value: d.births }; }),
      { height: 56, fmt: function (v) { return (v / 1e6).toFixed(2) + "m"; }, label: "Trend 2015 to 2024: live births, 1.01m to 0.69m" });
    sparkline("spark-deaths", BIRTHS_DEATHS.map(function (d) { return { year: d.year, value: d.deaths }; }),
      { height: 56, fmt: function (v) { return (v / 1e6).toFixed(2) + "m"; }, label: "Trend 2015 to 2024: deaths, 1.29m to 1.61m" });
    sparkline("spark-natural", BIRTHS_DEATHS.map(function (d) { return { year: d.year, value: d.natural }; }),
      { height: 40, fmt: function (v) { return Math.round(v / 1000) + "k"; }, label: "Trend 2015 to 2024: natural change, -285k to -919k" });

    document.getElementById("delta-pop").textContent = deltaBadge(SPARK.population.values, "pct");
    document.getElementById("delta-tfr").textContent = deltaBadge(TFR_SERIES.map(function (d) { return { year: d.year, value: d.tfr }; }), "pct");
    document.getElementById("delta-births").textContent = deltaBadge(BIRTHS_DEATHS.map(function (d) { return { year: d.year, value: d.births }; }), "pct");
    document.getElementById("delta-deaths").textContent = deltaBadge(BIRTHS_DEATHS.map(function (d) { return { year: d.year, value: d.deaths }; }), "pct");
    document.getElementById("delta-natural").textContent = deltaBadge(BIRTHS_DEATHS.map(function (d) { return { year: d.year, value: d.natural }; }), "x");

    lineChart("pop-pop-trend-chart", POP_TREND, { height: 220, label: "Line chart: Japan's population fell from 127.1 million in 2015 to 124.0 million in 2024" });
    ageBarChart("pop-age-chart", AGE_STRUCTURE, { height: 220, label: "Bar chart: ages 0 to 14, 11.2%; ages 15 to 64, 59.6%; ages 65 and over, 29.3%" });

    // Births vs deaths, 2015–2024 (deaths above, births below).
    multiLineChart("births-deaths-chart", [
      { name: "Deaths", color: "#8a9bb0", points: BIRTHS_DEATHS.map(function (d) { return { x: d.year, y: d.deaths }; }) },
      { name: "Births", color: "#3b5bdb", points: BIRTHS_DEATHS.map(function (d) { return { x: d.year, y: d.births }; }) }
    ], { width: 480, height: 200,
      yFmt: function (v) { return (v / 1e6).toFixed(1) + "m"; },
      valueFmt: function (v) { return (v / 1e6).toFixed(2) + "m"; },
      label: "Line chart: live births vs deaths 2015 to 2024 — births fell from 1.01m to 0.69m, deaths rose from 1.29m to 1.61m" });

    // Total fertility rate, 2015–2024.
    lineChart("tfr-chart", TFR_SERIES.map(function (d) { return { year: d.year, value: d.tfr }; }), {
      width: 480, height: 200,
      yFmt: function (v) { return v.toFixed(2); },
      valueFmt: function (v) { return v.toFixed(2); },
      label: "Line chart: total fertility rate fell from 1.45 in 2015 to 1.15 in 2024" });

    vbarChart("life-chart", LIFE_BARS, { width: 480, height: 200,
      yFmt: function (v) { return v + ""; },
      label: "Bar chart: life expectancy at birth 2024 — women 87.13, men 81.09, both sexes 84.04 years" });

    groupedBarChart("edu-chart", EDUCATION_GROUPS, { width: 480, height: 200,
      label: "Grouped bar chart: tertiary attainment 2024 — ages 25 to 34, Japan 66% vs OECD 48%; ages 25 to 64, Japan 57% vs OECD 42%" });

    var body = document.getElementById("top-pref-body");
    PREFECTURES.slice(0, 10).forEach(function (p) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + p.name + "</td>" +
        "<td class='num'>" + fmt(p.pop) + "</td>" +
        "<td class='num'>" + fmt(p.area) + "</td>" +
        "<td class='num'>" + density(p).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "</td>";
      body.appendChild(tr);
    });
  }

  // ---- Economy --------------------------------------------------------
  function initEconomy() {
    donutChart("eco-gdp-donut", GDP_SECTORS, { label: "Donut chart: services 71.4%, industry 26.8%, agriculture 1.0% of GDP in 2024" });

    // Card sparklines, 2015–2024 (one consistent source each; see data.js).
    // Hero cards get a 56px sparkline, standard cards 40px. Delta badges
    // are computed from the same series the sparkline draws. Poverty draws
    // the 5 survey-year points (2012–2024, evenly spaced 3 years apart).
    var povertyPts = POVERTY_SURVEY.map(function (d) { return { year: d.year, value: d.all }; });
    sparkline("eco-spark-gdp", SPARK.gdp.values, { height: 56, fmt: SPARK.gdp.fmt, label: "Trend 2015 to 2024: GDP nominal, $4.53tn to $4.19tn" });
    sparkline("eco-spark-growth", GDP_GROWTH.map(function (d) { return { year: d.year, value: d.growth }; }),
      { height: 56, fmt: function (v) { return (v > 0 ? "+" : "") + v.toFixed(1) + "%"; }, label: "Trend 2015 to 2024: real GDP growth, +1.8% to -0.2%" });
    sparkline("eco-spark-gdppc", SPARK.gdppc.values, { height: 40, fmt: SPARK.gdppc.fmt, label: "Trend 2015 to 2024: GDP per capita, $35,665 to $33,797" });
    sparkline("eco-spark-unemp", SPARK.unemployment.values, { height: 40, fmt: SPARK.unemployment.fmt, label: "Trend 2015 to 2024: unemployment, 3.4% to 2.5%" });
    sparkline("eco-spark-poverty", povertyPts, { height: 40,
      fmt: function (v) { return v.toFixed(1) + "%"; },
      label: "Relative poverty by survey year: 16.1% in 2012 to 15.0% in 2024" });
    sparkline("eco-spark-cpi", SPARK.inflation.values, { height: 40, fmt: SPARK.inflation.fmt, label: "Trend 2015 to 2024: CPI inflation, +0.8% to +2.7%" });

    document.getElementById("eco-delta-gdp").textContent = deltaBadge(SPARK.gdp.values, "pct");
    document.getElementById("eco-delta-growth").textContent = deltaBadge(GDP_GROWTH.map(function (d) { return { year: d.year, value: d.growth }; }), "pp");
    document.getElementById("eco-delta-gdppc").textContent = deltaBadge(SPARK.gdppc.values, "pct");
    document.getElementById("eco-delta-unemp").textContent = deltaBadge(SPARK.unemployment.values, "pp");
    document.getElementById("eco-delta-poverty").textContent = deltaBadge(povertyPts, "pp");
    document.getElementById("eco-delta-cpi").textContent = deltaBadge(SPARK.inflation.values, "pp");
    document.getElementById("eco-delta-exports").textContent = deltaBadge(TRADE_SERIES.map(function (d) { return { year: d.year, value: d.exports }; }), "pct");
    document.getElementById("eco-delta-imports").textContent = deltaBadge(TRADE_SERIES.map(function (d) { return { year: d.year, value: d.imports }; }), "pct");
    document.getElementById("eco-delta-balance").textContent = deltaBadge(TRADE_SERIES.map(function (d) { return { year: d.year, value: d.balance }; }), "x");

    // Relative poverty: survey years only (2012, 2015, 2018, 2021, 2024) —
    // grouped bars, no interpolation between points.
    groupedBarChart("poverty-chart", POVERTY_SURVEY.map(function (d) {
      return { label: String(d.year), bars: [
        { label: "All ages", value: d.all, color: "#3b5bdb" },
        { label: "Children (≤17)", value: d.child, color: "#a5b4fc" } ] };
    }), { width: 560, height: 220, max: 20,
      label: "Grouped bar chart: relative poverty by survey year — all ages 16.1% in 2012 to 15.0% in 2024; children 16.3% to 11.0%" });

    // Real GDP growth: diverging bars — positive navy, negative red.
    vbarChart("gdp-growth-chart", GDP_GROWTH.map(function (d) {
      return { label: String(d.year), value: d.growth,
        display: (d.growth > 0 ? "+" : "") + d.growth.toFixed(1) + "%" };
    }), { width: 480, height: 130, color: "#3b5bdb", negColor: "#c0392b",
      yFmt: function (v) { return (v > 0 ? "+" : "") + v + "%"; },
      label: "Bar chart: real GDP growth 2015 to 2024, from +1.8% in 2015 to -0.2% in 2024, with a -4.3% trough in 2020" });

    // Exports vs imports, ¥ trillion.
    multiLineChart("trade-series-chart", [
      { name: "Exports", color: "#3b5bdb", points: TRADE_SERIES.map(function (d) { return { x: d.year, y: d.exports / 1000 }; }) },
      { name: "Imports", color: "#8a9bb0", points: TRADE_SERIES.map(function (d) { return { x: d.year, y: d.imports / 1000 }; }) }
    ], { width: 480, height: 130,
      yFmt: function (v) { return "¥" + v + "tn"; },
      valueFmt: function (v) { return "¥" + v.toFixed(1) + "tn"; },
      label: "Line chart: exports vs imports of goods 2015 to 2024, in trillion yen" });

    hbarChart("exp-goods-chart", TRADE.goods.map(function (g) {
      return { label: g.group, value: g.share, display: g.share.toFixed(1) + "%" };
    }), { width: 480, rowH: 28, padL: 200, fontSize: 11, color: "#3b5bdb",
      label: "Horizontal bar chart: top export goods 2024 — vehicles 21.7%, machinery 19.1%, electronics 18.5%" });

    hbarChart("exp-markets-chart", TRADE.partners.map(function (p) {
      return { label: p.market, value: p.num,
        display: (p.num === 44 ? "about $44bn" : "$" + p.num.toFixed(1) + "bn") + " · " + p.share };
    }), { width: 480, rowH: 28, padL: 110, padR: 132, color: "#3b5bdb",
      label: "Horizontal bar chart: top export markets 2024 — United States $144.2bn, China $137.6bn, South Korea about $44bn" });

    vbarChart("cpi-chart", CPI_BARS.map(function (d) {
      return { label: d.label, value: d.value, display: d.display, sub: d.full };
    }), { height: 150, color: "#3b5bdb",
      yFmt: function (v) { return (v > 0 ? "+" : "") + v + "%"; },
      label: "Bar chart: CPI 2024 — headline +2.7%, core +2.5%, core-core +2.4%" });
  }

  // ---- Prefectures ----------------------------------------------------
  function initPrefectures() {
    renderJapanMap("pref-map", { mode: "density" });
    var btnDensity = document.getElementById("map-toggle-density");
    var btnPop = document.getElementById("map-toggle-population");
    function setMapMode(mode) {
      renderJapanMap("pref-map", { mode: mode });
      btnDensity.setAttribute("aria-pressed", mode === "density" ? "true" : "false");
      btnPop.setAttribute("aria-pressed", mode === "population" ? "true" : "false");
    }
    btnDensity.addEventListener("click", function () { setMapMode("density"); });
    btnPop.addEventListener("click", function () { setMapMode("population"); });
    var top10 = PREFECTURES.slice(0, 10).map(function (p) {
      return { label: p.name, value: p.pop, display: fmt(p.pop) };
    });
    hbarChart("top10-chart", top10, { width: 480, rowH: 28, label: "Horizontal bar chart: Tokyo 14,178,000 down to Shizuoka 3,527,000", color: "#3b5bdb" });

    // 10 densest prefectures, 2024 (density = population ÷ area).
    var densest = PREFECTURES.slice().sort(function (a, b) { return density(b) - density(a); }).slice(0, 10).map(function (p) {
      return { label: p.name, value: density(p),
        display: density(p).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) };
    });
    hbarChart("density-chart", densest, { width: 480, rowH: 28, color: "#3b5bdb",
      label: "Horizontal bar chart: densest prefectures 2024 — Tokyo 6,462.1 down to Kyoto 546.4 per square kilometre" });

    var rows = PREFECTURES.map(function (p, i) {
      return [i + 1, p.name, p.pop, p.area, density(p)];
    });
    makeTable("pref-table", "pref-search", rows, [
      { label: "#", numeric: true },
      { label: "Prefecture" },
      { label: "Population", numeric: true, fmt: function (v) { return fmt(v); } },
      { label: "Area (km²)", numeric: true, fmt: function (v) { return fmt(v); } },
      { label: "Density / km²", numeric: true, fmt: function (v) { return v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); } }
    ]);

    // live row count
    var search = document.getElementById("pref-search");
    var count = document.getElementById("pref-count");
    function updateCount() {
      var n = document.querySelectorAll("#pref-table tbody tr").length;
      var first = document.querySelector("#pref-table tbody tr td");
      var empty = first && first.textContent.indexOf("No prefectures") === 0;
      count.textContent = empty ? "0 of 47 prefectures" : n + " of 47 prefectures";
    }
    search.addEventListener("input", updateCount);
    document.querySelectorAll("#pref-table .sort-btn").forEach(function (b) {
      b.addEventListener("click", function () { setTimeout(updateCount, 0); });
    });
    updateCount();

    var notes = document.getElementById("pref-notes");
    PREF_NOTES.forEach(function (n) {
      var li = document.createElement("li");
      li.textContent = n;
      notes.appendChild(li);
    });
  }

  // Search landing: filter the prefectures table to one prefecture and
  // highlight its row. Called by search.js after routing to the view.
  function highlightPrefecture(name) {
    var search = document.getElementById("pref-search");
    if (!search) return;
    search.value = name;
    search.dispatchEvent(new Event("input", { bubbles: true }));
    var row = null;
    document.querySelectorAll("#pref-table tbody tr").forEach(function (tr) {
      var cell = tr.querySelector("td:nth-child(2)");
      if (cell && cell.textContent === name) row = tr;
    });
    if (row) {
      row.classList.add("row-highlight");
      row.scrollIntoView({ block: "center" });
    }
  }

  return {
    "view-overview": initOverview,
    "view-population": initPopulation,
    "view-economy": initEconomy,
    "view-prefectures": initPrefectures,
    highlightPrefecture: highlightPrefecture
  };
})();
