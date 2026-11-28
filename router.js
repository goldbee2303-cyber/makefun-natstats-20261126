// Nihon Numbers — hash router (one job: show the right view).
// Routes: #/ (Overview), #/population, #/economy, #/prefectures.
// Each view is a <section class="view"> in index.html; the router hides
// the others, updates document.title + aria-current on the nav, scrolls
// to the top on navigation, and lazily initialises a view the first time
// it is shown — so charts render while their container is visible
// (a sparkline rendered inside display:none would measure width 0).
// Back/forward work for free: hashchange is the only trigger.
(function () {
  var ROUTES = {
    "":            { view: "view-overview",    title: "Nihon Numbers — Japan in Numbers", nav: "#/" },
    "population":  { view: "view-population",  title: "Population — Nihon Numbers",       nav: "#/population" },
    "economy":     { view: "view-economy",     title: "Economy — Nihon Numbers",          nav: "#/economy" },
    "prefectures": { view: "view-prefectures", title: "Prefectures — Nihon Numbers",      nav: "#/prefectures" }
  };
  var inited = {};
  var pendingAnchor = null; // element id to scroll to after the view shows
  var pendingCallback = null; // run once, after the view is shown

  function route() {
    var hash = location.hash.replace(/^#\/?/, "").split("?")[0];
    var r = ROUTES[hash] || ROUTES[""];
    document.querySelectorAll(".view").forEach(function (v) { v.hidden = true; });
    var el = document.getElementById(r.view);
    el.hidden = false;
    document.title = r.title;
    document.querySelectorAll("nav.main-nav a").forEach(function (a) {
      if (a.getAttribute("href") === r.nav) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (!inited[r.view]) {
      inited[r.view] = true;
      if (window.NihonViews && window.NihonViews[r.view]) window.NihonViews[r.view]();
    }
    if (pendingAnchor) {
      var target = document.getElementById(pendingAnchor);
      pendingAnchor = null;
      if (target) target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    if (pendingCallback) {
      var cb = pendingCallback;
      pendingCallback = null;
      cb();
    }
  }

  // Programmatic navigation (used by search). If already on the route,
  // hashchange will not fire, so run the route + anchor scroll directly.
  // cb (optional) runs after the view is shown + initialised.
  function show(name, anchor, cb) {
    var target = name === "" ? "#/" : "#/" + name;
    if (location.hash === target || (name === "" && location.hash === "")) {
      pendingAnchor = anchor || null;
      pendingCallback = cb || null;
      route();
    } else {
      pendingAnchor = anchor || null;
      pendingCallback = cb || null;
      location.hash = target;
    }
  }

  window.addEventListener("hashchange", route);
  window.NihonRouter = { show: show, route: route };
  route();
})();
