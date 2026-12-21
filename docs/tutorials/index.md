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
| 9 | [Templates, sites & holes](code/notebooks/09-templates-and-holes.ipynb) | design a composite with a slot left open, inspect it, fill it, build and run |
| 10 | [Composite from the catalog](code/notebooks/10-composite-from-catalog.ipynb) | pull a ready-made composite, inspect, draw, run, visualize |
| 11 | [Recipe: estimate → ensemble → analyze → visualize](code/notebooks/11-recipe-parameter-estimation-ensemble.ipynb) | a four-step workflow as one Step DAG: fit, propagate uncertainty, summarize, plot |
| 12 | [Process contracts](code/notebooks/12-process-contracts.ipynb) | design-by-contract: requires/ensures/cost, wire discharge, runtime enforcement |
| 13 | [Studies & investigations](code/notebooks/13-studies-and-investigations.ipynb) | turn a model into auditable evidence; a study is a composite with a model site, an investigation one site per member |

## Run the notebooks locally

Nothing needs a hosted backend — the notebooks run on your own machine. You need
**Python ≥ 3.11**, and, for the bigraph-drawing cells in notebooks 5 and 10,
[graphviz](https://graphviz.org) (the `dot` binary): `brew install graphviz`,
`conda install -c conda-forge graphviz`, or `apt-get install graphviz`.

=== "uv (recommended)"

    [uv](https://docs.astral.sh/uv/) reads the repo's pinned lockfile, so you get the exact
    versions CI ran. The extras are additive — sync only the ones a notebook needs:

    ```bash
    git clone https://github.com/vivarium-collective/viva-tutorials
    cd viva-tutorials
    uv sync                                                   # core notebooks (0–6)
    # uv sync --extra recipes                                 # + simulator bridges (7–8)
    # uv sync --extra recipes --extra studies                 # + the study workflow (9)
    # uv sync --extra recipes --extra studies --extra catalog # + the ecosystem catalog (10)
    uv run jupyter lab
    ```

=== "conda / miniforge"

    Prefer conda? Install [miniforge](https://github.com/conda-forge/miniforge), then
    create an environment and `pip install` the tutorials repo with the extras you want:

    ```bash
    conda create -n viva python=3.11 -y
    conda activate viva
    conda install -c conda-forge graphviz -y        # for the drawing cells (5, 10)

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
