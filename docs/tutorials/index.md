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

The series moves through five acts: the data model, authoring processes, composing
them, wrapping real tools, and the ecosystem that turns a composite into a study. Read
them in order — each ends with a link to the next.

**A · Foundations — the data model**

| # | Notebook | What you learn |
|---|----------|----------------|
| 0 | [Hello, Vivarium](code/notebooks/00-hello-vivarium.ipynb) | run a composite, watch it tick and emit |
| 1 | [Schema & state](code/notebooks/01-schema-and-state.ipynb) | types, stores, and the `apply` law (why deltas merge) |
| 2 | [The type system up close](code/notebooks/02-the-type-system-up-close.ipynb) | inspect types, generate defaults, `fill` partial state, register your own, draw a typed instance |
| 3 | [Units & dimensions](code/notebooks/03-units-and-dimensions.ipynb) | units on port types; the engine converts across wires |

**B · Processes — authoring behavior**

| # | Notebook | What you learn |
|---|----------|----------------|
| 4 | [Your first process](code/notebooks/04-your-first-process.ipynb) | write a `Process`: ports, interval, update |
| 5 | [Steps vs processes](code/notebooks/05-steps-vs-processes.ipynb) | derived state, and delta vs overwrite semantics |
| 6 | [Declarative math](code/notebooks/06-declarative-math.ipynb) | define a process from math expressions: auto-ordered pipelines, signals → events |

**C · Composites — compose, observe, restructure**

| # | Notebook | What you learn |
|---|----------|----------------|
| 7 | [Composites & wiring](code/notebooks/07-composites-and-wiring.ipynb) | wire processes through a shared store; draw the bigraph |
| 8 | [Emitters & output](code/notebooks/08-emitters-and-output.ipynb) | record state, pull into a dataframe, plot |
| 9 | [Graph-rewrite reactions](code/notebooks/09-graph-rewrite-reactions.ipynb) | rules that rewire the bigraph itself — run to quiescence, watch the topology change |

**D · Recipes — wrapping real tools (lightest first)**

| # | Notebook | What you learn |
|---|----------|----------------|
| 10 | [Recipe: wrap an ODE solver](code/notebooks/10-recipe-wrap-an-ode-solver.ipynb) | the wrapping pattern at its lightest — `scipy.integrate.odeint` as a Process |
| 11 | [Recipe: wrap a simulator](code/notebooks/11-recipe-wrap-a-simulator.ipynb) | the same pattern on a real SBML/ODE engine (COPASI) |
| 12 | [Recipe: compose two](code/notebooks/12-recipe-compose-two-simulators.ipynb) | couple two simulators (dynamic FBA) |
| 13 | [Recipe: estimate → ensemble → analyze](code/notebooks/13-recipe-parameter-estimation-ensemble.ipynb) | a multi-step workflow as one Step DAG: fit, propagate uncertainty, summarize, plot |

**E · Reuse, contracts, studies — the ecosystem**

| # | Notebook | What you learn |
|---|----------|----------------|
| 14 | [Composite from the catalog](code/notebooks/14-composite-from-catalog.ipynb) | pull a ready-made composite, inspect, draw, run, visualize |
| 15 | [Process contracts](code/notebooks/15-process-contracts.ipynb) | design-by-contract: requires/ensures/cost, wire discharge, runtime enforcement |
| 16 | [Templates, sites & holes](code/notebooks/16-templates-and-holes.ipynb) | design a composite with a slot left open, inspect it, fill it, build and run |
| 17 | [Studies & investigations](code/notebooks/17-studies-and-investigations.ipynb) | turn a model into auditable evidence; a study is a composite with a model site, an investigation one site per member |

## Run the notebooks locally

Nothing needs a hosted backend — the notebooks run on your own machine. You need
**Python ≥ 3.11**, and, for the bigraph-drawing cells (several notebooks call
`plot_bigraph`), [graphviz](https://graphviz.org) (the `dot` binary): `brew install graphviz`,
`conda install -c conda-forge graphviz`, or `apt-get install graphviz`.

=== "uv (recommended)"

    [uv](https://docs.astral.sh/uv/) reads the repo's pinned lockfile, so you get the exact
    versions CI ran. The extras are additive — sync only the ones a notebook needs:

    ```bash
    git clone https://github.com/vivarium-collective/viva-tutorials
    cd viva-tutorials
    uv sync                                                   # core notebooks (0–10, 15, 16)
    # uv sync --extra recipes                                 # + simulator bridges (11–13)
    # uv sync --extra recipes --extra studies                 # + the study workflow (17)
    # uv sync --extra recipes --extra studies --extra catalog # + the ecosystem catalog (14)
    uv run jupyter lab
    ```

=== "conda / miniforge"

    Prefer conda? Install [miniforge](https://github.com/conda-forge/miniforge), then
    create an environment and `pip install` the tutorials repo with the extras you want:

    ```bash
    conda create -n viva python=3.11 -y
    conda activate viva
    conda install -c conda-forge graphviz -y        # for the bigraph-drawing cells

    git clone https://github.com/vivarium-collective/viva-tutorials
    cd viva-tutorials
    pip install -e ".[recipes,studies,catalog]"     # drop any extras you don't need
    jupyter lab
    ```

## Use Vivarium in your own script

You don't need the tutorials repo to build models — the engine is on PyPI. Install it and
run a composite from a plain `.py` file or a REPL:

```bash
pip install process-bigraph bigraph-viz matplotlib
```

```python
from process_bigraph import allocate_core, Composite, process

@process(inputs={"S": "float"}, outputs={"S": "float"})
def decay(state, interval, *, rate: float = 0.1):
    return {"S": -rate * state["S"] * interval}      # additive delta on S

core = allocate_core()
core.register_link("decay", decay)

sim = Composite({"state": {
    "S": 10.0,
    "decay": {
        "_type": "process",
        "address": "local:decay",
        "config": {"rate": 0.3},
        "interval": 1.0,
        "inputs":  {"S": ["S"]},
        "outputs": {"S": ["S"]},
    },
}}, core=core)

sim.run(10.0)
print(sim.state["S"])     # S has decayed from 10.0 toward 0
```

That is [notebook 0](code/notebooks/00-hello-vivarium.ipynb) as a standalone script — every
tutorial's code runs the same way outside Jupyter. Working on the framework itself? Clone
[`process-bigraph`](https://github.com/vivarium-collective/process-bigraph) or
[`bigraph-schema`](https://github.com/vivarium-collective/bigraph-schema) and
`pip install -e .` for an editable checkout.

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
