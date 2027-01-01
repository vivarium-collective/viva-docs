---
title: Run Vivarium locally
tags:
  - getting-started
  - agents
  - workspace
---
# Run Vivarium locally

[What runs where](use-with-claude/across-surfaces.md) drives the stack from a hosted Claude
session. This page is its local counterpart: the whole thing — the Workbench, the
simulators, your editable checkouts — on **your own machine**, with an AI agent
driving it over a **local connector**. No hosted backend, and after the first
install, no internet.

!!! abstract "When local is the right surface"
    Reach for the local path when you want to:

    - **Work offline**, or against **private repositories** the hosted session can't clone.
    - Drive **editable checkouts** of your own simulators and iterate on their code.
    - Use **your own compute** (a workstation, a lab box) rather than a hosted runtime.
    - Keep a **backup** that still works when the hosted connector is unreachable.

    If none of those apply, the hosted connector is less setup — start with
    [What runs where](use-with-claude/across-surfaces.md).

---

## One command: `vwb local init`

From nothing to a working local run — a self-contained virtualenv, the Workbench,
a starter workspace, and a smoke check — in one command:

```bash
# no install needed — just uv + git + Python ≥ 3.11 (see Install & deploy for why)
uvx --from vivarium-workbench vivarium-workbench local init
```

`local` ships in `vivarium-workbench` ≥ 0.6.15 (on PyPI), so `uvx` runs it without
installing anything first.

!!! tip "Already installed, or want the very latest?"
    If `vivarium-workbench` is already installed, just run `vwb local init`. To run the
    very latest from `main` instead of the published release, point `uvx` at git:

    ```bash
    uvx --from git+https://github.com/vivarium-collective/vivarium-workbench \
      vivarium-workbench local init
    ```

It builds a self-contained tree at **`~/claude-science/viva`**: a `uv` venv,
`vivarium-workbench` installed into it, a scaffolded starter workspace, a 1-minute
smoke run to prove the pipeline end to end, and a printed next step. Nothing leaks
into your global environment.

!!! tip "See the plan before it runs"
    `vivarium-workbench local init --dry-run` prints every step — the target
    directory, the install mode, and the exact shell commands — without creating or
    installing anything.

