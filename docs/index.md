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
[Use in Claude](use-with-claude/index.md){ .md-button }
[Quick start](quickstart.md){ .md-button }
[What is Vivarium?](foundations/what-is-viva-eco.md){ .md-button }
<a class="md-button" href="viva-docs.pdf" download>&#8595; Download PDF</a>
</div>

Vivarium is a framework for building **multiscale biological models** by composing
independently-written simulators into one executable whole — and for turning the runs
into **auditable scientific evidence**. It is built as two spines wired into a single
discovery loop:

<div class="viva-grid" markdown>

<div class="viva-card part-build" markdown>
### :material-cog: The computational spine
*What runs.* Typed **Stores** hold state; **Processes** and **Steps** wired to them carry
the dynamics; whole simulations nest as **Composites**. Updates are deltas merged by the
type system.
</div>

<div class="viva-card part-investigate" markdown>
### :material-brain: The agentic spine
*What reasons.* Each run is a **Study** inside an **Investigation**. Studies form a gated
DAG; a code-computed evaluator rolls runs up into a **verdict**, a readiness score, and
open epistemic debts.
</div>

</div>

## The stack

Each layer imports the ones below it and never the reverse. These four are the pedagogical
spine; between the engine and the server sits a reusable **science layer** — `viva-core` (the
domain core) and `viva-discovery-engine` (the study/investigation engine + the discovery
cycle) — and above the server sit swappable front ends (the `viva-superpowers` skills and the
`viva-mcp` connector). The full set is in [The stack](foundations/the-stack.md). Click through
to any layer.

<div class="stacknav">
<a class="stacknav-layer part-reference" href="investigate/working-with-agents/">
<span class="sn-name">viva-superpowers</span><span class="sn-pkg">the /viva-* skills</span>
<span class="sn-desc">The Claude Code skills that author and drive everything. All AI lives here, so the tool below stays auditable.</span>
</a>
<a class="stacknav-layer part-investigate" href="investigate/">
<span class="sn-name">vivarium-workbench</span><span class="sn-pkg">the dashboard server</span>
<span class="sn-desc">The AI-free server: investigations, studies, runs, analyses, report cards — every change committed to git. Embeds the loom explorer.</span>
</a>
<a class="stacknav-layer part-investigate" href="investigate/rigor-and-evidence/">
<span class="sn-name">discovery-engine</span><span class="sn-pkg">the study framework</span>
<span class="sn-desc">The AI-free science framework: the study/investigation model, the code-computed verdict + rigor scorecard, and the discovery cycle that says what to ask next.</span>
</a>
<a class="stacknav-layer part-build" href="compute/composites-and-wiring/">
<span class="sn-name">process-bigraph</span><span class="sn-pkg">the engine</span>
<span class="sn-desc">The composite / process / step / template primitives, the tick scheduler, and per-process intervals. Runs are recorded by <code>viva-emitters</code>.</span>
</a>
<a class="stacknav-layer part-build" href="compute/schema-types-state/">
<span class="sn-name">bigraph-schema</span><span class="sn-pkg">the type system</span>
<span class="sn-desc">The types beneath every store. <code>apply</code> is the one law that merges deltas, so independent processes compose.</span>
</a>
</div>

<p class="viva-pull">A Composite is the runnable object; a Study is the reason you run it;
an Investigation is the argument several studies build together.</p>

## How it all fits together

Read the map bottom-up and it's a simulation; read it top-down and it's an argument.
Every box links to the chapter that covers it.

