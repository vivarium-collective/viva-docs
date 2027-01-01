---
title: Work with agents
tags:
  - getting-started
  - agents
---

# Work with agents

Ask your agent to simulate a biological system in plain words and get a real run back — as a
chart in the chat, or a graded study in a workspace. Vivarium runs fine on its own (you never
need an AI), but it was built so an assistant can drive it. There are two ways to connect it,
differing in **where the work runs** and **how your agent reaches it**:

- **Claude Code (local)** — runs on **your machine**, against **your** workbench and files: the
  `viva:` skills + a local MCP (`viva-local`), editable installs, a localhost dashboard, full
  read/write. The richest experience, and it works **today**.
- **Runs on compose-api (remote)** — the **`viva-mcp`** connector runs composites and curated
  models on compose-api's cluster, as you. Today it ships in the **viva** plugin and runs on
  your computer, signed in with your compose-api login; a hosted version, addable to any
  claude.ai chat with nothing installed, is not live yet ([status](claude-science.md)).

### Two MCP surfaces, two backends — don't conflate them

| | What it is | Transport | Backend | Status |
|---|---|---|---|---|
| **`viva-local`** | the Workbench's *own* MCP (`vwb mcp`): composites, studies, investigations, discovery | local stdio | a **local workspace**, never compose-api | works today |
| **`viva-mcp`** (plugin) | a thin connector over compose-api: runs, results, environments; no studies | local stdio, signed in as you | **compose-api** (cluster) | works today |
| **`viva-mcp`** (hosted) | the same connector, served at `https://mcp.compose.cam.uchc.edu/mcp` | hosted HTTP | **compose-api** (cluster) | not live yet |

## 1. Add Vivarium to Claude

=== "Plugin (recommended)"

    The **viva** plugin brings the `viva:` skills and two connectors: **viva-local**
    (runs models in a local workspace, no account) and **viva-mcp** (runs composites and
    curated public models on the compose-api cluster, signed in with your compose-api
    login: run `uvx --from 'compose-api-client[cli]' compose-api auth login` once).

    - **Claude desktop app / Claude Science:** **Customize → Plugins → Add →
      Add marketplace → Add from a repository**, enter
      `vivarium-collective/viva-superpowers`, then install **viva**.
    - **Claude Code:** `/plugin install viva@viva-superpowers`

=== "Hosted connector only"

    For claude.ai on any device, with nothing installed locally. **Not live yet.** Once
    it is:
    [**Add Vivarium (viva-mcp) to Claude**](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Vivarium%20%28viva-mcp%29&connectorUrl=https%3A%2F%2Fmcp.compose.cam.uchc.edu%2Fmcp)
    — or **Settings → Connectors → Add custom connector** with the URL
    `https://mcp.compose.cam.uchc.edu/mcp`. You sign in with your compose-api
    account, and your runs are private to you. (See [status](claude-science.md).)

=== "Local connector only"

    In a terminal, in an empty folder:

    ```bash
    uvx vivarium-workbench local init --pypi
    ```

    This writes a workspace and a `.mcp.json` that starts **viva-local**. See
    [Run Vivarium locally](../run-locally.md).

## 2. Ask for a simulation

Try one of these. Your agent picks a model, runs it, and charts what comes back.

- *Simulate a predator-prey system and show me how the cycle changes when prey grow faster.*
- *Show me cells sorting by differential adhesion with a cellular Potts model, as a movie.*
- *Run BioModels BIOMD0000000012 (the repressilator) and plot the three proteins.*
- *What simulators can I use here? Install the cellular Potts module and run something with it.*
- *Reproduce the studies in this workspace and tell me which verdicts still hold.*

## 3. What an agent can do with it

| You ask | Your agent uses | You get |
|---|---|---|
| Run or rerun a model in your workspace | viva-local `run_simulation`, `rerun`, `fetch_results` | Charts and tables from the numeric series |
| Run a composite or a published model on compose-api | viva-mcp `run_simulation`, `run_biomodel`, `simulation_status`, `fetch_results` | A private run on the cluster, its evidence (`simulation_detail`, `simulation_trace`) and results |
| See what's available | viva-local `list_composites`, `catalog`; viva-mcp `list_environments`, `environment_manifest`, `catalog` | Local composites with their parameters; compose-api's environments and the classes they provide |
| Add a simulator | viva-local `install_module`, `viva:model` | A new process in your workspace (persist installs: see below) |
| Work with studies | viva-local `list_studies`, `study_detail`, `run_study`, `study_results` | Verdicts with their source and age, graded tests, run series |
| Start / push an investigation | viva-local `create_investigation`, `discovery_status`, `discovery_next`, `discovery_apply`, `discovery_drive` | A new investigation from a question; the next open moves, filled through the engine's honesty gates |
| Share results | `vwb publish-runner`, `vivarium-workbench-publish --relative`, `viva:runner` | A page others can open, including a live run queue |

Studies and the discovery loop are viva-local's today. They are planned to move to
compose-api (the generative steps stay in your session); see [Claude Science](claude-science.md).

## 4. Tips that save time

- **Installs:** in a connector started with `uv run --with …`, `install_module`
  lasts only for that process. Add `--with <package>` to the workspace's
  `.mcp.json` server arguments so it is there next time.
- **Resolution:** ask for enough points (`fetch_results(..., points=…)`) to see the
  dynamics — about 20 per oscillation or front.
- **Big runs:** a cloud chat has a few cores and a few GB of memory. Run large
  spatial or whole-cell models on your own machine (Claude Science **Add
  compute**) or a cluster.
- **Pictures of spatial runs:** the connectors return numbers; for lattice or
  field snapshots and movies, have the process write frames and ask Claude to
  render them.

## Where to go next

- **[What runs where](across-surfaces.md)** — exactly which `viva:` skills work in a plain chat
  vs Claude Code, and the no-server headless path.
- **[Vivarium in Claude Science](claude-science.md)** — the hosted connector, the
  bigraph-schema-driven in-chat viz, how to pull a published workspace, and the deploy status.
- **[Share it on the hub](the-hub.md)** — publish a read-only study bundle, or view a local
  Workbench through the hosted UI.
- **[Working with AI agents](../investigate/working-with-agents.md)** — the AI-free tool +
  swappable-skill split, in depth.
