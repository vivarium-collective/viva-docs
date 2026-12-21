---
title: Vivarium in Claude Science
tags:
  - agents
  - reference
---

# Vivarium in Claude Science

**Claude Science is claude.ai Chat.** There is no local Workbench in a Chat window, so the
experience goes through **MCP connectors** — `viva-mcp` for runs on compose-api, `viva-local`
for a local workspace — plus **in-conversation visualizations** rendered as MCP Apps. This page
explains the architecture, the role `bigraph-schema` plays in the viz, and the current status.

!!! warning "Status: use the plugin today; the hosted endpoint is not live yet"
    **Works today:** the **viva** plugin bundles `viva-mcp`, which runs on your own computer
    (over stdio) and signs in with your compose-api login (`compose-api auth login`). From the
    Claude desktop app, a chat linked to that computer runs composites and curated models on
    compose-api with it. See [Work with agents](index.md).

    **Not live yet:** the hosted endpoint, `https://mcp.compose.cam.uchc.edu/mcp`, which would
    let any claude.ai chat add the connector with nothing installed. compose-api itself, the
    runtime both forms front, is live. Everything under *How a user would connect* describes
    the hosted flow.

## The architecture: one process-bigraph plane

The design choice is **reuse-maximal** — don't build a parallel cloud workbench:

- **compose-api is the plane.** It is already the hosted, process-bigraph-native runtime (same
  `process-bigraph` / `bigraph-schema` as everything else), already scales runs on a cluster,
  and already has a versioned registry, datasets, and run storage.
- **`viva-mcp` stays a thin, stateless connector** over compose-api. It gains tools, not a
  backend — `whoami`, `run_simulation`, `simulation_status`, `fetch_results`, `catalog`,
  `list_environments`, datasets, and the rest. It has **no study, investigation or discovery
  tools today**; those are `viva-local`'s, over a local workspace.
- **A study is a typed document.** Because the study lifecycle is already process-bigraph
  constructs — a baseline + variants are composites, a report card is a `TestStep`, an
  investigation is a typed graph — a graded study-run is just a compose-api run of
  composites + Steps. No new engine.
- **Planned: studies on compose-api.** Study and investigation documents, their runs, and what
  can be computed from them deterministically (grading, verdicts, status) are to live on
  compose-api, so `viva-mcp` can offer them. No agents run on compose-api: the discovery
  loop's generative steps (proposing studies, interpreting findings, filling generation
  requests) stay in your session and write back through the API.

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

1. In **claude.ai → Settings → Connectors**, add a custom connector pointing at
   `https://mcp.compose.cam.uchc.edu/mcp` (an Owner can do this on Team/Enterprise orgs).
2. Sign in with your compose-api account. The hosted connector signs every caller in; your
   runs are private to you unless you make them public.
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

## Using compose-api today, without the hosted connector

- **The plugin's `viva-mcp`**, on your computer, signed in as you (above). In a Claude desktop
  chat linked to that computer, this is the shortest path.
- **From the Workbench**, a run can target compose-api through the Workbench's own
  compose-api adapter (`vwb serve --backend-base-url https://compose.cam.uchc.edu`; no
  `viva-mcp` involved).
- **From a connected machine** in Claude Science, your **code cells** can call the
  compose-api client directly. A Claude cloud sandbox's own shell usually cannot reach
  compose.cam.uchc.edu unless the host is on your allowed-domains list.

`viva-local` never talks to compose-api: it runs on the workspace's own machine.

---

**Next:** [Share it on the hub](the-hub.md), or [Working with AI agents](../investigate/working-with-agents.md)
for the local Claude Code path in depth.