<div class="concept-map">
<svg viewBox="0 0 900 560" role="img" aria-label="Concept map of the Vivarium object model" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="cmarrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker></defs>
<path class="cedge" d="M245,114 L245,170" marker-end="url(#cmarrow)"/>
<path class="cedge" d="M245,224 L245,280" marker-end="url(#cmarrow)"/>
<path class="cedge" d="M245,334 L245,390" marker-end="url(#cmarrow)"/>
<path class="cedge" d="M245,444 L245,480" marker-end="url(#cmarrow)"/>
<path class="cedge" d="M655,114 L655,190" marker-end="url(#cmarrow)"/>
<path class="cedge" d="M655,244 L655,320" marker-end="url(#cmarrow)"/>
<path class="cedge" d="M655,374 L655,450" marker-end="url(#cmarrow)"/>
<path class="cedge" d="M560,217 C 470,245 430,392 345,417" marker-end="url(#cmarrow)"/>
<text class="cedge-label" x="252" y="146">types</text>
<text class="cedge-label" x="252" y="256">read / write</text>
<text class="cedge-label" x="252" y="366">wired into</text>
<text class="cedge-label" x="252" y="466">emits</text>
<text class="cedge-label" x="662" y="156">groups</text>
<text class="cedge-label" x="662" y="286">grades</text>
<text class="cedge-label" x="662" y="416">computes</text>
<text class="cedge-label" x="425" y="300">runs</text>
<a href="compute/schema-types-state/"><g class="cnode part-build" transform="translate(150,60)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Schema</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">types every store</text></g></a>
<a href="foundations/core-concepts/"><g class="cnode part-build" transform="translate(150,170)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Store</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">typed state</text></g></a>
<a href="compute/processes-and-steps/"><g class="cnode part-build" transform="translate(150,280)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Process · Step</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">the dynamics</text></g></a>
<a href="compute/composites-and-wiring/"><g class="cnode part-build" transform="translate(150,390)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Composite</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">the runnable object</text></g></a>
<a href="compute/emitters/"><g class="cnode part-build" transform="translate(150,480)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Emitter</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">records the run</text></g></a>
<a href="investigate/investigations/"><g class="cnode part-investigate" transform="translate(560,60)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Investigation</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">the argument</text></g></a>
<a href="investigate/studies/"><g class="cnode part-investigate" transform="translate(560,190)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Study</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">the question</text></g></a>
<a href="investigate/analyses-visualizations-report-cards/"><g class="cnode part-investigate" transform="translate(560,320)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Report card</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">grades the tests</text></g></a>
<a href="investigate/rigor-and-evidence/"><g class="cnode part-investigate" transform="translate(560,450)"><rect width="190" height="54" rx="11"/><text class="clabel" x="95" y="25" text-anchor="middle" font-size="15">Verdict</text><text class="csub" x="95" y="42" text-anchor="middle" font-size="10.5">computed, not asserted</text></g></a>
</svg>
</div>

## Where to next

New here, building a model, doing science, or driving it with agents? **[Start here](start-here.md)**
lays out a short, numbered path for each — or jump straight to
[What is Vivarium?](foundations/what-is-viva-eco.md),
[Build a model](compute/processes-and-steps.md),
[Do science](investigate/studies.md), or the [Reference](reference/index.md).

## Build models with Claude

The **viva** plugin drives everything here with Claude — in **Claude Code**, **Cowork**,
and **Claude Science** (claude.ai chats). Install it, then describe the model you want:

- *"Scaffold a vivarium workspace, build a Lotka–Volterra predator–prey composite, run it for 100 steps, and show the trajectory."*
- *"Wrap this SBML model as a process-bigraph step and run a time course."*
- *"Compare two parameterizations of my model as a gated study and publish a report."*

In Claude Science the authoring and run skills work from the package-tool environment, so
the work stays in the chat's notebook and export trail. See **[What runs where](use-with-claude/across-surfaces.md)**
for the end-to-end workflow — or **[Run Vivarium locally](run-locally.md)** to run the whole stack
on your own machine, offline, with a local connector.

**Install** — in Claude Code: `/plugin install viva@viva-superpowers`; in the Claude app:
Customize → Plugins → Add → Add from a repository → `vivarium-collective/viva-superpowers`.

## What a composed model looks like

<figure class="viva-figure">
<img src="assets/figures/framework-overview.png" alt="Three-panel overview: each subsystem in its own best formalism; process bigraphs make coupling explicit as a nested composite; compositions become reusable, testable simulations.">
<figcaption><strong>Process Bigraph composes heterogeneous models into executable, reusable
multiscale simulations.</strong> (a) Each subsystem is modeled in the formalism best suited
to it — ODEs, flux-balance analysis, reaction–diffusion PDEs, agent-based models, learned
dynamics. (b) Typed <strong>process interfaces</strong> expose variables and make coupling
explicit, connecting models across formalisms and scales. (c) Process Bigraph encodes
components, interfaces, and couplings as declarative specifications that execute, analyze,
test, and share. <small>(Agmon &amp; Spangler, Fig 1.)</small></figcaption>
</figure>

---

<small>The Vivarium framework is described in Agmon &amp; Spangler, *Process bigraphs and
the architecture of compositional systems biology* (arXiv:2512.23754). Source packages
live at [github.com/vivarium-collective](https://github.com/vivarium-collective).</small>
