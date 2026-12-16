---
title: Tutorials
tags:
  - getting-started
  - tutorial
---

# Tutorials

Hands-on, copy-paste walkthroughs. Unlike the concept chapters (which explain *why*), these
are *do-this-now* — and they assume **no AI agent**: a scientist with a terminal can follow
every step. Agents are a wonderful accelerator, but Vivarium works fine without one, and these
tutorials prove it.

<div class="viva-grid" markdown>

<div class="viva-card part-build" markdown>
### :material-rocket-launch: [Run your first model](first-run.md)
*10 minutes · no setup.* Bootstrap a workspace, run the predator–prey demo that ships with it,
and see the oscillation in your browser. The fastest way to know it works on your machine.
</div>

<div class="viva-card part-investigate" markdown>
### :material-flask-outline: [Turn a run into a verdict](first-study.md)
*10 minutes.* Wrap the demo run in a study with a pass/fail bar and read the graded,
computed-not-asserted verdict. The smallest honest piece of the science spine.
</div>

</div>

## Code tutorials

A code-first track for people who want to see the actual Python. Nine runnable
Jupyter notebooks go from a single typed update to a coupled, multi-simulator model
turned into a study. Every notebook is **executed end-to-end in CI**
([viva-tutorials](https://github.com/vivarium-collective/viva-tutorials)), so the
outputs you read are real — and you can open any one in Colab from the badge at its top.

| # | Notebook | What you learn |
|---|----------|----------------|
| 0 | [Hello, Vivarium](code/notebooks/00-hello-vivarium.ipynb) | run a composite, watch it tick and emit |
| 1 | [Schema & state](code/notebooks/01-schema-and-state.ipynb) | types, stores, and the `apply` law (why deltas merge) |
| 2 | [Your first process](code/notebooks/02-your-first-process.ipynb) | write a `Process`: ports, interval, update |
| 3 | [Steps vs processes](code/notebooks/03-steps-vs-processes.ipynb) | derived state, and delta vs overwrite semantics |
| 4 | [Composites & wiring](code/notebooks/04-composites-and-wiring.ipynb) | wire processes through a shared store; the scheduler |
| 5 | [Emitters & output](code/notebooks/05-emitters-and-output.ipynb) | record state, pull into a dataframe, plot |
| 6 | [Recipe: wrap a simulator](code/notebooks/06-recipe-wrap-a-simulator.ipynb) | bridge a real SBML/ODE engine as a Process |
| 7 | [Recipe: compose two](code/notebooks/07-recipe-compose-two-simulators.ipynb) | couple two simulators (dynamic FBA) |
| 8 | [Composite to study](code/notebooks/08-composite-to-study.ipynb) | turn a model into auditable evidence |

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
