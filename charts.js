// Hand-written inline SVG chart builders. No library, no external assets.
// All builders are generic: they take data arrays, so a new verified series
// only needs a data constant (data.js) and one call in the page — no new
// chart code. Palette: royal blue #3b5bdb / #4c6ef5 with light-blue tints;
// red #c0392b is reserved for values that are themselves negative.
// Lines carry a light-blue area fill; bars are gradient blue with
// rounded tops (negative bars hang below the zero line in red).
(function () {
  const NS = "http" + "://" + "www.w3.org/2000/svg"; // SVG namespace identifier (never fetched)
  const INK = "#1e2a4a";
  const BLUE = "#3b5bdb";
  const BLUE_LT = "#748ffc";
  const BLUE_PALE = "#a5b4fc";
  const SLATE = "#8a9bb0";
  const RED = "#c0392b";
  const GRID = "#e3e6ea";
  const MUTED = "#667085";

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
  let gradSeq = 0;
  // Vertical royal-blue gradient for bars (light top → deep bottom).
  function blueGradient(s) {
    const id = "bluegrad" + (++gradSeq);
    const defs = el("defs", {});
    const g = el("linearGradient", { id: id, x1: "0", y1: "0", x2: "0", y2: "1" });
    g.appendChild(el("stop", { offset: "0%", "stop-color": "#5b7ef5" }));
    g.appendChild(el("stop", { offset: "100%", "stop-color": "#3b5bdb" }));
    defs.appendChild(g);
    s.appendChild(defs);
    return "url(#" + id + ")";
  }
  // Path for a rect rounded only on the top corners (vertical bars).
  function topRound(x, y, w, h, r) {
    r = Math.min(r, w / 2, h);
    return "M" + x + "," + (y + h) + " L" + x + "," + (y + r) +
      " Q" + x + "," + y + " " + (x + r) + "," + y +
      " L" + (x + w - r) + "," + y +
      " Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) +
      " L" + (x + w) + "," + (y + h) + " Z";
  }
  // Path for a rect rounded only on the bottom corners (negative bars
  // hanging below the zero line).
  function botRound(x, y, w, h, r) {
    r = Math.min(r, w / 2, h);
    return "M" + x + "," + y + " L" + (x + w) + "," + y +
      " L" + (x + w) + "," + (y + h - r) +
      " Q" + (x + w) + "," + (y + h) + " " + (x + w - r) + "," + (y + h) +
      " L" + (x + r) + "," + (y + h) +
      " Q" + x + "," + (y + h) + " " + x + "," + (y + h - r) + " Z";
  }
  // Path for a rect rounded only on the right end (horizontal bars).
  function rightRound(x, y, w, h, r) {
    r = Math.min(r, h / 2, w);
    return "M" + x + "," + y + " L" + (x + w - r) + "," + y +
      " Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) +
      " L" + (x + w) + "," + (y + h - r) +
      " Q" + (x + w) + "," + (y + h) + " " + (x + w - r) + "," + (y + h) +
      " L" + x + "," + (y + h) + " Z";
  }
  function niceNum(v) { return (v / 1e6).toFixed(1) + "m"; }

  // "Nice" axis ticks: step is 1, 2 or 5 x 10^n, covering [lo, hi].
  function niceTicks(lo, hi, count) {
    if (hi <= lo) { hi = lo + 1; }
    const raw = (hi - lo) / Math.max(count - 1, 1);
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    const step = (norm <= 1.5 ? 1 : norm <= 3 ? 2 : norm <= 7 ? 5 : 10) * mag;
    const ticks = [];
    for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) {
      ticks.push(Math.round(v / step) * step);
    }
    return ticks;
  }
  function padRange(vals, frac) {
    const min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    const span = (max - min) || Math.abs(max) || 1;
    return [min - span * frac, max + span * frac];
  }

  // Line chart (single series). opts: height, yFmt, valueFmt, label.
  window.lineChart = function (containerId, data, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = opts.width || 640, H = opts.height || 300, padL = 52, padR = 16, padT = 18, padB = 34;
    const yFmt = opts.yFmt || niceNum, valueFmt = opts.valueFmt || niceNum;
    const vals = data.map(d => d.pop != null ? d.pop : d.value);
    const range = padRange(vals, 0.15);
    const lo = range[0], hi = range[1];
    const x = i => padL + (i * (W - padL - padR)) / (data.length - 1);
    const y = v => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Line chart");
    niceTicks(lo, hi, 5).forEach(v => {
      const yy = y(v);
      s.appendChild(el("line", { x1: padL, x2: W - padR, y1: yy, y2: yy, stroke: GRID, "stroke-width": 1 }));
      s.appendChild(el("text", { x: padL - 8, y: yy + 4, "text-anchor": "end", "font-size": 11, fill: MUTED }, yFmt(v)));
    });
    const pts = data.map((d, i) => x(i).toFixed(1) + "," + y(d.pop != null ? d.pop : d.value).toFixed(1)).join(" ");
    // Light-blue area fill under the line.
    s.appendChild(el("polygon", { points: padL + "," + y(lo) + " " + pts + " " + (W - padR) + "," + y(lo), fill: BLUE, opacity: 0.08 }));
    s.appendChild(el("polyline", { points: pts, fill: "none", stroke: BLUE, "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    data.forEach((d, i) => {
      const v = d.pop != null ? d.pop : d.value;
      s.appendChild(el("circle", { cx: x(i), cy: y(v), r: 3.5, fill: BLUE, stroke: "#fff", "stroke-width": 1.5 }));
      if (i % 2 === 0 || i === data.length - 1) {
        s.appendChild(el("text", { x: x(i), y: H - 12, "text-anchor": "middle", "font-size": 11, fill: MUTED }, String(d.year)));
      }
    });
    // first/last values
    const v0 = data[0].pop != null ? data[0].pop : data[0].value;
    const vN = data[data.length - 1].pop != null ? data[data.length - 1].pop : data[data.length - 1].value;
    s.appendChild(el("text", { x: x(0), y: y(v0) - 10, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: INK }, valueFmt(v0)));
    s.appendChild(el("text", { x: W - padR, y: y(vN) - 10, "text-anchor": "end", "font-size": 12, "font-weight": 700, fill: INK }, valueFmt(vN)));
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Multi-line chart (two or more series on shared axes).
  // series: [{ name, color, points: [{ x, y }] }]. opts: width, height,
  // yFmt, valueFmt, label. At each end, the higher series labels above its
  // point and the lower one below, so end labels never collide.
  window.multiLineChart = function (containerId, series, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = opts.width || 640, H = opts.height || 260, padL = 56, padR = 16, padT = 30, padB = 34;
    const yFmt = opts.yFmt || niceNum, valueFmt = opts.valueFmt || niceNum;
    const allY = [];
    series.forEach(sr => sr.points.forEach(p => allY.push(p.y)));
    const xs = series[0].points.map(p => p.x);
    const range = padRange(allY, 0.12);
    const lo = range[0], hi = range[1];
    const x = i => padL + (i * (W - padL - padR)) / (xs.length - 1);
    const y = v => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Multi-line chart");
    niceTicks(lo, hi, 5).forEach(v => {
      const yy = y(v);
      s.appendChild(el("line", { x1: padL, x2: W - padR, y1: yy, y2: yy, stroke: GRID, "stroke-width": 1 }));
      s.appendChild(el("text", { x: padL - 8, y: yy + 4, "text-anchor": "end", "font-size": 11, fill: MUTED }, yFmt(v)));
    });
    // legend, top right
    let lx = W - padR;
    series.slice().reverse().forEach(sr => {
      const tw = sr.name.length * 6.4 + 26;
      lx -= tw;
      s.appendChild(el("line", { x1: lx, x2: lx + 18, y1: 12, y2: 12, stroke: sr.color, "stroke-width": 2.5 }));
      s.appendChild(el("circle", { cx: lx + 9, cy: 12, r: 3, fill: sr.color }));
      s.appendChild(el("text", { x: lx + 22, y: 16, "font-size": 11, "font-weight": 700, fill: INK }, sr.name));
    });
    series.forEach((sr, si) => {
      const pts = sr.points.map((p, i) => x(i).toFixed(1) + "," + y(p.y).toFixed(1)).join(" ");
      // Light area fill under each line.
      s.appendChild(el("polygon", { points: padL + "," + y(lo) + " " + pts + " " + (W - padR) + "," + y(lo), fill: sr.color, opacity: 0.06 }));
      s.appendChild(el("polyline", { points: pts, fill: "none", stroke: sr.color, "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }));
      sr.points.forEach((p, i) => {
        s.appendChild(el("circle", { cx: x(i), cy: y(p.y), r: 3, fill: sr.color, stroke: "#fff", "stroke-width": 1.5 }));
      });
      // End labels: the higher series at each end labels above its point,
      // the lower one below — so the two end labels never collide. The first
      // labels are start-anchored at the first point so they never run left
      // over the y-axis labels.
      const firstMax = Math.max.apply(null, series.map(s2 => s2.points[0].y));
      const lastMax = Math.max.apply(null, series.map(s2 => s2.points[s2.points.length - 1].y));
      const aboveFirst = sr.points[0].y === firstMax;
      const aboveLast = sr.points[sr.points.length - 1].y === lastMax;
      const y0 = sr.points[0].y, yN = sr.points[sr.points.length - 1].y;
      s.appendChild(el("text", { x: x(0), y: aboveFirst ? y(y0) - 9 : y(y0) + 20, "text-anchor": "start", "font-size": 11, "font-weight": 700, fill: sr.color }, valueFmt(y0)));
      s.appendChild(el("text", { x: W - padR, y: aboveLast ? y(yN) - 9 : y(yN) + 20, "text-anchor": "end", "font-size": 11, "font-weight": 700, fill: sr.color }, valueFmt(yN)));
    });
    xs.forEach((xv, i) => {
      if (i % 2 === 0 || i === xs.length - 1) {
        s.appendChild(el("text", { x: x(i), y: H - 12, "text-anchor": "middle", "font-size": 11, fill: MUTED }, String(xv)));
      }
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Generic vertical bar chart. Handles negative values: the zero line is
  // drawn, positive bars rise from it (posColor) and negative bars hang
  // below it (negColor). items: [{ label, value, display, color? }].
  // opts: width, height, max (scale ceiling), yFmt, color, negColor, label.
  window.vbarChart = function (containerId, items, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = opts.width || 560, H = opts.height || 240, padL = 52, padR = 16, padT = 26, padB = 40;
    const yFmt = opts.yFmt || (v => (v > 0 ? "+" : "") + v);
    const vals = items.map(d => d.value);
    const lo = Math.min(0, Math.min.apply(null, vals));
    let hi = Math.max(0, Math.max.apply(null, vals));
    if (opts.max != null) hi = opts.max;
    hi = hi * 1.12;
    const y = v => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
    const y0 = y(0);
    const slot = (W - padL - padR) / items.length;
    const bw = Math.min(72, slot * 0.62);
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Vertical bar chart");
    niceTicks(lo, hi, 5).forEach(v => {
      const yy = y(v);
      s.appendChild(el("line", { x1: padL, x2: W - padR, y1: yy, y2: yy, stroke: v === 0 ? "#9aa9bb" : GRID, "stroke-width": v === 0 ? 1.5 : 1 }));
      s.appendChild(el("text", { x: padL - 8, y: yy + 4, "text-anchor": "end", "font-size": 11, fill: MUTED }, yFmt(v)));
    });
    const palette = [BLUE, BLUE_LT, BLUE_PALE];
    items.forEach((d, i) => {
      const cx = padL + slot * i + slot / 2;
      const barTop = y(Math.max(d.value, 0)), barBot = y(Math.min(d.value, 0));
      const color = d.color || (opts.colors ? opts.colors[i % opts.colors.length] : null) ||
        (d.value < 0 ? (opts.negColor || RED) : (opts.color || palette[i % palette.length]));
      // Positive bars: gradient blue, rounded top. Negative bars: solid
      // red (the value itself is negative), rounded bottom.
      const bh = Math.max(barBot - barTop, 1);
      const fill = d.value < 0 ? color : (d.color ? d.color : blueGradient(s));
      const dAttr = d.value < 0
        ? botRound(cx - bw / 2, barTop, bw, bh, 5)
        : topRound(cx - bw / 2, barTop, bw, bh, 5);
      s.appendChild(el("path", { d: dAttr, fill: fill }));
      // Value label: above the bar for positive values; for a tall negative
      // bar, white inside the bar near its foot (a label below it would hit
      // the x-axis labels); for a short negative bar, just below the bar.
      const negTall = d.value < 0 && (barBot - barTop) > 28;
      const ly = d.value < 0 ? (negTall ? barBot - 8 : barBot + 16) : barTop - 8;
      const lfill = negTall ? "#fff" : INK;
      s.appendChild(el("text", { x: cx, y: ly, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: lfill }, d.display != null ? d.display : String(d.value)));
      s.appendChild(el("text", { x: cx, y: H - 22, "text-anchor": "middle", "font-size": 12, fill: INK }, d.label));
      if (d.sub) {
        s.appendChild(el("text", { x: cx, y: H - 8, "text-anchor": "middle", "font-size": 10, fill: MUTED }, d.sub));
      }
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Generic grouped bar chart: groups of 2+ series side by side.
  // groups: [{ label, bars: [{ label, value, color, display? }] }].
  // opts: width, height, max, yFmt, label.
  window.groupedBarChart = function (containerId, groups, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = opts.width || 560, H = opts.height || 240, padL = 44, padR = 16, padT = 30, padB = 40;
    const yFmt = opts.yFmt || (v => v + "%");
    const allVals = [];
    groups.forEach(g => g.bars.forEach(b => allVals.push(b.value)));
    let hi = Math.max.apply(null, allVals) * 1.18;
    if (opts.max != null) hi = opts.max;
    const y = v => padT + (1 - v / hi) * (H - padT - padB);
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Grouped bar chart");
    niceTicks(0, hi, 5).forEach(v => {
      const yy = y(v);
      s.appendChild(el("line", { x1: padL, x2: W - padR, y1: yy, y2: yy, stroke: GRID, "stroke-width": 1 }));
      s.appendChild(el("text", { x: padL - 8, y: yy + 4, "text-anchor": "end", "font-size": 11, fill: MUTED }, yFmt(v)));
    });
    // legend from the first group's bar labels
    let lx = W - padR;
    groups[0].bars.slice().reverse().forEach(b => {
      const tw = b.label.length * 6.4 + 26;
      lx -= tw;
      s.appendChild(el("rect", { x: lx, y: 4, width: 12, height: 12, fill: b.color || INK }));
      s.appendChild(el("text", { x: lx + 16, y: 15, "font-size": 11, "font-weight": 700, fill: INK }, b.label));
    });
    const nSeries = groups[0].bars.length;
    const slot = (W - padL - padR) / groups.length;
    const bw = Math.min(64, (slot * 0.7) / nSeries);
    groups.forEach((g, gi) => {
      const gx = padL + slot * gi;
      const groupW = bw * nSeries + 6 * (nSeries - 1);
      g.bars.forEach((b, bi) => {
        const bx = gx + (slot - groupW) / 2 + bi * (bw + 6);
        const bh = (b.value / hi) * (H - padT - padB);
        s.appendChild(el("path", { d: topRound(bx, H - padB - bh, bw, bh, 4), fill: b.color || INK }));
        s.appendChild(el("text", { x: bx + bw / 2, y: H - padB - bh - 7, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: INK }, b.display != null ? b.display : b.value + "%"));
      });
      s.appendChild(el("text", { x: gx + slot / 2, y: H - 12, "text-anchor": "middle", "font-size": 12, fill: INK }, g.label));
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Donut chart of GDP by sector. opts: height, label.
  window.donutChart = function (containerId, data, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = opts.width || 460, H = opts.height || 300;
    const cx = 150, cy = H / 2, R = Math.min(105, H / 2 - 12), r = R * 0.59;
    const total = data.reduce((a, d) => a + d.share, 0);
    const colors = ["#3b5bdb", "#748ffc", "#a5b4fc", "#dbe4ff"];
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

  // Generic horizontal bar chart. items: [{ label, value, display, color? }].
  // opts: width, padL, padR, rowH, barH, max, color, colors, fontSize, label.
  window.hbarChart = function (containerId, items, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c) return;
    const rowH = opts.rowH || 30, barH = opts.barH || 16;
    const padL = opts.padL != null ? opts.padL : 92;
    const padR = opts.padR != null ? opts.padR : 64, padT = 8;
    const W = opts.width || 640, H = padT + items.length * rowH + 8;
    const max = opts.max != null ? opts.max : Math.max.apply(null, items.map(d => d.value));
    const fs = opts.fontSize || 12;
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Horizontal bar chart");
    items.forEach((d, i) => {
      const y = padT + i * rowH;
      const bw = (d.value / max) * (W - padL - padR);
      s.appendChild(el("text", { x: padL - 8, y: y + 17, "text-anchor": "end", "font-size": fs, fill: INK }, d.label));
      // Gradient blue bar, rounded on the right end (per-item colour stays solid).
      const fill = d.color ? d.color : blueGradient(s);
      s.appendChild(el("path", { d: rightRound(padL, y + 5, Math.max(bw, 2), barH, 8), fill: fill }));
      s.appendChild(el("text", { x: padL + bw + 6, y: y + 17, "font-size": 11, fill: MUTED }, d.display));
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Age-structure bar chart (vertical bars with % labels). opts: height, width.
  window.ageBarChart = function (containerId, data, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c) return;
    const W = opts.width || 560, H = opts.height || 260, padL = 16, padR = 16, padT = 26, padB = 46;
    const max = Math.max.apply(null, data.map(d => d.pct));
    const bw = 110, gap = (W - padL - padR - bw * data.length) / (data.length + 1);
    const s = svg(W, H, "0 0 " + W + " " + H, opts.label || "Age structure bar chart");
    const colors = ["#a5b4fc", "#3b5bdb", "#748ffc"];
    data.forEach((d, i) => {
      const x = padL + gap + i * (bw + gap);
      const bh = (d.pct / max) * (H - padT - padB);
      const y = H - padB - bh;
      s.appendChild(el("path", { d: topRound(x, y, bw, bh, 6), fill: colors[i % colors.length] }));
      s.appendChild(el("text", { x: x + bw / 2, y: y - 8, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: INK }, d.pct.toFixed(1) + "%"));
      s.appendChild(el("text", { x: x + bw / 2, y: H - 28, "text-anchor": "middle", "font-size": 12, fill: INK }, d.group));
      s.appendChild(el("text", { x: x + bw / 2, y: H - 12, "text-anchor": "middle", "font-size": 11, fill: MUTED }, fmt(d.value)));
    });
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Mini trend sparkline for indicator cards. values: [{ year, value }].
  // opts: fmt (value formatter), color, height, label. The first/last
  // values are shown by the caller as a text range under the chart; the
  // SVG itself carries the line, end dots and (when the series crosses
  // zero) a dashed zero line. One accent colour everywhere (royal blue).
  window.sparkline = function (container, values, opts) {
    opts = opts || {};
    const c = typeof container === "string" ? document.getElementById(container) : container;
    if (!c || !values || values.length < 2) return;
    const W = 200, H = opts.height || 44, padX = 4, padT = 6, padB = 6;
    // Match the viewBox width to the container's rendered width, so the
    // sparkline's height on screen equals opts.height at any card width
    // (the SVG scales uniformly: width 100%, height auto). Without this,
    // a 200-wide viewBox stretched across a ~460px hero card would render
    // more than twice as tall as intended and push the map below the fold.
    const VW = Math.max(160, (c && c.clientWidth) || opts.width || W);
    const color = opts.color || BLUE;
    const fmt = opts.fmt || (v => String(v));
    const vals = values.map(d => d.value);
    let lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    const span = (hi - lo) || Math.abs(hi) || 1;
    lo -= span * 0.12; hi += span * 0.12;
    const x = i => padX + (i * (VW - 2 * padX)) / (values.length - 1);
    const y = v => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
    const s = svg(VW, H, "0 0 " + VW + " " + H, opts.label || "Trend 2015 to 2024");
    if (lo < 0 && hi > 0) {
      s.appendChild(el("line", { x1: padX, x2: VW - padX, y1: y(0), y2: y(0), stroke: "#9aa9bb", "stroke-width": 1, "stroke-dasharray": "3 3" }));
    }
    const pts = values.map((d, i) => x(i).toFixed(1) + "," + y(d.value).toFixed(1)).join(" ");
    s.appendChild(el("polygon", { points: padX + "," + y(lo) + " " + pts + " " + (VW - padX) + "," + y(lo), fill: color, opacity: 0.08 }));
    s.appendChild(el("polyline", { points: pts, fill: "none", stroke: color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    s.appendChild(el("circle", { cx: x(0), cy: y(vals[0]), r: 2.5, fill: color, stroke: "#fff", "stroke-width": 1 }));
    s.appendChild(el("circle", { cx: x(values.length - 1), cy: y(vals[vals.length - 1]), r: 2.5, fill: color, stroke: "#fff", "stroke-width": 1 }));
    c.innerHTML = "";
    c.appendChild(s);
  };

  // Japan choropleth map (47 prefectures, PREF_MAP in map.js + PREFECTURES
  // in data.js). opts: mode "density" | "population", labels (default true),
  // height. Colours are a sequential royal-blue scale; the legend is HTML below
  // the SVG. Clicking a prefecture shows its figures in the readout line.
  const MAP_COLORS = ["#e9edff", "#ccd6fb", "#a8b6f7", "#7d92f0", "#5a72e8", "#3b5bdb", "#2f4ac0"];
  const MAP_DENSITY_BINS = [
    { max: 100, label: "< 100" }, { max: 200, label: "100–200" }, { max: 400, label: "200–400" },
    { max: 800, label: "400–800" }, { max: 1500, label: "800–1,500" }, { max: 3000, label: "1,500–3,000" },
    { max: Infinity, label: "> 3,000" }
  ];
  const MAP_POP_BINS = [
    { max: 1e6, label: "< 1m" }, { max: 2e6, label: "1–2m" }, { max: 3e6, label: "2–3m" },
    { max: 5e6, label: "3–5m" }, { max: 7.5e6, label: "5–7.5m" }, { max: 1e7, label: "7.5–10m" },
    { max: Infinity, label: "> 10m" }
  ];
  // Label offsets (viewBox units) from each centroid, with leader lines.
  // Tokyo and Kanagawa sit almost on top of each other, so Tokyo labels
  // to the right and Kanagawa to the lower left.
  const MAP_LABELS = {
    Tokyo: { dx: 16, dy: -8, anchor: "start" },
    Osaka: { dx: -14, dy: -4, anchor: "end" },
    Kanagawa: { dx: 14, dy: 20, anchor: "start" }
  };
  window.renderJapanMap = function (containerId, opts) {
    opts = opts || {};
    const c = document.getElementById(containerId);
    if (!c || typeof PREF_MAP === "undefined") return;
    const mode = opts.mode || "density";
    const bins = mode === "population" ? MAP_POP_BINS : MAP_DENSITY_BINS;
    const byName = {};
    PREFECTURES.forEach(p => { byName[p.name] = p; });
    function bucket(v) {
      for (let i = 0; i < bins.length; i++) if (v <= bins[i].max) return i;
      return bins.length - 1;
    }
    const W = 440, H = 540;
    const s = svg(W, H, MAP_VIEWBOX, mode === "population"
      ? "Choropleth map of Japan: population by prefecture, 2024"
      : "Choropleth map of Japan: population density by prefecture, 2024");
    s.setAttribute("class", "japan-map");
    PREF_MAP.forEach(p => {
      const pref = byName[p.name];
      if (!pref) return;
      const v = mode === "population" ? pref.pop : density(pref);
      const path = el("path", {
        d: p.d, fill: MAP_COLORS[bucket(v)],
        stroke: "#ffffff", "stroke-width": 0.8, "data-name": p.name
      });
      const title = document.createElementNS(NS, "title");
      title.textContent = p.name + " — " + fmt(pref.pop) + " people, " +
        density(pref).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " per km²";
      path.appendChild(title);
      path.addEventListener("click", function () {
        s.querySelectorAll("path").forEach(pp => pp.classList.remove("selected"));
        path.classList.add("selected");
        const readout = document.getElementById(containerId + "-readout");
        if (readout) {
          readout.textContent = p.name + " — population " + fmt(pref.pop) +
            " · area " + fmt(pref.area) + " km² · density " +
            density(pref).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " per km² (2024).";
        }
      });
      s.appendChild(path);
    });
    if (opts.labels !== false) {
      Object.keys(MAP_LABELS).forEach(name => {
        const p = PREF_MAP.find(pp => pp.name === name);
        if (!p) return;
        const lab = MAP_LABELS[name];
        const tx = p.cx + lab.dx, ty = p.cy + lab.dy;
        s.appendChild(el("circle", { cx: p.cx, cy: p.cy, r: 2.2, fill: INK, stroke: "#fff", "stroke-width": 1 }));
        s.appendChild(el("line", { x1: p.cx, y1: p.cy, x2: tx + (lab.anchor === "start" ? -3 : 3), y2: ty - 3, stroke: INK, "stroke-width": 1 }));
        const t = el("text", {
          x: tx, y: ty, "text-anchor": lab.anchor, "font-size": 13, "font-weight": 700, fill: INK,
          style: "paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round"
        }, name);
        s.appendChild(t);
      });
    }
    c.innerHTML = "";
    c.appendChild(s);
    // Legend (HTML, below the SVG).
    const leg = document.createElement("div");
    leg.className = "map-legend";
    const unit = mode === "population" ? "Population" : "People per km²";
    leg.innerHTML = "<span class='map-legend-title'>" + unit + ", 2024</span>" +
      bins.map((b, i) => "<span class='map-legend-item'><i style='background:" + MAP_COLORS[i] + "'></i>" + b.label + "</span>").join("");
    c.appendChild(leg);
    if (!document.getElementById(containerId + "-readout")) {
      const r = document.createElement("p");
      r.className = "map-readout";
      r.id = containerId + "-readout";
      r.textContent = "Click a prefecture to see its figures.";
      c.appendChild(r);
    }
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
