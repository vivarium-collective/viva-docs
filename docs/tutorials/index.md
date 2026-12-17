---
title: Tutorials
tags:
  - getting-started
  - tutorial
---

# Tutorials

A code-first track for people who want to see the actual Python. Runnable Jupyter
notebooks go from a single typed update to a coupled, multi-simulator model turned
into a study — and on to an investigation. Every notebook is **executed end-to-end in
CI** ([viva-tutorials](https://github.com/vivarium-collective/viva-tutorials)), so the
outputs you read are real, and you can open any one in Colab from the badge at its top.

Prefer a terminal walkthrough with no code? See
[Run your first model](first-run.md) and [Turn a run into a verdict](first-study.md).

| # | Notebook | What you learn |
|---|----------|----------------|
| 0 | [Hello, Vivarium](code/notebooks/00-hello-vivarium.ipynb) | run a composite, watch it tick and emit |
| 1 | [Schema & state](code/notebooks/01-schema-and-state.ipynb) | types, stores, and the `apply` law (why deltas merge) |
| 2 | [Units & dimensions](code/notebooks/02-units-and-dimensions.ipynb) | units on port types; the engine converts across wires |
| 3 | [Your first process](code/notebooks/03-your-first-process.ipynb) | write a `Process`: ports, interval, update |
| 4 | [Steps vs processes](code/notebooks/04-steps-vs-processes.ipynb) | derived state, and delta vs overwrite semantics |
| 5 | [Composites & wiring](code/notebooks/05-composites-and-wiring.ipynb) | wire processes through a shared store; draw the bigraph |
| 6 | [Emitters & output](code/notebooks/06-emitters-and-output.ipynb) | record state, pull into a dataframe, plot |
| 7 | [Recipe: wrap a simulator](code/notebooks/07-recipe-wrap-a-simulator.ipynb) | bridge a real SBML/ODE engine as a Process |
| 8 | [Recipe: compose two](code/notebooks/08-recipe-compose-two-simulators.ipynb) | couple two simulators (dynamic FBA) |
| 9 | [Composite to study](code/notebooks/09-composite-to-study.ipynb) | turn a model into auditable evidence; viz + test as Steps |
| 10 | [Composite from the catalog](code/notebooks/10-composite-from-catalog.ipynb) | pull a ready-made composite, inspect, draw, run, visualize |

## The bigger picture

Want to see the range first? The [Examples & showcases](../reference/examples.md) gallery
collects real public workspaces — whole-cell, spatial, immune, metabolic — you can read and run.

A tutorial gets you moving; the chapters explain what you're moving through. After
[your first run](first-run.md), the natural next reads are:

- **Build** — [Processes & Steps](../compute/processes-and-steps.md),
  [Composites & wiring](../compute/composites-and-wiring.md),
  [Emitters](../compute/emitters.md).
- **Do science** — [Studies](../investigate/studies.md),
  [Analyses & report cards](../investigate/analyses-visualizations-report-cards.md),
  [Investigations](../investigate/investigations.md).
- **Understand** — [What is Vivarium?](../foundations/what-is-viva-eco.md) and
  [The discovery cycle](../foundations/the-discovery-cycle.md).

!!! tip "Just want the terse version?"
    The [Quick start](../quickstart.md) is the no-narration, top-to-bottom command list — the
    same ground as *Run your first model*, compressed, and written so you can also hand it to an
    AI agent.
