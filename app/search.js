// Nihon Numbers — header search (one job: find things on the site).
// Local only: the index is built from data.js (47 prefectures, headline
// indicators, pages/sections) — no network. Live dropdown results;
// clicking a prefecture routes to #/prefectures and filters + highlights
// its table row; clicking an indicator/page routes to its view (and
// scrolls to the section when one is given). Esc closes the dropdown;
// clicking outside closes it; arrow keys + Enter work from the keyboard.
(function () {
  var input = document.getElementById("site-search");
  var box = document.getElementById("site-search-results");
  if (!input || !box) return;

  // ---- index ----------------------------------------------------------
  var INDEX = [];
  PREFECTURES.forEach(function (p) {
    INDEX.push({
      kind: "prefecture", group: "Prefectures",
      title: p.name,
      sub: "Pop. " + fmt(p.pop) + " · " + density(p).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " /km²",
      view: "prefectures", pref: p.name
    });
  });
  [
    ["Population", "123,802,000 · 1 Oct 2024", "population", null],
    ["GDP, nominal", "$4.19 trillion · 2024", "economy", null],
    ["GDP per capita", "$33,797 · 2024", "economy", null],
    ["Real GDP growth", "−0.2% · 2024", "economy", null],
    ["Unemployment rate", "2.5% · 2024", "economy", null],
    ["Relative poverty rate", "15.0% · income year 2024", "economy", null],
    ["Inflation (CPI, all items)", "+2.7% · 2024", "economy", null],
    ["Life expectancy", "87.13 years (women) · 2024", "", "more-h"],
    ["Tertiary education", "66% of ages 25–34 · 2024", "", "more-h"],
    ["Total area", "377,975 km² · 2024", "", "more-h"],
    ["Total fertility rate", "1.15 · 2024", "population", "vital-h"],
    ["Live births", "686,061 · 2024", "population", "vital-h"],
    ["Deaths", "1,605,298 · 2024", "population", "vital-h"],
    ["Natural decrease", "919,237 · 2024", "population", "vital-h"],
    ["Marriages", "485,063 · 2024", "population", "vital-h"],
    ["Exports of goods", "¥107.088 tn · 2024", "economy", "trade-h"],
    ["Imports of goods", "¥112.716 tn · 2024", "economy", "trade-h"],
    ["Goods trade balance", "−¥5.628 tn · 2024", "economy", "trade-h"]
  ].forEach(function (r) {
    INDEX.push({ kind: "indicator", group: "Indicators", title: r[0], sub: r[1], view: r[2], anchor: r[3] });
  });
  [
    ["Overview — Japan at a glance", "Headline indicators, map, age structure", "", null],
    ["Population — trend, births & deaths", "Shrinking and ageing", "population", null],
    ["Population trend, 2015–2024", "127.1m → 124.0m", "population", "pop-trend-h"],
    ["Age structure", "11.2% under 15 · 29.3% aged 65+", "population", "pop-age-h"],
    ["Economy — GDP, growth, sectors & trade", "World's 4th-largest economy", "economy", null],
    ["GDP by sector", "Services 71.4% · industry 26.8%", "economy", "sectors-h"],
    ["Relative poverty, survey years", "16.1% → 15.0% · 2012–2024", "economy", "poverty-h"],
    ["Trade, 2024", "Record exports, 4th straight deficit", "economy", "trade-h"],
    ["All 47 prefectures", "Sortable, searchable table", "prefectures", null],
    ["Map — density by prefecture", "Choropleth, 2024", "prefectures", "pref-map-h"],
    ["Japan is shrinking — and ageing fast", "Births below 700,000", "", "highlight-h"]
  ].forEach(function (r) {
    INDEX.push({ kind: "page", group: "Pages", title: r[0], sub: r[1], view: r[2], anchor: r[3] });
  });

  // ---- dropdown -------------------------------------------------------
  var items = []; // flat list of rendered result buttons
  var active = -1;

  function close() {
    box.hidden = true;
    input.setAttribute("aria-expanded", "false");
    items = [];
    active = -1;
  }
  function open() {
    box.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  function setActive(i) {
    items.forEach(function (b, j) { b.classList.toggle("active", j === i); });
    active = i;
    if (i >= 0) input.setAttribute("aria-activedescendant", items[i].id);
    else input.removeAttribute("aria-activedescendant");
  }
  function activate(item) {
    close();
    input.value = "";
    if (item.kind === "prefecture") {
      window.NihonRouter.show("prefectures", null, function () {
        window.NihonViews.highlightPrefecture(item.pref);
      });
    } else {
      window.NihonRouter.show(item.view, item.anchor || null);
    }
  }
  function render(q) {
    q = q.trim().toLowerCase();
    box.innerHTML = "";
    items = [];
    active = -1;
    if (!q) { close(); return; }
    var matches = INDEX.filter(function (it) {
      return it.title.toLowerCase().indexOf(q) !== -1 ||
        (it.sub && it.sub.toLowerCase().indexOf(q) !== -1);
    });
    // group order: Prefectures, Indicators, Pages; max 8 results
    var groups = ["Prefectures", "Indicators", "Pages"];
    var shown = 0, lastGroup = null;
    matches.forEach(function (it) {
      if (shown >= 8) return;
      if (it.group !== lastGroup) {
        var h = document.createElement("div");
        h.className = "search-group";
        h.textContent = it.group;
        box.appendChild(h);
        lastGroup = it.group;
      }
      var b = document.createElement("button");
      b.type = "button";
      b.className = "search-result";
      b.id = "site-search-result-" + shown;
      b.setAttribute("role", "option");
      b.innerHTML = "<span class='search-result-title'></span>" +
        "<span class='search-result-sub'></span>";
      b.querySelector(".search-result-title").textContent = it.title;
      b.querySelector(".search-result-sub").textContent = it.sub || "";
      b.addEventListener("click", function () { activate(it); });
      b.addEventListener("mousemove", function () { setActive(items.indexOf(b)); });
      box.appendChild(b);
      items.push(b);
      shown++;
    });
    if (!shown) {
      var empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "No results for “" + q + "”. Try a prefecture, an indicator, or a page.";
      box.appendChild(empty);
    }
    open();
  }

  input.addEventListener("input", function () { render(input.value); });
  input.addEventListener("focus", function () { if (input.value.trim()) render(input.value); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { close(); input.blur(); return; }
    if (box.hidden) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(items.length ? (active + 1) % items.length : -1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(items.length ? (active <= 0 ? items.length - 1 : active - 1) : -1);
    } else if (e.key === "Enter") {
      if (active >= 0 && items[active]) { e.preventDefault(); items[active].click(); }
    }
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".header-search")) close();
  });
})();
