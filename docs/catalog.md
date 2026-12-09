---
title: Module catalog
hide:
  - toc
---

# Module catalog

Every module here is an installable unit — a simulator wrapped as process-bigraph Processes, a reusable composite, or a whole research workspace — from the [Vivarium Collective](https://github.com/vivarium-collective). Install one into a workspace with [`/viva-catalog`](reference/skills.md) (`install <name>`), or browse the source on GitHub.

This page is **live**: it reads the authoritative ecosystem ledger published by [`viva-catalog`](https://github.com/vivarium-collective/viva-catalog), so a repo appears here as soon as it carries the `viva-marketplace` topic and the nightly index rebuild runs. For each module it shows the actual processes, composites, studies, and investigations it contains — type to search across all of them, or filter by kind and capability tag.

??? note "A note on install names"
    Modules, their GitHub repos, and their install ids are all `viva-*`. Copy the
    `/viva-catalog install …` line from each card verbatim — it is the id that
    resolves. (A couple of modules still import under a `pbg_` package name via a
    back-compat shim; that is internal and does not affect installing them.)

??? info "How a module joins the catalog"
    Add the **`viva-marketplace` GitHub topic** to a public `vivarium-collective`
    repo (`gh repo edit vivarium-collective/<repo> --add-topic viva-marketplace`).
    The nightly builder in `viva-catalog` discovers it, shallow-clones it, scans
    its source for processes / steps / composites / studies / investigations, and
    republishes the ledger this page reads. No PR needed.

<div id="cat-root"
     class="cat-root"
     data-live="https://vivarium-collective.github.io/viva-catalog/ecosystem-index.json"
     data-fallback="../catalog-data.json"
     data-plugins-live="https://vivarium-collective.github.io/viva-catalog/plugins.json"
     data-home="https://github.com/vivarium-collective/viva-catalog">
  <p class="cat-loading">Loading the ecosystem ledger…</p>
</div>

<!-- BEGIN GENERATED PLUGINS -->

## Plugins

**Workbench plugins** extend the dashboard itself — a plugin adds API routes, a
rail panel, or chat tools via an entry-point, and is turned on **per workspace**.
They are curated separately from modules and, crucially, **enable differently**:
a module is added to a workspace with the `/viva-catalog` skill (`install <name>`),
but a plugin is installed with **`pip`** and then listed under **`plugins:` in
`workspace.yaml`** — there is no `/viva-catalog install` line for a plugin.

!!! info "Enabling a plugin"
    1. Install the package: `pip install <pip-spec>` (shown on each card).
    2. Add its slug to your workspace: `plugins: [<name>]` in `workspace.yaml`.
    3. Restart the workbench server — the plugin's panel / routes appear.

    A plugin with a **Requires** capability (e.g. `3d_pack`) only activates in a
    workspace that provides it.

This list is generated from the curated plugin catalog
([`viva_superpowers/catalog/plugins.json`](https://github.com/vivarium-collective/viva-superpowers/blob/main/viva_superpowers/catalog/plugins.json),
read by `viva_superpowers.catalog.load_plugins()`) — regenerate it with
`python scripts/gen_plugins.py`.

<div class="cat-grid plg-grid" markdown="0">
<div class="cat-card plg-card" data-tags="multicell studio">
  <div class="cat-card-head">
    <h3>Blueprint Studio</h3>
    <a class="cat-repo" href="https://github.com/vivarium-collective/viva-multicell-blueprint-sim" target="_blank" rel="noopener">viva-multicell-blueprint-sim ↗</a>
  </div>
  <p class="cat-desc">Interactive multicell Blueprint Studio panel for authoring and visualizing blueprint composites.</p>
  <div class="cat-tags"><span class="cat-tag">multicell</span><span class="cat-tag">studio</span></div>
  <div class="plg-adds"><span class="plg-lab">Adds</span><ul><li>Blueprint Studio authoring panel</li></ul></div>
  <div class="cat-card-foot plg-enable">
    <span class="plg-lab">Enable</span>
    <code class="plg-cmd">pip install viva-multicell-blueprint</code>
    <code class="plg-cmd">plugins: [blueprint-studio]  <span class="plg-cmd-note"># in workspace.yaml</span></code>
  </div>
</div>
<div class="cat-card plg-card" data-tags="knowledge">
  <div class="cat-card-head">
    <h3>Knowledge Layer</h3>
    <a class="cat-repo" href="https://github.com/vivarium-collective/viva-knowledge-layer" target="_blank" rel="noopener">viva-knowledge-layer ↗</a>
  </div>
  <p class="cat-desc">MIRA knowledge store plus Graph / Spec / Canvas / MIRA-store rail panels.</p>
  <div class="cat-tags"><span class="cat-tag">knowledge</span></div>
  <div class="plg-adds"><span class="plg-lab">Adds</span><ul><li>MIRA knowledge store</li><li>Graph / Spec / Canvas / MIRA-store panels</li></ul></div>
  <div class="cat-card-foot plg-enable">
    <span class="plg-lab">Enable</span>
    <code class="plg-cmd">pip install viva-knowledge-layer</code>
    <code class="plg-cmd">plugins: [knowledge-layer]  <span class="plg-cmd-note"># in workspace.yaml</span></code>
  </div>
</div>
<div class="cat-card plg-card" data-tags="3d structure parsimony">
  <div class="cat-card-head">
    <h3>Parsimony 3D Viewer</h3>
    <a class="cat-repo" href="https://github.com/vivarium-collective/viva-parsimony" target="_blank" rel="noopener">viva-parsimony ↗</a>
  </div>
  <p class="cat-desc">A workspace-wide gallery of every saved 3D packed-cell scene, each opened full-window in the parsimony three.js viewer.</p>
  <div class="cat-tags"><span class="cat-tag">3d</span><span class="cat-tag">structure</span><span class="cat-tag">parsimony</span></div>
  <div class="plg-adds"><span class="plg-lab">Adds</span><ul><li>Parsimony 3D gallery rail page (all workspace 3D packs)</li></ul></div>
  <div class="plg-requires"><span class="plg-lab">Requires</span><code class="plg-cap">3d_pack</code></div>
  <div class="cat-card-foot plg-enable">
    <span class="plg-lab">Enable</span>
    <code class="plg-cmd">pip install viva-parsimony[workbench]</code>
    <code class="plg-cmd">plugins: [parsimony-3d]  <span class="plg-cmd-note"># in workspace.yaml</span></code>
  </div>
</div>
<div class="cat-card plg-card" data-tags="ecoli explorer">
  <div class="cat-card-head">
    <h3>v2ecoli Explorer</h3>
    <a class="cat-repo" href="https://github.com/vivarium-collective/v2ecoli" target="_blank" rel="noopener">v2ecoli ↗</a>
  </div>
  <p class="cat-desc">Read-only v2ecoli Explorer API surfaced to the workbench chat (runs, focus, signals, compare, source, checks).</p>
  <div class="cat-tags"><span class="cat-tag">ecoli</span><span class="cat-tag">explorer</span></div>
  <div class="plg-adds"><span class="plg-lab">Adds</span><ul><li>v2ecoli Explorer API routes (chat tools)</li></ul></div>
  <div class="cat-card-foot plg-enable">
    <span class="plg-lab">Enable</span>
    <code class="plg-cmd">pip install v2ecoli</code>
    <code class="plg-cmd">plugins: [v2ecoli]  <span class="plg-cmd-note"># in workspace.yaml</span></code>
  </div>
</div>
</div>

<p class="cat-count">4 plugins in the catalog.</p>

<!-- END GENERATED PLUGINS -->

