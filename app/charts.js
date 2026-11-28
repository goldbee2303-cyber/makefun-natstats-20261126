// Hand-written inline SVG chart builders. No library, no external assets.
(function () {
  const NS = "http" + "://" + "www.w3.org/2000/svg"; // SVG namespace identifier (never fetched)
  const INK = "#1f3a5f";
  const GRID = "#dbe3ec";
  const MUTED = "#5b6b7d";

  function svg(w, h, viewBox, label) {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", viewBox);
    s.setAttribute("width", w);
    s.setAttribute("height", h);
    s.setAttribute("role", "img");
    if (label) s.setAttribute("aria-label", label);
    s.style.width = "100%";
    s.style.height = "auto";
    return s;
  }
  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  function niceNum(v) { return (v / 1e6).toFixed(1) + "m"; }

  // Line chart of population trend.
  window.lineChart = function (containerId, data, opts) {
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = 640, H = 300, padL = 52, padR = 16, padT = 18, padB = 34;
    const vals = data.map(d => d.pop);
    const min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    const lo = min - (max - min) * 0.15, hi = max + (max - min) * 0.15;
    const x = i => padL + (i * (W - padL - padR)) / (data.length - 1);
    const y = v => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Population trend line chart");
    // gridlines + y labels
    for (let t = 0; t <= 4; t++) {
      const v = lo + (hi - lo) * t / 4;
      const yy = y(v);
      s.appendChild(el("line", { x1: padL, x2: W - padR, y1: yy, y2: yy, stroke: GRID, "stroke-width": 1 }));
      s.appendChild(el("text", { x: padL - 8, y: yy + 4, "text-anchor": "end", "font-size": 11, fill: MUTED }, niceNum(v)));
    }
    const pts = data.map((d, i) => x(i).toFixed(1) + "," + y(d.pop).toFixed(1)).join(" ");
    s.appendChild(el("polyline", { points: pts, fill: "none", stroke: "#c0392b", "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    data.forEach((d, i) => {
      s.appendChild(el("circle", { cx: x(i), cy: y(d.pop), r: 3.5, fill: "#c0392b", stroke: "#fff", "stroke-width": 1.5 }));
      if (i % 2 === 0 || i === data.length - 1) {
        s.appendChild(el("text", { x: x(i), y: H - 12, "text-anchor": "middle", "font-size": 11, fill: MUTED }, String(d.year)));
      }
    });
    // first/last values
    s.appendChild(el("text", { x: x(0), y: y(data[0].pop) - 10, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: INK }, niceNum(data[0].pop)));
    s.appendChild(el("text", { x: W - padR, y: y(data[data.length - 1].pop) - 10, "text-anchor": "end", "font-size": 12, "font-weight": 700, fill: INK }, niceNum(data[data.length - 1].pop)));
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Donut chart of GDP by sector.
  window.donutChart = function (containerId, data, opts) {
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = 460, H = 300, cx = 150, cy = 150, R = 105, r = 62;
    const total = data.reduce((a, d) => a + d.share, 0);
    const colors = ["#1f3a5f", "#c0392b", "#d9a441", "#9aa9bb"];
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "GDP by sector donut chart");
    let a0 = -Math.PI / 2;
    data.forEach((d, i) => {
      const frac = d.share / total;
      const a1 = a0 + frac * Math.PI * 2;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
      const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1);
      const x3 = cx + r * Math.cos(a0), y3 = cy + r * Math.sin(a0);
      const path = ["M", x0.toFixed(2), y0.toFixed(2), "A", R, R, 0, large, 1, x1.toFixed(2), y1.toFixed(2),
        "L", x2.toFixed(2), y2.toFixed(2), "A", r, r, 0, large, 0, x3.toFixed(2), y3.toFixed(2), "Z"].join(" ");
      s.appendChild(el("path", { d: path, fill: colors[i % colors.length], stroke: "#fff", "stroke-width": 2 }));
      const mid = (a0 + a1) / 2;
      let lx = cx + (R + 26) * Math.cos(mid), ly = cy + (R + 26) * Math.sin(mid);
      let anchor = Math.cos(mid) > 0.25 ? "start" : (Math.cos(mid) < -0.25 ? "end" : "middle");
      // keep labels inside the viewBox
      const lxClamped = Math.max(42, Math.min(W - 42, lx));
      if (lxClamped !== lx) { lx = lxClamped; anchor = "middle"; }
      ly = Math.max(14, Math.min(H - 6, ly));
      if (!d.residual) {
        s.appendChild(el("text", { x: lx, y: ly, "text-anchor": anchor, "font-size": 12, "font-weight": 700, fill: INK }, d.share.toFixed(1) + "%"));
      }
      a0 = a1;
    });
    s.appendChild(el("text", { x: cx, y: cy - 6, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: INK }, "GDP"));
    s.appendChild(el("text", { x: cx, y: cy + 13, "text-anchor": "middle", "font-size": 11, fill: MUTED }, "by sector"));
    // legend (short names, two lines each)
    const shortNames = ["Services", "Industry", "Agriculture, forestry & fishing", "Taxes less subsidies"];
    data.forEach((d, i) => {
      const ly = 40 + i * 26;
      s.appendChild(el("rect", { x: 292, y: ly - 10, width: 12, height: 12, fill: colors[i % colors.length] }));
      s.appendChild(el("text", { x: 310, y: ly, "font-size": 11, fill: INK }, shortNames[i] || d.name));
      s.appendChild(el("text", { x: 310, y: ly + 12, "font-size": 10, fill: MUTED }, d.share.toFixed(1) + "%"));
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Horizontal bar chart (top N prefectures by population, or any items).
  window.hbarChart = function (containerId, items, opts) {
    const c = document.getElementById(containerId);
    if (!c) return;
    const rowH = 30, padL = 92, padR = 64, padT = 8;
    const W = 640, H = padT + items.length * rowH + 8;
    const max = Math.max.apply(null, items.map(d => d.value));
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Horizontal bar chart");
    items.forEach((d, i) => {
      const y = padT + i * rowH;
      const bw = (d.value / max) * (W - padL - padR);
      s.appendChild(el("text", { x: padL - 8, y: y + 17, "text-anchor": "end", "font-size": 12, fill: INK }, d.label));
      s.appendChild(el("rect", { x: padL, y: y + 5, width: Math.max(bw, 2), height: 16, fill: opts.color || "#1f3a5f", rx: 2 }));
      s.appendChild(el("text", { x: padL + bw + 6, y: y + 17, "font-size": 11, fill: MUTED }, d.display));
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Age-structure bar chart (vertical bars with % labels).
  window.ageBarChart = function (containerId, data, opts) {
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = 560, H = 260, padL = 16, padR = 16, padT = 26, padB = 46;
    const max = Math.max.apply(null, data.map(d => d.pct));
    const bw = 110, gap = (W - padL - padR - bw * data.length) / (data.length + 1);
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Age structure bar chart");
    const colors = ["#d9a441", "#1f3a5f", "#c0392b"];
    data.forEach((d, i) => {
      const x = padL + gap + i * (bw + gap);
      const bh = (d.pct / max) * (H - padT - padB);
      const y = H - padB - bh;
      s.appendChild(el("rect", { x: x, y: y, width: bw, height: bh, fill: colors[i % colors.length], rx: 3 }));
      s.appendChild(el("text", { x: x + bw / 2, y: y - 8, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: INK }, d.pct.toFixed(1) + "%"));
      s.appendChild(el("text", { x: x + bw / 2, y: H - 28, "text-anchor": "middle", "font-size": 12, fill: INK }, d.group));
      s.appendChild(el("text", { x: x + bw / 2, y: H - 12, "text-anchor": "middle", "font-size": 11, fill: MUTED }, fmt(d.value)));
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Generic sortable + searchable table helper.
  window.makeTable = function (tableId, searchId, rows, columns) {
    // rows: array of arrays (cell values); columns: [{label, numeric, fmt}]
    const table = document.getElementById(tableId);
    const search = searchId ? document.getElementById(searchId) : null;
    if (!table) return;
    const tbody = table.querySelector("tbody");
    const thead = table.querySelector("thead tr");
    let sortCol = -1, sortAsc = true, query = "";
    function render() {
      let list = rows.slice();
      if (query) {
        const q = query.toLowerCase();
        list = list.filter(r => r.some(cell => String(cell).toLowerCase().indexOf(q) !== -1));
      }
      if (sortCol >= 0) {
        list.sort((a, b) => {
          const av = a[sortCol], bv = b[sortCol];
          const cmp = (typeof av === "number" && typeof bv === "number") ? av - bv : String(av).localeCompare(String(bv));
          return sortAsc ? cmp : -cmp;
        });
      }
      tbody.innerHTML = "";
      if (!list.length) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = columns.length;
        td.textContent = "No prefectures match that search.";
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
      }
      list.forEach(r => {
        const tr = document.createElement("tr");
        r.forEach((cell, i) => {
          const td = document.createElement("td");
          td.textContent = columns[i].fmt ? columns[i].fmt(cell) : String(cell);
          if (columns[i].numeric) td.className = "num";
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
    }
    // build sortable headers
    thead.innerHTML = "";
    columns.forEach((col, i) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.innerHTML = "";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sort-btn";
      btn.textContent = col.label;
      btn.setAttribute("aria-label", "Sort by " + col.label);
      btn.addEventListener("click", () => {
        if (sortCol === i) { sortAsc = !sortAsc; } else { sortCol = i; sortAsc = true; }
        thead.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("asc", "desc"));
        btn.classList.add(sortAsc ? "asc" : "desc");
        render();
      });
      th.appendChild(btn);
      if (col.numeric) th.className = "num";
      thead.appendChild(th);
    });
    if (search) {
      search.addEventListener("input", () => { query = search.value.trim(); render(); });
    }
    render();
    return { render: render };
  };
})();
