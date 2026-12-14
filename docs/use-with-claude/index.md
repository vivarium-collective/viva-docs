---
title: Use with Claude
tags:
  - getting-started
  - agents
---

# Use with Claude

Vivarium runs perfectly well on its own — you never need an AI to build or run a model. But it
was designed so an AI assistant can drive it, and there are two distinct ways to do that. They
differ in **where the work runs** and **how the AI reaches it**.

<div class="viva-grid" markdown>

<div class="viva-card part-reference" markdown>
### :material-laptop: Claude Code (local)
Claude Code runs on **your machine**, against **your** workbench and files. It uses the
`/viva-*` skills and a **local MCP** (`viva-local`) to drive a running Workbench — editable
installs, a localhost dashboard, full read/write. This is the richest experience and it works
**today**.
</div>

<div class="viva-card part-reference" markdown>
### :material-cloud: Claude Science (hosted chat)
Claude Science is **claude.ai Chat**. The only channel in is a **hosted MCP connector**
(`viva-mcp`) that fronts the hosted runtime (compose-api), plus **in-conversation
visualizations** rendered as MCP Apps. One-click connect; no local install — but it depends on
the hosted deploy. See [Vivarium in Claude Science](claude-science.md).
</div>

</div>

## Two MCP surfaces, two backends

Both routes speak **MCP** (the Model Context Protocol), but to different runtimes — don't
conflate them:

| | What it is | Transport | Backend | Status |
|---|---|---|---|---|
| **`viva-local`** | the Workbench's *own* MCP (`vwb mcp`) | local stdio | a **local workspace** | works today |
| **`viva-mcp`** | a thin hosted connector | hosted HTTP | **compose-api** (cluster) | awaiting deploy |

`viva-local` is part of `vivarium-workbench` — register it with
`claude mcp add viva-local -- vwb mcp --workspace .`, or drive its tools from a code cell on a
connected machine. `viva-mcp` is a separate package that exposes the hosted compose-api to
Claude.ai; it gains tools, not a backend.

!!! tip "Running it yourself (no AI)"
    If you just want to download and run Vivarium — on your laptop, a lab Linux box, or a
    cloud VM — you use the **local Workbench** (and optionally `viva-local`); you don't touch
    `viva-mcp` at all. See the [Quick start](../quickstart.md) and
    [Install & deploy](../reference/install-and-deploy.md).

## Where to go next

- **[Working with AI agents](../investigate/working-with-agents.md)** — how the AI-free tool +
  swappable skills split works, and the access contract (the Claude Code path in depth).
- **[Vivarium in Claude Science](claude-science.md)** — the hosted connector, the
  bigraph-schema-driven in-chat viz, and the connect flow.
- **[Share it on the hub](the-hub.md)** — publish a read-only study bundle to
  `vivaworkbench.org`, or view your local Workbench through the hosted UI.