| Flag | What it does |
|---|---|
| `--dir <path>` | Target directory (default `~/claude-science/viva`). |
| `--dev` | Editable git clones of the framework trio — `vivarium-workbench`, `viva-superpowers`, `discovery-engine` — instead of a pinned install. Use this to hack on the framework itself. |
| `--pypi` | Install the published release from **PyPI** instead of from git. Needs no git host, so it works in a restricted sandbox (e.g. Claude's *Run code on this computer*). Pins the running version; mutually exclusive with `--dev`. Requires `vivarium-workbench` ≥ 0.6.16. |
| `--ref <ref>` | The git ref/tag the pinned (git) install resolves (default `main`); ignored under `--pypi`. |
| `--python <ver>` | Python version for the venv (e.g. `3.12`); defaults to uv's choice. |
| `--with <modules>` | Also install curated simulator engines — comma-separated keys or dist names, or `all`. PyPI-only, so it works in any mode including the sandbox. See [Add simulator engines](#add-simulator-engines). Requires `vivarium-workbench` ≥ 0.6.18. |
| `--list-modules` | Print the curated simulator engines installable with `--with`, then exit. |
| `--vivaapi` | Also install the viva-api (SMS) backend extra. |
| `--no-smoke` | Skip the final smoke check. |
| `--dry-run` | Print the plan and stop. |

!!! note "Why the pinned install comes from git, not PyPI"
    `vivarium-workbench` pulls `bigraph-loom`, `viva-superpowers`, and
    `discovery-engine` as **direct git dependencies** — something a PyPI wheel can't
    declare. So the default install resolves `vivarium-workbench @ git+…@<ref>`
    rather than a PyPI version, and `--ref` is how you pin it.

    **In a sandbox with no git host** (Claude's *Run code on this computer*, which
    allows PyPI but no other websites), pass `--pypi`: it installs the published
    release and its PyPI-resolved dependencies instead, so the whole local path —
    install, scaffold, smoke — runs from PyPI alone.

---

## Drive it with a local connector: `viva-local`

The local counterpart to [`viva-mcp`](https://github.com/vivarium-collective/viva-mcp)
(which runs composites on compose-api) is **`viva-local`**: a local **MCP server over one
workspace**, backed by the Workbench itself — no remote backend, no internet. It never talks
to compose-api; for remote runs, use viva-mcp.

```bash
# register it as a connector in Claude Code (run from the workspace, or pass --workspace)
claude mcp add viva-local -- vivarium-workbench mcp --workspace .
```

Both the template scaffold and **`vwb local init`** ship a `.mcp.json` declaring
`viva-local`, so in a fresh workspace you just **enable it when Claude Code prompts**
(or via `/mcp`) — no manual registration.

The connector exposes ten tools — the full run loop, **run → status → fetch**:

| Tool | What it does |
|---|---|
| `whoami` | Reports the backend (`local-workbench`), the workspace, and the Workbench version. |
| `catalog` | Lists the modules installed in the workspace, the process classes they provide, and (`installable`) the curated engines you can add with `install_module`. |
| `list_composites` | Lists the runnable composites, each with its full id, its short name, and its declared **parameters** (types + defaults). |
| `list_simulators` | Lists the installed process classes (the local reading of viva-mcp's `list_simulators`), each with its address and config parameters. |
| `install_module` | Installs a **curated** simulator engine (PyPI-only, so it works in a sandbox) into the running workspace environment. Gated to the known set, so it can't install an arbitrary package. See [Add simulator engines](#add-simulator-engines). |
| `run_simulation` | Runs a **named composite from the workspace catalog** (by short name or full id), with optional `params` overrides (e.g. `{"alpha": 1.5}`), and returns a run id. |
| `rerun` | Reruns a previous run, optionally changing `params` (merged over the recorded ones) or the step count. |
| `simulation_status` | Polls a run to completion. |
| `list_simulations` | Lists the workspace's runs. |
| `fetch_results` | Returns a completed run's emitted observables, its figure, and a bounded, downsampled trajectory. |

The tool names mirror viva-mcp's where the semantics match (`whoami`,
`catalog`, `list_simulators`, `run_simulation`, `simulation_status`, `fetch_results`),
so a client or skill fails over between them with little change. `list_composites`,
`rerun` and `install_module` are local extras. Two honest differences, by design:

- `run_simulation` runs a composite **you already have in the workspace catalog** — by
  its **short name** (`lotka-volterra`) or its fully-qualified id
  (`<package>.composites.<name>`), the Workbench model, not an arbitrary submitted
  document. `list_composites` shows both forms.
- Every run is **local and anonymous**.

---

## Add simulator engines

The starter workspace ships one toy composite. To model something real you add a
**simulator engine** — an ODE/SBML solver, a physics engine, a cellular-Potts model.
A curated set is verified to install from **PyPI alone**, so it works even in the
sandbox (where the git-based `viva:catalog` install can't reach a repo):

| Key | Package | Domain |
|---|---|---|
| `tellurium` | `viva-tellurium` | ODE / SBML simulation (libRoadRunner) |
| `munk` | `viva-munk` | 2D rigid-body physics |
| `cpm` | `viva-cpm` | Cellular Potts model |
| `spatio-flux` | `spatio-flux` | spatial dynamic FBA with diffusing particles |

Two ways to add them:

```bash
# at setup — fold them into the bootstrap venv (any install mode, sandbox included)
vivarium-workbench local init --pypi --with cpm,munk
vivarium-workbench local init --list-modules      # see the set

# mid-session — have your agent install one through the connector
# (the install_module tool; gated to exactly the curated set)
```

Installing an engine makes its processes and composites **importable and
composable** — wrap or compose them with the `/viva:model` skill. A class shows up
in `list_simulators` once a composite in your workspace imports its package: the
registry reflects your workspace's own model, so installing alone doesn't add rows to
a bare starter.

!!! note "Why only a curated set"
    These packages resolve from PyPI with no git host and no native toolchain, so
    they're safe in a locked-down sandbox. Engines that need a git checkout or a
    system binary (`viva-cobra`, `viva-smoldyn`, `viva-fenics`, the Julia-backed
    solvers) aren't in the `--with` / `install_module` set — install those from a
    machine with full network access via the `viva:catalog` skill.

---

## See it live in the hosted UI

The Workbench renders a full dashboard locally. Two ways to look at a running local
server:

1. **Open it directly** — `vivarium-workbench serve --workspace .` prints a URL like
   `http://localhost:8765/`. Opening that is same-origin and always works. On a
   **remote** machine (a connected lab box) the server is on *its* localhost, so reach
   it over an SSH tunnel: `ssh -L 8765:localhost:<port> <machine>`, then open
   `http://localhost:8765/`.
2. **Use the always-latest hosted UI against your local data.** Allow the hub origin
   to read your server, then point the hosted frontend at it:

   ```bash
   vivarium-workbench serve --workspace . --hub-origin https://vivaworkbench.org
   # then open:  https://vivaworkbench.org/app/?api=http://localhost:<port>
   ```

   This is **read-only**: the hosted UI renders your local workspace, but writes stay
   same-origin (local). Chrome/Edge work out of the box; **Safari** blocks
   `http://localhost` from an HTTPS page as mixed content, so there option 1 is
   simplest.

---

## Smoke-test it: Lotka–Volterra

`vwb local init` leaves a **`lotka-volterra`** composite in the starter workspace —
the canonical predator–prey model — so you can prove the whole local path end to
end, whichever way you drive it. Run it for about **20 steps**; a clean run shows
prey rising and crashing with the predator peak **lagging behind** it — the
textbook cycle.

- **With the skills** (Claude Code, or a connected machine):
  `viva:run pbg_smoke.composites.lotka-volterra --steps 20` — runs the composite and
  summarizes the emitted `prey` / `predator` series. (`--steps` is *simulated time*;
  the model integrates at interval `0.1` with forward-Euler, which drifts over long
  runs, so keep it around 20 for one clean cycle.)
- **Through the `viva-local` connector**: ask the agent to *run the lotka-volterra
  composite for 20 steps and fetch the results* — it calls `run_simulation` (id
  `pbg_smoke.composites.lotka-volterra`) then `fetch_results`.
- **In the dashboard**: open the workspace, pick `lotka-volterra`, run ~20 steps,
  and watch the trajectory.

A hosted sandbox with no server uses the headless library path instead — see
[What runs where](use-with-claude/across-surfaces.md).

---

## Running in Claude Science

The local path above runs on a machine Claude can reach. In Claude Science there are
three ways to provide one.

### On a connected machine (recommended)

!!! warning "Add compute connects **Linux** machines"
    A lab box, workstation, or always-on server running Linux. A Mac or Windows laptop
    is **not** eligible here — it only gets the *Run code on this computer* sandbox
    (next section). On a Team plan, an Owner first enables *Code execution on remote
    machines* under **Organization settings → Claude Science**.

Connecting is a few steps, and **you** do them — Claude can't click the UI:

1. In the chat, select **Compute → Add compute** and **copy the command**.
2. **Run it on the machine.** It installs the latest Claude Code and starts
   `claude remote-control --only-plugins claude-science`. **Leave that running**, sign
   in with the same account, and answer the prompts (it may ask for missing system
   packages such as `bubblewrap`) until it says **Ready**.
3. Back in **Add compute**, select **Look again**, pick the machine, then **Connect**
   and **Allow**.

A machine serves **one chat at a time**, and after a reboot you **rerun that same
command**. Once connected, say *"Run this on `<hostname>`"* and Claude works on that
machine — against its own installs, including editable dev checkouts and a live
dashboard. Only files under **`~/claude-science`** are visible to it, which is why
`vwb local init` defaults its tree there.

!!! note "How `viva-local` runs here"
    On a connected machine, `viva-local` does **not** appear as a chat connector you
    enable. Claude drives it **from code cells (or the skills)** on that machine. You
    just ask in plain language, e.g.:

    > *Run this on `lab-01`: list the composites, then run `lotka-volterra` for 20
    > steps and plot the prey/predator cycle.*

    The run stays on your machine and is recorded in the chat's notebook.

### On this computer (quick private runs)

Claude's **"Run code on this computer"** sandbox is for quick, private runs: an
Apple-silicon Mac or 64-bit non-Arm Windows, your attached files only, no GPU, Python
packages but no other websites. It **can't** use editable dev checkouts or host a local
dashboard — for those, use a connected machine or Claude Code.

Because it allows **PyPI but no other websites**, install with `--pypi` (a PyPI-only
install — the default git install can't reach its hosts here):

```bash
uvx vivarium-workbench local init --pypi
```

Then drive it exactly as above — ask the agent to *list the composites, run
`lotka-volterra` for 20 steps, and fetch the results*.

### For institutions

- **Team:** an Owner enables *Code execution on remote machines* under **Organization
  settings → Claude Science**. Running on a user's own computer is on by default.
- **Enterprise:** Owners enable local code execution, and connecting machines isn't
  available to every organization yet.

---

## From local to public

Develop and run locally, then promote the work:

- **Publish to the hub** — `vwb sync`, or publish the workspace to
  [vivaworkbench.org](https://vivaworkbench.org), for a read-only dashboard anyone can
  open.
- **Re-run on compose-api** — run the same composite on compose-api's cluster
  through the [`viva-mcp`](https://github.com/vivarium-collective/viva-mcp) connector
  (`export_composite` writes the document compose-api runs).
  Tie it to a **named environment declaration** so the hosted re-run resolves the same
  dependencies as your local one and the results line up.
- **Reach a remote lab machine's dashboard** — a connected lab machine serves its
  dashboard on its **own** `localhost`. Reach it over an SSH tunnel —
  `ssh -L 8765:localhost:<port> <machine>` — then open `http://localhost:8765/`.

---

## Which surface?

| | Setup | Runs on | Works offline |
|---|---|---|---|
| **compose-api connector** ([`viva-mcp`](use-with-claude/claude-science.md)) | Install the plugin; sign in once with `compose-api auth login` | compose-api's cluster | No |
| **Local connector** (`viva-local`, this page) | `vwb local init`, then enable `viva-local` | Your machine, via the Workbench | **Yes** |
| **Claude Code + live dashboard** | A workspace + `viva:workbench start` | Your machine, with the full interactive dashboard | Yes |

---

**Next:** [What runs where](use-with-claude/across-surfaces.md) · [Install & deploy](reference/install-and-deploy.md) · [Workspaces & the Workbench](investigate/workspaces-and-workbench.md) · [Skill reference](reference/skills.md)
