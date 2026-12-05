---
title: Using viva in chat
tags:
  - getting-started
  - agents
---
# Using viva in chat (Claude Science)

The `viva:` skills ship as a Claude plugin, so they load anywhere the Claude app
runs a plugin — including a plain **chat** session and **Claude Science** — not
only in Claude Code. What differs between those surfaces is not whether the skills
load, but **what they can reach while they run**.

!!! abstract "The one rule"
    Almost every skill is a *thin client* over a **running Workbench server** (it
    reads the server URL from `.pbg/server/server-info` and calls the
    [HTTP API](reference/http-api.md)). A plain chat session has no long-lived
    local process, so any step that **starts the server, executes a composite, or
    reads live dashboard state** needs **Claude Code** (or another surface that can
    keep a local process alive). The parts that are pure **reasoning and file
    authoring** work in chat today.

## Install

The plugin installs the same way on every surface. In the **Claude desktop app**:
**Customize → Plugins → Add → Add marketplace → Add from a repository**, enter
`vivarium-collective/viva-superpowers`, then install **viva-superpowers**. In
**Claude Code**, use the `/plugin` commands (see the
[plugin README](https://github.com/vivarium-collective/viva-superpowers#install)).

Once installed, the `viva:` skills are available to the model in that session. In
a chat session the session-start hook does **not** run, so there is no automatic
orientation — just mention Vivarium, process-bigraph, or a composite, or invoke
`viva:orient`, to pull the skills in.

## What runs where

| Skill(s) | Plain chat session | Claude Code |
|---|---|---|
| `viva:orient`, `viva:reason` | **Yes** — guidance and content generation are pure reasoning | Yes |
| `viva:model`, `viva:study`, `viva:tests`, `viva:harden`, `viva:consolidate` | **Authoring only** — design a study, wrap a tool into a repo, author/edit tests and findings as files; *building, running, and grading* a composite needs the Workbench | **Full** — author → build → run → grade |
| `viva:explore`, `viva:catalog`, `viva:run`, `viva:report`, `viva:viz`, `viva:investigate`, `viva:model-build`, `viva:discover` | **Needs the Workbench** — these drive the dashboard/API or execute runs | **Full** |
| `viva:workbench`, `viva:remote-run`, `viva:benchmark`, `viva:init`, `viva:suggest` | **No** — Claude Code-only (see below) | Yes |

### Why the last row is Claude Code-only

These need something a chat session structurally cannot provide:

- **`viva:workbench`** *is* the local server — it starts and manages the long-lived
  Workbench process the other skills talk to.
- **`viva:remote-run`** submits runs to **viva-api**, the GovCloud simulation
  backend, which needs credentials and network access that chat sessions don't have.
- **`viva:benchmark`** runs a long, autonomous model-building loop across many runs.
- **`viva:init`** is a one-time machine setup that writes the skills into
  `~/.claude/skills/`.
- **`viva:suggest`** is an internal callback the dashboard invokes — not a command
  you run by hand.

## A realistic chat workflow

In a plain chat session, lean on the skills for the thinking-and-writing half of
the loop, and hand the execution half to Claude Code:

1. **Frame and design in chat.** Use `viva:orient` to get your bearings, then
   `viva:study` / `viva:tests` to draft a study's question, pre-registered tests,
   and acceptance bands as files, and `viva:model` to scaffold a simulator wrapper.
   `viva:reason` generates the authored prose and fills.
2. **Switch to Claude Code to run it.** Open the workspace in Claude Code, start
   the dashboard with `viva:workbench start`, then `viva:run` / `viva:study
   run-baseline` / `viva:report` to build, execute, grade, and publish — the steps
   that need the live server.

!!! note "On the roadmap"
    A **hosted connector** (a public MCP endpoint over viva-api, or a hosted
    Workbench) would let chat sessions run, check status, and fetch results without
    a local server — collapsing the two halves above into one surface. Until then,
    the division in the table holds.

**Next:** [Quick start](quickstart.md) · [Skill reference](reference/skills.md)
