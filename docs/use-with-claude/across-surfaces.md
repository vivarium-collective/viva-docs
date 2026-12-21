---
title: What runs where
tags:
  - getting-started
  - agents
---
# What runs where (chat vs Claude Code)

The `viva:` skills ship as a Claude plugin, so they load anywhere the Claude app
runs a plugin — including a plain **chat** session and **Claude Science** — not
only in Claude Code. What differs between those surfaces is not whether the skills
load, but **what they can reach while they run**.

!!! abstract "The one rule"
    Most skills are a *thin client* over a **running Workbench server** (they read
    the server URL from `.pbg/server/server-info` and call the
    [HTTP API](../reference/http-api.md)). A plain chat session has no long-lived
    local process to host that server and its live dashboard, so **reading or
    driving the live dashboard needs Claude Code**. But the core loop still runs in
    chat: the reasoning-and-authoring skills work directly on the workspace files,
    and the skills that execute a study (`viva:run`, `viva:study`, `viva:report`,
    `viva:model-build`) carry a **no-server library path** — they install viva as a
    library, operate on the files, and **run and render headless** with the
    Workbench CLI (`vwb run`, `vivarium-workbench-publish`) instead of the server,
    then publish the result as an artifact.

!!! tip "New: the viva-local connector"
    The plugin now bundles **viva-local**, a local MCP connector that runs
    composites, studies and the discovery loop on workspace files with no server.
    With it, running, rerunning, browsing studies and installing curated simulators
    work in a plain chat too. Shortest path: [Work with agents](index.md).

## Install

The plugin installs the same way on every surface. The plugin's name is **`viva`**
(the repo and marketplace are `viva-superpowers`).

- **Claude desktop app:** **Customize → Plugins → Add → Add marketplace → Add from
  a repository**, enter `vivarium-collective/viva-superpowers`, then install the
  **viva** plugin from it.
