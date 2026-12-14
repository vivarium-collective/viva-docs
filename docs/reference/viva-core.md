---
title: viva-core (the science layer in code)
tags:
  - reference
  - concepts
---

# viva-core — the science layer in code

`viva-core` is the **domain core** of the ecosystem: the Python that reads and computes over a
workspace's composites, runs, studies, and investigations, with no dependence on a running
server. It was extracted from `vivarium-workbench` so the same logic can back more than one
front end — the Workbench today, the `viva-mcp` connector tomorrow. The principle is **one
core, many front ends**.

If you only ever use the Workbench UI or the `/viva-*` skills, you never need to import
`viva-core` directly — it's underneath them. Reach for it when you want to **script against a
workspace from your own Python**: read a study spec, list composites, or compute over run
data without booting the dashboard.

```bash
pip install viva-core        # or: uv add viva-core
```

## What's in it

| Area | What it does |
|---|---|
| **Composite discovery** | find a workspace's composites (filesystem scan or the workspace's own env), resolve a spec id to a file |
| **Run & observable readers** | read emitted series and observables from a run's database |
| **Study-spec helpers** | resolve a study's directory and `study.yaml`/`spec.yaml`, cached-read a spec, project a v4 spec onto legacy fields |
| **Registry config** | parse a workspace's `dashboard.registry` allow-list and catalog override |
| **Discovery-dependent domain** | the modules that bridge to the discovery engine — rigor gating, readout validation, the discovery surface |
| **The executor seam** | one small protocol (`viva_core.executor`) for the operations that need a host runtime |

## Reading a workspace from Python

The spec- and filesystem-level helpers are pure — they need only a workspace path, no server:

```python
from pathlib import Path
from viva_core.study_spec_io import read_spec_yaml_cached, study_spec_path
from viva_core.composite_lookup import discover_workspace_composites

ws = Path("~/my-workspace").expanduser()

# Read a study's spec (study.yaml, or legacy spec.yaml) as a plain dict:
spec = read_spec_yaml_cached(study_spec_path(ws, "monod_kinetics"))
print(spec.get("purpose", {}).get("question"))

# List the workspace's own composites — a filesystem scan, no server required:
for cid, rec in discover_workspace_composites(ws, "viva_my_workspace").items():
    print(cid, rec.get("kind"))
```

## The executor seam — why some ops need a host

`viva-core` reads and computes, but it deliberately does **not** spawn processes, manage a
worker pool, or know about FastAPI. The operations that genuinely need a host runtime —
resolving a composite in the workspace's *own* Python environment, and running
studies/composites — go through one small protocol:

```python
import viva_core.executor as executor
executor.current()          # the host's bound Executor, or ExecutorUnavailable
```

The host binds a concrete executor once at startup:

- **`vivarium-workbench`** binds a `LocalExecutor` that forwards to its worker pool + run
  runner — so inside the Workbench, every `viva-core` domain module Just Works.
- **`viva-mcp`** will bind a `ComposeExecutor` over the hosted compose-api — the same domain
  code, a different backend. *(This is the convergence end-state; see
  [the stack](../foundations/the-stack.md).)*

So from a plain script the **read/compute** helpers above work directly; the **run** and
**live-introspection** operations expect a host (run them through the Workbench, which binds
the executor for you).

## When to use what

| You want to… | Reach for |
|---|---|
| read/compute over a workspace from a script or notebook | **viva-core** directly |
| run, browse, grade, and share models with a UI + API | **vivarium-workbench** |
| drive the whole thing with an AI agent | the **`/viva-*` skills** (`viva-superpowers`) |
| grade a run or score rigor in code | **viva-discovery-engine** (viva-core re-exports what it needs) |

---

**Next:** [The stack](../foundations/the-stack.md) for how viva-core sits between the engine
and the server, or [The discovery cycle](../foundations/the-discovery-cycle.md) for the
engine it fronts.
