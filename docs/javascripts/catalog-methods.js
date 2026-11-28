// Simulation-methods coverage — a live view over the catalog ledger.
//
// Reads the same ecosystem-index.json the ecosystem map uses. Engines are the
// repos carrying a `methods` block (merged from viva-catalog/method_tags.yaml);
// the axis vocabularies, the three-lens gap ledger and the non-engine list ride
// at the index top level. Renders a coverage matrix (formalism × a toggled axis),
// a faceted engine grid, and the gap ledger. Themed from the Material page, so it
// follows the docs light/dark scheme. Costs nothing on other pages (guarded on
// the #methods-cov container).

(function () {
  "use strict";
  var ROOT = document.getElementById("methods-cov");
  if (!ROOT) return;

  var LIVE = ROOT.getAttribute("data-live");
  var GH = "https://github.com/vivarium-collective/";

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var AXORDER = ["formalism", "scale", "space", "stoch"];
  var GAP_ORDER = { missing: 0, thin: 1, partial: 2, opportunity: 3 };
  var GAPLAB = { landscape: "Method landscape", science: "Science needs", reuse: "Reuse pressure" };

  var DATA = null;      // { axes, engines:[], infra:[], gaps }
  var colAxis = "scale";
  var gapTab = "landscape";
  var filters = { formalism: new Set(), scale: new Set(), space: new Set(), stoch: new Set() };

  function adapt(ledger) {
    var axes = ledger.method_axes || {};
    var nonEng = new Set(ledger.method_non_engines || []);
    var engines = [], infra = [];
    (ledger.repos || []).forEach(function (r) {
      if (r.methods) {
        var m = r.methods;
        engines.push({
          name: r.name, kind: r.kind, desc: (r.description || "").replace(/^Process-bigraph wrapper for\s*/i, ""),
          formalism: m.formalism || [], scale: m.scale || [], space: m.space || [], stoch: m.stoch || [],
          home: m.home || "engine",
        });
      } else if (nonEng.has(r.name)) {
        infra.push({ name: r.name, desc: r.description || "" });
      }
    });
    engines.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
    // triage: a kind=simulator repo that is neither tagged nor a known non-engine
    var tagged = new Set(engines.map(function (e) { return e.name; }));
    var triage = (ledger.repos || []).filter(function (r) {
      return r.kind === "simulator" && !tagged.has(r.name) && !nonEng.has(r.name);
    }).map(function (r) { return r.name; });
    return { axes: axes, engines: engines, infra: infra, gaps: ledger.method_gaps || {}, triage: triage };
  }

  function matches(e) {
    for (var i = 0; i < AXORDER.length; i++) {
      var ax = AXORDER[i];
      if (filters[ax].size && !e[ax].some(function (v) { return filters[ax].has(v); })) return false;
    }
    return true;
  }

  /* ---- summary ---- */
  function renderSummary() {
    var eng = DATA.engines;
    var nForm = new Set(eng.flatMap(function (e) { return e.formalism; })).size;
    var nWS = eng.filter(function (e) { return e.home === "workspace"; }).length;
    var nMiss = (DATA.gaps.landscape || []).filter(function (g) { return g.severity === "missing"; }).length;
    var rows = [["accent", eng.length, "method engines"], ["", nForm, "formalism classes"],
      ["warn", nWS, "primitives still in a workspace"], ["crit", nMiss, "missing method classes"]];
    $("mc-summary").innerHTML = rows.map(function (s) {
      return '<div class="mc-stat ' + s[0] + '"><div class="mc-n">' + s[1] + '</div><div class="mc-k">' + s[2] + "</div></div>";
    }).join("");
  }

  /* ---- heatmap ---- */
  function cellColor(n, max) {
    if (!n) return null;
    var t = 0.22 + 0.78 * (n / max);
    return "color-mix(in srgb, var(--mc-accent) " + Math.round(t * 100) + "%, transparent)";
  }
  function renderHeatmap() {
    var ax = DATA.axes;
    var rows = (ax.formalism || {}).order || [], cols = (ax[colAxis] || {}).order || [];
    var flab = (ax.formalism || {}).labels || {}, clab = (ax[colAxis] || {}).labels || {};
    var M = {}, max = 0;
    rows.forEach(function (r) { cols.forEach(function (c) { M[r + "|" + c] = 0; }); });
    DATA.engines.forEach(function (e) {
      e.formalism.forEach(function (r) { e[colAxis].forEach(function (c) {
        if (M[r + "|" + c] != null) { M[r + "|" + c]++; max = Math.max(max, M[r + "|" + c]); }
      }); });
    });
    var h = '<table class="mc-hm"><thead><tr><th></th>';
    cols.forEach(function (c) { h += '<th class="col">' + esc(clab[c] || c) + "</th>"; });
    h += "</tr></thead><tbody>";
    rows.forEach(function (r) {
      var rowTotal = DATA.engines.filter(function (e) { return e.formalism.includes(r); }).length;
      h += '<tr><td class="row" title="' + rowTotal + ' engine(s)">' + esc(flab[r] || r) + "</td>";
      cols.forEach(function (c) {
        var n = M[r + "|" + c], gap = rowTotal === 0;
        if (!n) {
          h += '<td><div class="mc-cell ' + (gap ? "gap" : "z") + '" data-r="' + r + '" data-c="' + c + '" title="' +
            (gap ? "no engine in this formalism — see gap ledger" : "empty") + '"></div></td>';
        } else {
          h += '<td><div class="mc-cell" data-r="' + r + '" data-c="' + c + '" style="background:' + cellColor(n, max) +
            ';color:' + (n / max > 0.55 ? "#fff" : "var(--mc-fg)") + '" title="' + n + " engine(s): " + esc(flab[r]) + " · " +
            esc(clab[c]) + '"><span>' + n + "</span></div></td>";
        }
      });
      h += "</tr>";
    });
    h += "</tbody></table>";
    $("mc-heatmap").innerHTML = h;
    $("mc-heatmap").querySelectorAll(".mc-cell[data-r]").forEach(function (cell) {
      cell.addEventListener("click", function () {
        filters.formalism = new Set([cell.dataset.r]);
        filters[colAxis] = new Set([cell.dataset.c]);
        syncChips(); renderGrid(); renderCount();
        $("mc-grid").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    var ramp = ""; [1, 2, 3, 4].forEach(function (n) { ramp += '<i style="background:' + cellColor(n, 4) + '"></i>'; });
    $("mc-ramp").innerHTML = ramp + ' <span style="margin-left:2px">more</span>';
  }

  /* ---- facets ---- */
  function renderChips() {
    AXORDER.forEach(function (ax) {
      var order = (DATA.axes[ax] || {}).order || [], lab = (DATA.axes[ax] || {}).labels || {};
      $("mc-f-" + ax).innerHTML = order.filter(function (v) {
        return DATA.engines.some(function (e) { return e[ax].includes(v); });
      }).map(function (v) {
        return '<button class="mc-chip" data-ax="' + ax + '" data-v="' + v + '" type="button">' + esc(lab[v] || v) + "</button>";
      }).join("");
    });
    ROOT.querySelectorAll(".mc-chip[data-ax]").forEach(function (ch) {
      ch.addEventListener("click", function () {
        var s = filters[ch.dataset.ax];
        s.has(ch.dataset.v) ? s.delete(ch.dataset.v) : s.add(ch.dataset.v);
        syncChips(); renderGrid(); renderCount();
      });
    });
  }
  function syncChips() {
    ROOT.querySelectorAll(".mc-chip[data-ax]").forEach(function (ch) {
      ch.classList.toggle("on", filters[ch.dataset.ax].has(ch.dataset.v));
    });
  }

  /* ---- grid ---- */
  function renderGrid() {
    var fl = (DATA.axes.formalism || {}).labels || {};
    var sl = (DATA.axes.scale || {}).labels || {}, spl = (DATA.axes.space || {}).labels || {}, stl = (DATA.axes.stoch || {}).labels || {};
    $("mc-grid").innerHTML = DATA.engines.map(function (e) {
      var show = matches(e);
      var tags = e.scale.map(function (v) { return sl[v] || v; })
        .concat(e.space.map(function (v) { return spl[v] || v; }))
        .concat(e.stoch.map(function (v) { return stl[v] || v; }));
      var form = e.formalism.map(function (f) { return (fl[f] || f).replace(/ .*/, ""); }).join(" / ");
      return '<div class="mc-card' + (e.home === "workspace" ? " inws" : "") + (show ? "" : " hidden") + '">' +
        '<div class="mc-card-top"><a class="mc-card-name" href="' + GH + esc(e.name) + '" target="_blank" rel="noopener">' + esc(e.name) + "</a>" +
        '<span class="mc-card-form">' + esc(form) + "</span></div>" +
        '<div class="mc-card-desc">' + esc((e.desc || "").slice(0, 120)) + "</div>" +
        '<div class="mc-tags">' + tags.map(function (t) { return '<span class="mc-tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
        (e.home === "workspace" ? '<div class="mc-flag">◹ primitive still inside a workspace</div>' : "") +
        '<a class="mc-maplink" href="../map/#' + encodeURIComponent(e.name) + '">on the ecosystem map →</a>' +
        "</div>";
    }).join("");
  }
  function renderCount() {
    var n = DATA.engines.filter(matches).length;
    var any = AXORDER.some(function (a) { return filters[a].size; });
    $("mc-count").textContent = n + " of " + DATA.engines.length + " engines" + (any ? " match the filters" : "");
  }

  /* ---- gaps ---- */
  function renderGapTabs() {
    $("mc-gaptabs").innerHTML = Object.keys(DATA.gaps).map(function (k) {
      return '<button class="mc-gaptab ' + (k === gapTab ? "on" : "") + '" data-g="' + k + '" type="button">' +
        esc(GAPLAB[k] || k) + ' <span style="opacity:.6">' + (DATA.gaps[k] || []).length + "</span></button>";
    }).join("");
    $("mc-gaptabs").querySelectorAll(".mc-gaptab").forEach(function (t) {
      t.addEventListener("click", function () { gapTab = t.dataset.g; renderGapTabs(); renderGaps(); });
    });
  }
  function renderGaps() {
    var items = (DATA.gaps[gapTab] || []).slice().sort(function (a, b) {
      return (GAP_ORDER[a.severity] || 9) - (GAP_ORDER[b.severity] || 9);
    });
    $("mc-gaplist").innerHTML = items.map(function (g) {
      var cand = (g.candidates || []);
      return '<div class="mc-gap ' + esc(g.severity) + '">' +
        '<div class="mc-gap-head"><span class="mc-gap-name">' + esc(g.name) + '</span><span class="mc-sev ' + esc(g.severity) + '">' + esc(g.severity) + "</span></div>" +
        '<div class="mc-gap-note">' + esc(g.note) + "</div>" +
        (cand.length ? '<div class="mc-gap-cand"><b>' + (gapTab === "reuse" ? "Consolidate →" : "Candidates to wrap") + ":</b> " +
          cand.map(function (c) { return "<code>" + esc(c) + "</code>"; }).join(" ") + "</div>" : "") +
        "</div>";
    }).join("");
  }

  /* ---- infra ---- */
  function renderInfra() {
    $("mc-infra").innerHTML = DATA.infra.map(function (i) {
      return '<div class="mc-infra"><a class="mc-infra-nm" href="' + GH + esc(i.name) + '" target="_blank" rel="noopener">' + esc(i.name) +
        '</a><div class="mc-infra-ds">' + esc((i.desc || "").slice(0, 90)) + "</div></div>";
    }).join("");
    var tri = $("mc-triage");
    if (DATA.triage.length) {
      tri.hidden = false;
      tri.innerHTML = "⚠ " + DATA.triage.length + " catalog engine(s) await a method tag: " +
        DATA.triage.map(function (n) { return "<code>" + esc(n) + "</code>"; }).join(" ") +
        ' — add them to <code>viva_catalog/method_tags.yaml</code>.';
    } else { tri.hidden = true; }
  }

  function applyHash() {
    var h = (location.hash || "").replace(/^#/, "");
    if (!h) return;
    var hit = DATA.engines.find(function (e) { return e.name === h; });
    if (hit) {
      for (var k in filters) filters[k].clear();
      hit.formalism.forEach(function (v) { filters.formalism.add(v); });
      syncChips(); renderGrid(); renderCount();
      var card = Array.prototype.find.call($("mc-grid").children, function (c) {
        return c.querySelector(".mc-card-name") && c.querySelector(".mc-card-name").textContent === h;
      });
      if (card) card.classList.add("focus");
    }
  }

  function wire() {
    ROOT.querySelectorAll(".mc-colbtn[data-colaxis]").forEach(function (b) {
      b.addEventListener("click", function () {
        ROOT.querySelectorAll(".mc-colbtn").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on"); colAxis = b.dataset.colaxis; renderHeatmap();
      });
    });
    $("mc-clear").addEventListener("click", function () {
      for (var k in filters) filters[k].clear();
      syncChips(); renderGrid(); renderCount();
      ROOT.querySelectorAll(".mc-card.focus").forEach(function (c) { c.classList.remove("focus"); });
    });
    window.addEventListener("hashchange", applyHash);
  }

  function render() {
    renderSummary(); renderHeatmap(); renderChips(); renderGrid(); renderCount();
    renderGapTabs(); renderGaps(); renderInfra(); wire(); applyHash();
  }

  fetch(LIVE, { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (ledger) {
      DATA = adapt(ledger);
      if (!DATA.engines.length) {
        $("mc-status").textContent = "The ledger hasn't been rebuilt with method tags yet — check back after the next catalog build.";
        return;
      }
      $("mc-status").hidden = true;
      $("mc-body").hidden = false;
      render();
    })
    .catch(function (e) {
      $("mc-status").textContent = "Couldn't load the catalog ledger (" + e.message + ").";
    });
})();
