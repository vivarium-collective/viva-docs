---
hide:
  - navigation
  - toc
---

<div class="viva-hero" markdown>

# The Vivarium Users Guide

<p class="tagline">Compose living models.</p>

</div>

<div class="viva-cta" markdown>
[Start here](start-here.md){ .md-button .md-button--primary }
[Quick start](quickstart.md){ .md-button }
<a class="md-button" href="viva-docs.pdf" download>&#8595; Download PDF</a>
</div>

## What Vivarium is

Vivarium is a framework for **multiscale biological modeling**. It lets you **compose
independently-written simulators** — ODEs, flux-balance analysis, reaction–diffusion PDEs,
agent-based models, learned dynamics — into one executable model, and then turn the runs into
**auditable scientific evidence**.

Most tools make you *rebuild* a simulator to connect it to anything else. Vivarium removes that
rebuild tax: each mechanism keeps the formalism that fits it, a **typed interface** makes the
coupling explicit, and the whole composite runs on one engine. A second spine wraps each run in
a question with a pass/fail bar, so results come back **graded — computed, not asserted — and
reproducible**.

## What you can do with it

<div class="viva-grid" markdown>

<div class="viva-card part-build" markdown>
### :material-cube-outline: [Build models](compute/index.md)
Wrap any simulator as a typed **process**, wire processes into a **composite**, and run it.
Reuse community modules from the catalog, or compose across scales and formalisms.
</div>

<div class="viva-card part-investigate" markdown>
### :material-flask-outline: [Run studies](investigate/index.md)
Wrap a run in a **study** with a pre-registered pass/fail bar, grade it to a **verdict**, and
roll studies up into gated **investigations** — reproducible, inspectable science.
</div>

<div class="viva-card part-reference" markdown>
### :material-robot-outline: [Work with agents](use-with-claude/index.md)
Drive the whole loop from any agent or MCP client: describe a model in plain words and get a
real run, a graded study, or a published report back.
</div>

</div>

## The ecosystem

Four packages layer in strict dependency order — each imports the ones below it, never the
reverse. Click through to any layer.

<div class="stacknav">
<a class="stacknav-layer part-reference" href="use-with-claude/">
<span class="sn-name">viva-superpowers</span><span class="sn-pkg">the /viva-* skills</span>
<span class="sn-desc">The /viva-* skills that author and run everything. All AI lives here, so the tool below stays auditable.</span>
</a>
<a class="stacknav-layer part-investigate" href="investigate/">
<span class="sn-name">vivarium-workbench</span><span class="sn-pkg">the dashboard server</span>
<span class="sn-desc">The AI-free server: investigations, studies, runs, analyses, report cards — every change committed to git.</span>
</a>
<a class="stacknav-layer part-build" href="compute/composites-and-wiring/">
<span class="sn-name">process-bigraph</span><span class="sn-pkg">the engine</span>
<span class="sn-desc">The composite / process / step / template primitives, the tick scheduler, and the emitters that record state.</span>
</a>
<a class="stacknav-layer part-build" href="compute/schema-types-state/">
<span class="sn-name">bigraph-schema</span><span class="sn-pkg">the type system</span>
<span class="sn-desc">The types beneath every store. <code>apply</code> is the one law that merges deltas, so independent processes compose.</span>
</a>
</div>

Between the engine and the server sits a reusable **science layer** — `viva-core` and
`viva-discovery-engine` — and dozens of ready-to-use simulators (COPASI, COBRA, CompuCell3D,
Smoldyn, tellurium, and more) live in the **[module catalog](catalog.md)**.

## Build with an agent

The **viva** plugin drives everything here from an agent — in **Claude Code**, **Cowork**, and
**Claude Science** (claude.ai chats). Install it, then describe the model you want:

- *"Scaffold a vivarium workspace, build a Lotka–Volterra predator–prey composite, run it for 100 steps, and show the trajectory."*
- *"Wrap this SBML model as a process-bigraph step and run a time course."*
- *"Compare two parameterizations of my model as a gated study and publish a report."*

**Install** — in Claude Code: `/plugin install viva@viva-superpowers`; in the Claude app:
Customize → Plugins → Add → Add from a repository → `vivarium-collective/viva-superpowers`. See
**[Work with agents](use-with-claude/index.md)** for the full workflow, or **[Run Vivarium
locally](run-locally.md)** to run the whole stack offline.

## Where to start

New here, building a model, doing science, or driving it with agents?
**[Start here](start-here.md)** lays out a short, numbered path for each — or jump straight to
[What is Vivarium?](foundations/what-is-viva-eco.md), [the tutorials](tutorials/index.md), or
the [Reference](reference/index.md).

---

<small>The Vivarium framework is described in Agmon &amp; Spangler, *Process bigraphs and
the architecture of compositional systems biology* (arXiv:2512.23754). Source packages
live at [github.com/vivarium-collective](https://github.com/vivarium-collective).</small>
