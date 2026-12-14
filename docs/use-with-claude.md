---
title: Use Vivarium in Claude
tags:
  - getting-started
  - agents
---
# Use Vivarium in Claude

Ask Claude to simulate a biological system in plain words, and get a real run
back as a chart in the chat. This page is the shortest path, in Claude chat,
Claude Science or Claude Code.

## 1. Add Vivarium to Claude

=== "Plugin (recommended)"

    The **viva** plugin brings the `viva:` skills and two connectors: **viva-local**
    (runs models in a local workspace, no account) and **viva-mcp** (curated public
    models on the hosted compose-api service).

    - **Claude desktop app / Claude Science:** **Customize → Plugins → Add →
      Add marketplace → Add from a repository**, enter
      `vivarium-collective/viva-superpowers`, then install **viva**.
    - **Claude Code:** `/plugin install viva@viva-superpowers`

=== "Hosted connector only"

    For claude.ai on any device, with nothing installed locally. Once the hosted
    endpoint is live:
    [**Add Vivarium (viva-mcp) to Claude**](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Vivarium%20%28viva-mcp%29&connectorUrl=https%3A%2F%2Fcompose.cam.uchc.edu%2Fmcp)
    — or **Settings → Connectors → Add custom connector** with the URL
    `https://compose.cam.uchc.edu/mcp`. Runs curated BioModels and BioSimulations
    models anonymously (anonymous runs are public); your own composites need a
    compose-api account.

=== "Local connector only"

    In a terminal, in an empty folder:

    ```bash
    uvx vivarium-workbench local init --pypi
    ```

    This writes a workspace and a `.mcp.json` that starts **viva-local**. See
    [Run Vivarium locally](run-locally.md).

## 2. Ask for a simulation

Try one of these. Claude picks a model, runs it, and charts what comes back.

- *Simulate a predator-prey system and show me how the cycle changes when prey grow faster.*
- *Show me cells sorting by differential adhesion with a cellular Potts model, as a movie.*
- *Run BioModels BIOMD0000000012 (the repressilator) and plot the three proteins.*
- *What simulators can I use here? Install the cellular Potts module and run something with it.*
- *Reproduce the studies in this workspace and tell me which verdicts still hold.*

## 3. What Claude can do with it

| You ask | Claude uses | You get |
|---|---|---|
| Run or rerun a model with new parameters | `run_simulation`, `rerun`, `fetch_results` | Charts and tables from the numeric series |
| See what's available | `list_composites`, `list_simulators`, `catalog` | Composites with their parameters; installed and installable simulators |
| Add a simulator | `install_module`, `viva:model` | A new process in your workspace (persist installs: see below) |
| Work with studies | `list_studies`, `study_detail`, `run_study`, `study_results` | Verdicts with their source and age, graded tests, run series |
| Push an investigation forward | `discovery_status`, `discovery_next`, `discovery_apply`, `discovery_drive` | The next open questions, filled through the engine's honesty gates |
| Share results | `vwb publish-runner`, `vivarium-workbench-publish --relative`, `viva:runner` | A page others can open, including a live run queue |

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

!!! note "Where each skill runs"
    The skills that drive the live dashboard still need Claude Code; see
    [Using viva in chat](using-in-chat.md) for the full table. Everything on this
    page works in chat through the connectors.
