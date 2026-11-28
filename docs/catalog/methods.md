---
title: Simulation methods
hide:
  - toc
---

# Simulation methods

The [ecosystem map](map.md) shows *which* repos reuse and pin each other. This page
answers a different question: **what kinds of simulation can the ecosystem actually
do, and where are the holes?** Every wrapped **method engine** is tagged on five
axes — formalism, spatial representation, stochasticity, biological scale — so the
coverage matrix below exposes the empty cells, and the gap ledger judges what's
missing three ways: against the method landscape, against what the workspaces need,
and against what's being re-implemented inside composites.

Engine tags, the axis vocabularies and the gap ledger are curated in
[`viva-catalog`](https://github.com/vivarium-collective/viva-catalog)
(`method_tags.yaml`) and ride in the same live `ecosystem-index.json` the map uses,
so this page stays current as the ecosystem changes. Click any engine to open it on
the [map](map.md); a newly-added engine shows up here untagged until it's classified.

<div class="methods-cov" id="methods-cov"
     data-live="https://vivarium-collective.github.io/viva-catalog/ecosystem-index.json">

  <p class="mc-status" id="mc-status">Loading the coverage map…</p>

  <div class="mc-body" id="mc-body" hidden>

    <div class="mc-summary" id="mc-summary"></div>

    <div class="mc-sec-head">
      <h2>Coverage matrix</h2>
      <div class="mc-colaxis">
        <span class="mc-colaxis-lab">formalism ×</span>
        <button class="mc-colbtn on" data-colaxis="scale" type="button">biological scale</button>
        <button class="mc-colbtn" data-colaxis="space" type="button">spatial rep.</button>
        <button class="mc-colbtn" data-colaxis="stoch" type="button">stochasticity</button>
      </div>
    </div>
    <div class="mc-hm-scroll"><div id="mc-heatmap"></div></div>
    <div class="mc-legend">
      <span class="mc-ramp" id="mc-ramp"></span>
      <span>engines per cell — a dashed empty cell is a candidate hole; <span class="mc-gapmark">!</span> rows have no engine (see the gap ledger). Hover a cell to preview; click to drill in.</span>
    </div>
    <div class="mc-drill" id="mc-drill" hidden></div>

    <div class="mc-sec-head"><h2>Engines</h2></div>
    <div class="mc-toolbar">
      <div class="mc-facet"><span class="mc-facet-lab">Formalism</span><span id="mc-f-formalism"></span></div>
      <div class="mc-facet"><span class="mc-facet-lab">Scale</span><span id="mc-f-scale"></span></div>
      <div class="mc-facet"><span class="mc-facet-lab">Spatial</span><span id="mc-f-space"></span></div>
      <div class="mc-facet"><span class="mc-facet-lab">Stochastic</span><span id="mc-f-stoch"></span></div>
      <div class="mc-toolbar-foot">
        <span class="mc-count" id="mc-count"></span>
        <button class="mc-btn" id="mc-clear" type="button">clear filters</button>
      </div>
    </div>
    <div class="mc-grid" id="mc-grid"></div>

    <div class="mc-sec-head"><h2>Gap ledger</h2></div>
    <div class="mc-gaptabs" id="mc-gaptabs"></div>
    <div class="mc-gaplist" id="mc-gaplist"></div>

    <div class="mc-sec-head"><h2>Infrastructure &amp; composition</h2></div>
    <p class="mc-triage" id="mc-triage" hidden></p>
    <div class="mc-infra-grid" id="mc-infra"></div>

  </div>
</div>