- **Claude Code:** `/plugin install viva@viva-superpowers` (or, in one step,
  `/plugin install viva --marketplace vivarium-collective/viva-superpowers`). See
  the [plugin README](https://github.com/vivarium-collective/viva-superpowers#install).

Once installed, the `viva:` skills are available to the model in that session. In
a chat session the session-start hook does **not** run, so there is no automatic
orientation — just mention Vivarium, process-bigraph, or a composite, or invoke
`viva:orient`, to pull the skills in.

## What runs where

| Skill(s) | Plain chat session | Claude Code |
|---|---|---|
| `viva:orient`, `viva:reason` | **Yes** — guidance and content generation are pure reasoning | Yes |
| `viva:study`, `viva:run`, `viva:report`, `viva:model-build` | **Yes, headless** — the no-server library path: install viva as a library, operate on the workspace files, execute with `vwb run`, and render a static report with `vivarium-workbench-publish`, published as an artifact. No live dashboard. | **Full** — plus the live dashboard |
| `viva:model`, `viva:tests`, `viva:harden`, `viva:consolidate` | **Authoring** — wrap a tool into a repo, author/edit tests, findings, and verdicts as files. Running and grading go through the execution skills above (headless) or the Workbench. | **Full** |
| `viva:explore`, `viva:catalog`, `viva:viz`, `viva:investigate`, `viva:discover` | **Needs the Workbench** — these *skills* read or drive live dashboard/API state | **Full** |
| `viva:remote-run` | **Yes, through viva-mcp** — runs on compose-api, with the plugin's viva-mcp signed in as you | Yes — also through the Workbench's remote dispatch |
| `viva:workbench`, `viva:benchmark`, `viva:init`, `viva:suggest` | **No** — Claude Code-only (see below) | Yes |

!!! note "Discovery in plain chat — the *tools* vs. the *skill*"
    The row above is about the `viva:discover` **skill**, which drives the live
    Workbench UI. The **discovery loop itself** does *not* need a server in plain
    chat: it runs through the connector's `discovery_status` / `discovery_next` /
    `discovery_apply` / `discovery_drive` **tools** (exposed by viva-local; viva-mcp has
    none yet), which track state in plain workspace files with no dashboard. See
    [Work with agents](index.md) and the
    [discovery-loop section](https://github.com/vivarium-collective/vivarium-workbench/blob/main/docs/claude-science.md#c-the-discovery-loop--engine-guided-and-honest).
    So: discovery is available in chat via the connector tools; the `viva:discover`
    skill is the Claude-Code-plus-Workbench convenience wrapper over them.

### Why the last row is Claude Code-only

These need something a chat session structurally cannot provide:

- **`viva:workbench`** *is* the local server — it starts and manages the long-lived
  Workbench process and dashboard the other skills talk to.
- **`viva:benchmark`** runs a long, autonomous model-building loop across many runs.
- **`viva:init`** is a one-time machine setup that writes the skills into
  `~/.claude/skills/`.
- **`viva:suggest`** is an internal callback the dashboard invokes — not a command
  you run by hand.

## A realistic chat workflow (Claude Science)

The whole Design → Build → Simulate → Evaluate loop runs in a chat session via the
no-server path. The skills take it automatically when no server is reachable; the
shape is:

1. **Frame and design.** `viva:orient` for bearings, then `viva:study` /
   `viva:tests` to draft the question, pre-registered tests, and acceptance bands
   as files, and `viva:model` to scaffold a simulator wrapper. `viva:reason`
   generates the authored prose and fills.
2. **Install viva as a library.** If the session has a **package tool**, add
   `uv`, `viva-superpowers`, `process-bigraph`, `bigraph-schema`,
   `vivarium-workbench`, and the workspace's own package with it (so the work lands
   in the session's notebook and export trail). `uv` is required — `vwb
   scaffold-workspace` and running a composite shell out to it. Fall back to plain
   `pip` only if there's no package tool.
3. **Run and render headless.** `viva:run` / `viva:study run-baseline` execute the
   composite with the Workbench **CLI** (`vwb run` / `vwb smoke`) against the
   workspace files — no server. Running from the **package-tool environment**
   (step 2) is recommended — it keeps the run in the session's notebook and export
   trail. A separate `uv sync` of the workspace's own `.venv` is optional: use it
   only to pin the run to the workspace's locked environment instead of the
   package-tool one. `viva:report` renders a static HTML bundle with
   `vivarium-workbench-publish --workspace . --out <dir>`.
4. **Publish.** Publish that HTML report as an **artifact**, and export the
   session's notebook for the reproducible trail.

For the **live, interactive dashboard** — browsing the knowledge graph, watching a
run stream, `viva:explore` / `viva:viz` / `viva:discover` — open the workspace in
**Claude Code** and start the server with `viva:workbench start`.

!!! note "Packaging note"
    The headless path installs `vivarium-workbench` and its emitters stack, so use
    **`viva-emitters` 0.4.8 or later**. Earlier versions require `unum`, which has
    no prebuilt wheel on PyPI and fails to build on wheel-only installers like
    Claude Science; from 0.4.8 the xarray emitter treats `unum` as optional, so the
    stack installs cleanly from wheels. Prefer the session's package tool (which
    resolves wheels) over a from-source `pip` build.

!!! note "Runs on compose-api: viva-mcp"
    The plugin also bundles **[`viva-mcp`](https://github.com/vivarium-collective/viva-mcp)**,
    a connector over **[compose-api](https://github.com/biosimulations/compose-api)**, the
    cosimulation service running the same process-bigraph runtime on a cluster. It runs a
    composite, polls status and fetches results with no local server. Today it runs on your
    computer and signs in with your compose-api login; a hosted version at
    `https://mcp.compose.cam.uchc.edu/mcp` is not live yet. It has no study or discovery
    tools: those stay on viva-local for now.

!!! tip "Running on your own machine instead?"
    There is also a **local** connector — `viva-local`, a local MCP server over a
    workspace backed by the Workbench, with no remote backend and no internet. It
    never talks to compose-api; for remote runs use viva-mcp. See
    **[Run Vivarium locally](../run-locally.md)**.

**Next:** [Quick start](../quickstart.md) · [Run Vivarium locally](../run-locally.md) · [Skill reference](../reference/skills.md)
