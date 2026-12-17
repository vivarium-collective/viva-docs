---
title: Start here
---

# Start here

Pick the path that matches what you're trying to do — [Build models](compute/index.md),
[Run studies](investigate/index.md), or [Work with agents](use-with-claude/index.md). You
don't have to read them in order; each is a short, numbered route through the chapters that
matter for it.

!!! tip "Two things almost everything assumes"
    Most hands-on work needs **a workspace** (a directory with a `workspace.yaml` and a
    `viva_<pkg>/` package) and **a running Workbench** (the dashboard server). If either is
    missing, start at [Workspaces & the Workbench](investigate/workspaces-and-workbench.md).

!!! abstract "Just want it running?"
    The [**Quick start**](quickstart.md) is a copy-pasteable, top-to-bottom path from nothing
    to a running Workbench — and it's written so you can point an **AI agent** straight at it.

## Everyone: the 20-minute mental model

Before any path, read these three — they're short and everything else builds on them.

1. [**What is Vivarium?**](foundations/what-is-viva-eco.md) — the Two Spines and the problem it solves.
2. [**Core concepts**](foundations/core-concepts.md) — stores, processes, steps, wiring, the `apply` law, and sites/fill/ground.
3. [**The stack**](foundations/the-stack.md) — how the packages layer.

---

## :material-hammer-wrench: Path A — Build a model

*You want to wrap simulators as processes and run a composite.*

1. [**Types & state**](compute/schema-types-state.md) — how state is typed and how deltas merge.
2. [**Processes & Steps**](compute/processes-and-steps.md) — write the two kinds of edge.
3. [**Compose & run**](compute/composites-and-wiring.md) — assemble, wire, and run a composite.
4. [**Get data out**](compute/emitters.md) — record the run into a durable store.
5. [**Design interface-first**](compute/templates-and-draft-processes.md) — sketch an interface before the mechanism.

**Then:** run it in the UI via [Workspaces & the Workbench](investigate/workspaces-and-workbench.md).

---

## :material-flask: Path B — Turn runs into evidence

*You want reproducible, inspectable, verdict-bearing science.*

1. [**Set up**](investigate/workspaces-and-workbench.md) — scaffold and start the server.
2. [**Ask a question**](investigate/studies.md) — wrap one question, one emit-contract, one pass/fail bar around a composite.
3. [**See the result**](investigate/analyses-visualizations-report-cards.md) — figures, tables, and graded scorecards.
4. [**Build the argument**](investigate/investigations.md) — group studies into a gated DAG.
5. [**Make it defensible**](investigate/rigor-and-evidence.md) — computed-not-asserted verdicts, gates, and provenance.

**Then:** follow it end to end in [A worked example](reference/worked-example.md).

---

## :material-robot: Path C — Drive it with agents

*You want AI agents to build and run investigations on your behalf.*

1. [**How agents fit**](investigate/working-with-agents.md) — the AI-free tool + swappable-plugin split and the access contract.
2. [**The skills**](reference/skills.md) — every `/viva-*` command and what it wraps.
3. [**The API**](reference/http-api.md) — the endpoints agents call.
4. [**The shapes**](reference/schemas.md) — the YAML shapes agents read and write.

---

Whichever path you take, the loop is the same: **Question → Composite → Run → Verdict →
Next.** When you're ready for the full detail, everything is in the
[Reference](reference/index.md).
