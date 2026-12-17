---
title: Turn a run into a verdict
tags:
  - getting-started
  - tutorial
  - investigate
---

# Tutorial: turn a run into a verdict

[Running a model](first-run.md) tells you *what happened*. A **study** turns that run into
*evidence*: a question, an emit-contract, and a pass/fail bar, graded into a **verdict that is
computed, not asserted**. This tutorial wraps the Lotka–Volterra demo you already ran in a tiny
study and reads its scorecard — still no AI required.

!!! info "Starting point"
    You've done [Run your first model](first-run.md): a workspace exists and the Workbench is
    serving it in your browser.

## 1. Create a study (Design)

A study is a small `study.yaml` under `studies/<slug>/`. The friendliest way to author it is
the dashboard (it canonicalizes the file and records provenance for you — don't hand-edit if
you can avoid it):

1. In the Workbench, go to **Studies → New study**.
2. **Question** — the thing you're actually testing, in a sentence:
   *"Do prey and predators settle into a bounded, out-of-phase oscillation?"*
3. **Baseline** — pick **`lotka-volterra`** as the composite the study runs.
4. **Readouts** — declare the quantities you'll judge (the emit contract). Pick the population
   stores the demo emits; the dashboard lists the available store paths.
5. **A behavior test** — the pass/fail bar. Choose a readout, a measure, and an acceptance band
   — e.g. *"the prey peak stays within a bounded range"* — so a wrong model would fail it.

Under the hood that writes a `study.yaml` whose shape is:

```yaml
# studies/predator-prey-cycle/study.yaml
# (illustrative shape — the dashboard / /viva:study writes it; see the Schema reference for the
#  exact measure.kind and pass_if.op vocabulary)
schema_version: 4
purpose:
  question: Do prey and predators settle into a bounded, out-of-phase oscillation?
  expected_outcome: both populations stay positive and cycle, predator peak lagging prey
conditions:
  baseline:
    composite: lotka-volterra          # the composite to run
readouts:
  - name: prey                         # the emit contract: a name tied to a store path
    store_path: <the demo's prey store path>
  - name: predator
    store_path: <the demo's predator store path>
behavior_tests:
  - name: bounded_prey_oscillation
    classification: primary
    measure: { kind: ..., path: prey } # how to reduce the run to a number
    pass_if: { low: ..., high: ... }   # the acceptance band
```

See [Studies](../investigate/studies.md) for every field and
[Rigor & evidence](../investigate/rigor-and-evidence.md) for what makes a behavior test
*honest* (a band cited to the literature, a control a wrong model would fail).

## 2. Run it (Simulate)

From the study (or the command line), run the baseline for ~20 steps:

```bash
vwb run study predator-prey-cycle --steps 20
```

The run advances the composite, the emitter records your declared readouts, and the flush
network fires — analyses, figures, and the report card all write their artifacts.

## 3. Read the verdict (Evaluate)

Open the study's **Results** / **Tests** view:

- **Figures** — the prey/predator trajectories, attached to the run.
- **The report card** — each behavior test is graded with a **signed margin**: how far inside
  (or outside) its band the measured value landed. A test resolves to `within_tol`, `drift`,
  or `mismatch`.
- **The verdict** — rolled up from the graded tests, with a readiness note and any open debts.

The key idea: **you never type the verdict.** It is derived on read from the run's outcomes
against the tests you declared. Change the model and re-run, and the verdict changes with it —
that's what makes a Vivarium study defensible to a skeptical reader. (The six-stage loop this
sits inside is [the discovery cycle](../foundations/the-discovery-cycle.md).)

## 4. What you just built

```
Question  →  Composite (lotka-volterra)  →  Run  →  Graded tests  →  Verdict  →  Next
```

That's one turn of the agentic spine. Group several such studies into a gated DAG and you have
an **investigation** — an argument several studies build together.

## Where to next

- **[Investigations](../investigate/investigations.md)** — wire studies into an argument.
- **[Rigor & evidence](../investigate/rigor-and-evidence.md)** — make the verdict honest
  (provenance, controls, held-out grading, the rigor scorecard).
- **[A worked example](../reference/worked-example.md)** — the same arc, end to end, on a
  cell-growth model.
- **[Work with agents](../use-with-claude/index.md)** — hand the whole loop to an agent.
