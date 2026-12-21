---
tags:
  - concepts
  - getting-started
---

# The stack

Vivarium is a set of packages in a strict dependency order. Each layer builds on the ones
below it and never the reverse — the lower layers by direct import, and the AI layer
(`viva-superpowers`) by calling the Workbench over HTTP rather than importing it. That
acyclicity *is* the separation of concerns — and it is why you can swap a front end without
touching the engine, run the engine with no dashboard at all, or reuse the science layer
from a different front end. `process-bigraph` is a *composition protocol*: rather than
unifying models into one representation the way standards like SBML or CellML do, it
standardizes how independently-built models connect, share state, and are orchestrated in
time.

The ecosystem began as four layers and has since factored into a few more — the same
architecture, just with the reusable middle pulled out so one core can serve many front
ends (see [Two extractions](#two-extractions-why-more-than-four-packages) below). Read it as
three bands:

<div class="viva-stack" markdown>

<div class="layer" markdown>
**Front ends** — `viva-superpowers` (the `/viva-*` Claude Code skills; **all AI in the
ecosystem lives here**) and `viva-mcp` (a thin, stateless MCP connector that runs composites on
compose-api from a Claude session; bundled in the plugin, with a hosted version to come). Swappable: neither is needed to run the
engine.
</div>

<div class="layer" markdown>
**The server** — `vivarium-workbench`: a FastAPI app that serves the HTTP API, renders the
study/investigation UI, runs composites, and commits every change to git. The core server is
**AI-free** (an optional `[chat]` extra adds an opt-in in-app assistant).
</div>

<div class="layer" markdown>
**The science layer** — `viva-core` (the domain core: reading and computing over a
workspace's composites, runs, studies and investigations), `viva-discovery-engine` (the
study/investigation framework + the discovery cycle — audit, evaluation, verdicts, rigor),
and `viva-workspace` (workspace layout + paths). Importable with no server.
</div>

<div class="layer" markdown>
**The framework** — `process-bigraph` (the engine: the `Composite` object, the tick
scheduler, per-process intervals, templates, and the emitters that record state) on top of
`bigraph-schema` (the type system: types, ports, schema resolution, and the store-write law
`apply`; the `Core` registry everything above consults).
</div>

</div>

One-line version:

!!! quote ""
    `bigraph-schema` (types) ⊂ `process-bigraph` (engine) ⊂ `viva-core` +
    `viva-discovery-engine` (the science layer) ⊂ `vivarium-workbench` (the server) ⊂
    `viva-superpowers` / `viva-mcp` (the front ends).

## Read it two ways

**Bottom-up, it's a simulation.** Types define what state can be; processes and steps act
on that state; composites assemble them; the engine runs them; emitters record them.

**Top-down, it's an argument.** A skill authors an investigation; the investigation groups
studies; each study wraps a question around a composite; the composite runs; the evidence
rolls back up into a verdict.

## What each layer gives you

| Package | You reach for it when… | Key objects |
|---|---|---|
| **bigraph-schema** | you need a new data type, units, or to understand how deltas merge | `Core`, types, `apply`, `resolve` |
| **process-bigraph** | you are writing or wiring a model | `Process`, `Step`, `Composite`, templates, emitters |
| **viva-core** | you are reading or computing over a workspace's composites / runs / studies from your own code | composite discovery, run/observable readers, study-spec + projection helpers |
| **viva-discovery-engine** | you are grading a run, scoring rigor, or walking the discovery cycle | study audit · evaluation · verdict/status · rigor · the report linter · the cycle |
| **vivarium-workbench** | you are running, browsing, or grading models in the UI/API | the server, `/api/*`, studies, report cards |
| **viva-superpowers** | you are driving the platform with an AI agent | the `/viva-*` skills |
| **viva-mcp** | you want runs on compose-api's cluster from a Claude session | the MCP connector over compose-api (bundled in the plugin; a hosted version is not live yet) |

## Two extractions (why more than four packages)

The architecture never changed; two reusable middles were pulled into their own packages so
they could be shared:

- **`viva-discovery-engine`** was extracted from `viva-superpowers`. The *engine* of science —
  study audit, run evaluation, verdicts and status, the rigor scorecard, the report linter,
  and the discovery cycle — is deterministic code, so it belongs below the AI layer where the
  Workbench (and anyone) can import it. `viva-superpowers` kept only the skills and the
  AI-facing helpers.
- **`viva-core`** was extracted from `vivarium-workbench`. The *domain* logic — how you read
  and compute over a workspace's composites, runs, studies and investigations — has no
  dependence on FastAPI or a running server, so it became a plain library. The Workbench now
  imports it; other front ends (eventually `viva-mcp`) can reuse the same core instead of
  re-implementing it. That is the point of the split: **one core, many front ends.**

## The unifying idea

Underneath, every Workbench object — a composite, a study, an investigation, a
template — is a **`bigraph-schema`-typed document**. Once its sites are filled, it is a
`process-bigraph` composite: Steps transform Stores, wiring expresses dependencies, and the
engine produces durable artifacts.

- A **process** is a ground document.
- A **composite** is a document whose sites were filled by other documents — so a composite
  *is* a process; composition is closed.
- A **template** is a not-yet-ground document.
- A **study** is a template with its model site filled.
- An **investigation** is a document with one site per study, filled by gate edges.

You do not write orchestration code that runs studies in the right order — you declare each
study's prerequisites, and *the wiring is the orchestration*: the engine schedules the
network. Templates, studies, and investigations differ in **structure, not in execution
machinery**.

??? info "Design vs shipped"
    The "everything is one typed document" unification is the framework's north star, and
    the load-bearing pieces have shipped (an investigation compiles to a composite;
    `bigraph-schema` has `fill`/`is_ground`). Some deeper unification is still in progress.
    This guide flags, per chapter, where a described capability is a current API versus a
    documented direction.

## A note on names

The ecosystem was renamed from **pbg** ("process-bigraph") to **viva**. The migration is
real but not complete, so you will see both:

- Skills are `/viva-*`; the older `/pbg-*` command names are retired.
- The plugin is distributed as `viva-superpowers` (with a `pbg_superpowers` import shim);
  the discovery engine's distribution is `viva-discovery-engine`, imported as
  `discovery_engine`.
- Python **import names are stable**: `import process_bigraph`, `import bigraph_schema`,
  `import viva_core`.
- Still carrying the old prefix: the runtime control directory `.pbg/`, and the
  `pbg_<pkg>` / `pbg_superpowers` import shims. (Catalog install ids and their source repos
  are now `viva-*`; older workspaces still use a `pbg_<pkg>/` package.)
- Newer workspaces use a `viva_<pkg>/` Python package; older ones use `pbg_<pkg>/`.

When in doubt, prefer the **viva** spelling; this guide notes the exceptions where they
matter.

---

**Next:** start building with [Schemas, types & state](../compute/schema-types-state.md),
or jump to [Processes & Steps](../compute/processes-and-steps.md) to write your first model.
