---
title: Run your first model
tags:
  - getting-started
  - tutorial
---

# Tutorial: run your first model in 10 minutes

No AI, no prior setup, no model-building — this is the shortest path from *nothing* to a
running Vivarium model you can see in your browser. You'll bootstrap a self-contained
workspace that ships with a working **Lotka–Volterra** predator–prey model, run it, and read
the result. Everything here is copy-paste.

!!! info "What you need"
    **Python ≥ 3.11** and **[uv](https://docs.astral.sh/uv/)** (`pip install uv` if you don't
    have it). That's it — `uv` fetches the rest.

## 1. Bootstrap a workspace

One command builds a self-contained directory with its own virtual environment,
`vivarium-workbench`, a starter workspace, and a smoke check:

```bash
uvx --from vivarium-workbench vivarium-workbench local init --dir ~/vivarium-demo
```

??? tip "On a restricted machine (e.g. Claude's 'Run code on this computer' sandbox)"
    That sandbox allows PyPI but not arbitrary git hosts. Add `--pypi` so everything installs
    from PyPI only:
    ```bash
    uvx --from vivarium-workbench vivarium-workbench local init --dir ~/vivarium-demo --pypi
    ```

When it finishes it prints the workspace path and the next command to run. You now have a real
workspace: a `workspace.yaml`, a Python package, and a `workspace/` subtree with the demo
composites already in it.

## 2. Start the Workbench

The **Workbench** is a local web UI + API over your workspace. Point it at the workspace the
previous step created (the path it printed — typically `~/vivarium-demo/...`):

```bash
cd ~/vivarium-demo/<printed-workspace-subdir>
# activate the venv local init made, then:
vivarium-workbench serve --workspace .
```

It picks a free port, renders once, and prints a URL like `http://127.0.0.1:8137`. Open that
in your browser.

!!! note "No internet view needed"
    This runs entirely on your machine. (If you'd rather use the polished hosted UI over your
    local server, see [the hub](../use-with-claude/the-hub.md) and the `?api=` trick — but the
    local URL alone is all you need.)

## 3. Run the Lotka–Volterra model

In the dashboard:

1. Open the **composites** view. You'll see **`lotka-volterra`** (a predator–prey model) and a
   tiny `increase-demo`.
2. Select `lotka-volterra`, set **steps = 20**, and click **Run**.
3. When it finishes, open the run's results — you'll see **prey and predator populations
   oscillating out of phase**: prey rise, predators follow, prey crash, predators crash,
   repeat. That phase-lagged cycle is the classic Lotka–Volterra signature.

Prefer the command line? The same run, headless:

```bash
# <spec_id> is the composite's id as shown in the dashboard's catalog
# (the fully-qualified form, e.g. pbg_smoke.composites.lotka-volterra):
vwb run composite <spec_id> --steps 20
vwb runs <spec_id>        # list what you just recorded
```

!!! tip "~20 steps is the sweet spot"
    A `steps` value is integrated *time*. Around 20 gives one clean bounded cycle; much longer
    and the simple forward-Euler demo drifts (it's a teaching model, not a stiff solver).

## 4. What just happened?

You ran a **composite** — a simulation assembled from typed parts:

- A **Process** (`LotkaVolterraProcess`) carries the dynamics — each step it reads the current
  populations and returns the deltas.
- A **Store** holds the state (the two populations), typed by **`bigraph-schema`** so the
  deltas merge correctly.
- An **Emitter** recorded every step into a run database, which is what the results view reads.
- The **engine** (`process-bigraph`) ticked it all forward.

That's the whole computational spine in miniature. The same machinery scales up to
FBA + ODE + spatial models composed together — the demo is just the smallest honest example.

## Where to next

<div class="viva-grid" markdown>

<div class="viva-card part-build" markdown>
### Build your own
Change the demo, then write a model from scratch:
[Processes & Steps](../compute/processes-and-steps.md) →
[Compose & wire](../compute/composites-and-wiring.md) →
[Get data out](../compute/emitters.md).
</div>

<div class="viva-card part-investigate" markdown>
### Turn runs into evidence
Wrap a question, a pass/fail bar, and a verdict around a run:
[Studies](../investigate/studies.md) and the
[worked example](../reference/worked-example.md).
</div>

<div class="viva-card part-reference" markdown>
### Understand the ideas
[What is Vivarium?](../foundations/what-is-viva-eco.md),
[Core concepts](../foundations/core-concepts.md), and
[The discovery cycle](../foundations/the-discovery-cycle.md).
</div>

<div class="viva-card part-reference" markdown>
### Drive it with an agent
Let an agent build and run investigations:
[Work with agents](../use-with-claude/index.md).
</div>

</div>
