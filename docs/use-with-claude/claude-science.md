---
title: Vivarium in Claude Science
tags:
  - agents
  - reference
---

# Vivarium in Claude Science

**Claude Science is claude.ai Chat.** There is no local Workbench in a Chat window, so the
whole experience goes through one hosted **MCP connector** — `viva-mcp` — plus
**in-conversation visualizations** rendered as MCP Apps. This page explains the architecture,
the role `bigraph-schema` plays in the viz, and the current status.

!!! warning "Status: the hosted endpoint is not deployed yet"
    The connector code (hosted HTTP transport, per-user auth, the MCP-Apps viz) is built and
    published (`viva-mcp` 0.3.0 on PyPI), and the runtime it fronts — **compose-api** — is
    **live**. But the MCP endpoint itself (`https://compose.cam.uchc.edu/mcp`) is **not
    deployed** at the time of writing (a plain request returns 404). Until it is, the one-click
    Chat connector can't be added. Everything below describes the intended flow; the parts that
    work **today** are the local routes in [Work with agents](index.md).

## The architecture: one process-bigraph plane

The design choice is **reuse-maximal** — don't build a parallel cloud workbench:

- **compose-api is the plane.** It is already the hosted, process-bigraph-native runtime (same
  `process-bigraph` / `bigraph-schema` as everything else), already scales runs on a cluster,
  and already has a versioned registry, datasets, and run storage.
- **`viva-mcp` stays a thin, stateless connector** over compose-api. It gains tools, not a
  backend — `whoami`, `run_simulation`, `simulation_status`, `fetch_results`, `catalog`,
  `list_simulators`, datasets, and the rest.
- **A study is a typed document.** Because the study lifecycle is already process-bigraph
  constructs — a baseline + variants are composites, a report card is a `TestStep`, an
  investigation is a typed graph — a graded study-run is just a compose-api run of
  composites + Steps. No new engine.

## Visualization in the conversation — driven by bigraph-schema

The headline capability is **beautiful interactive viz inline in Chat**, and it falls out of
the type system rather than a pile of bespoke viewers.

**MCP Apps** let a connector return a `ui://` HTML resource that claude.ai renders as a
**sandboxed interactive iframe** in the conversation (any HTML/JS/canvas; it can call tools
back). The key is choosing the *right* view automatically — and that is a **`bigraph-schema`**
question:

- The connector inspects a composite's **typed ports**. `bigraph-schema` already knows whether
  a port is a 2-D/3-D **lattice field**, a **time series**, or a **particle** set.
- That type picks the renderer: a spatial field → a **flipbook** (a dependency-free canvas
  frame-player), a scalar series → a time-series chart, and so on.
- The emitter's output (read back via the run reader) fills the frames.

So a cellular-Potts model and a tissue model get the spatial flipbook **for free** from their
types — one schema-driven widget, not one viewer per model.

!!! note "The technical shape (for the curious)"
    The resource's mimeType is `text/html;profile=mcp-app` (the stable MCP-Apps spec,
    `io.modelcontextprotocol/ui`). `fastmcp` (≥ 4.2.8) has first-class support
    (`AppConfig`, `ResourceCSP`, `UI_MIME_TYPE`), so the whole viz path is buildable on our
    own stack with no fork. Custom connectors are a paid-plan feature on claude.ai.

## How a user would connect (once deployed)

1. In **claude.ai → Settings → Connectors**, add a custom connector pointing at the hosted
   `viva-mcp` URL (an Owner can do this on Team/Enterprise orgs).
2. Authenticate (per-user token / OAuth) — runs are then attributed to you; anonymous access
   runs public.
3. In a conversation, ask Claude to run or inspect a composite; results and the inline viz
   appear in the thread.

!!! note "In a plain claude.ai chat, `claude mcp add` does not apply"
    `claude mcp add` is a **Claude Code** command. In a claude.ai **Chat** session you add the
    connector through **Settings → Connectors** (step 1), not from the chat — and the local
    `.mcp.json` that `local init` writes is read only by Claude Code, not by a chat session.

## Pull a published workspace to extend it

To build on published science rather than only read it, bring the workspace down and point a
Workbench (or `viva-local`) at it:

```bash
vwb sync vivarium-collective/<repo>@main --dest <dir>   # e.g. viva-cpm-studies
vivarium-workbench serve --workspace <dir>              # open it, or register viva-local there
```

`vwb sync` clones the published repo and builds its own environment. Two honest caveats:

- **Pulling runs someone else's code.** Building or re-running a pulled composite executes that
  repository's Python — inspect what it ships (its `composites/` and declared packages) before
  you run it.
- **Verdicts travel; evidence does not (yet).** A pulled study carries its `study.yaml` — the
  question, the tests, the recorded verdict — but not its `runs.db` or rendered figures, so to
  *see* the evidence you re-run the study locally.

## Using the hosted runtime today, without the connector

Even before the Chat connector lands, the hosted compose-api is reachable:

- **From the Workbench**, a run can target the hosted backend through the Workbench's own
  compose-api adapter (no `viva-mcp` involved).
- **From a connected machine or sandbox** in Claude Science, your **code cells** can call the
  compose-api client — or drive the local `viva-local` tools — directly. This is the path that
  works now; see [Work with agents](index.md) and
  [Running locally](../reference/install-and-deploy.md).

---

**Next:** [Share it on the hub](the-hub.md), or [Working with AI agents](../investigate/working-with-agents.md)
for the local Claude Code path in depth.
