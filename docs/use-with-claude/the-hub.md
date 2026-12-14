---
title: vivaworkbench.org (the hub)
tags:
  - getting-started
  - reference
---

# vivaworkbench.org — the public hub

[`vivaworkbench.org`](https://vivaworkbench.org) is the public, hosted home of the Workbench
UI. It plays two roles: it **hosts published, read-only study bundles** so anyone can browse
your results without installing anything, and it can act as a **viewer for a Workbench running
on your own machine**.

## Share a study: publish a read-only bundle

A **publish** turns a workspace (or a subset of it) into a self-contained static bundle —
`api/*.json` plus per-study HTML and assets — that the same Workbench frontend can render with
no live server behind it. Readers get the figures, tables, report cards, and verdicts; the
Launch/run controls simply aren't there.

```bash
vivarium-workbench-publish --workspace /path/to/workspace --out /tmp/bundle
# the bundle in /tmp/bundle is static — serve it anywhere, or host it on the hub
```

Because a published bundle is just static files, it's cheap to host and safe to share — a link
a collaborator, reviewer, or reader can open in a browser. Published runs stay private unless
you opt in (`publish --make-runs-public`), and publishing never changes a run otherwise.

!!! tip "What a reader sees"
    A published study is **evidence, frozen**: the question, the composite, the graded tests,
    and the computed verdict — each number still traceable to the run that produced it. It's
    the shareable form of [rigor & evidence](../investigate/rigor-and-evidence.md).

## View your local Workbench through the hosted UI

You don't have to publish to get the polished UI over a *local* run. Point the hosted frontend
at your running Workbench with the `?api=` parameter:

```
https://vivaworkbench.org/app/?api=http://localhost:PORT
```

(`PORT` is whatever `vivarium-workbench serve` printed / wrote to `.pbg/server/server-info`.)
The hub's JavaScript talks to your local server for live data.

!!! note "Browser note"
    This works in **Chrome** today. **Safari** blocks the mixed-content call (HTTPS page →
    HTTP localhost); the simplest alternative is to open your local server directly at
    `http://localhost:PORT/`, which needs no hub at all.

## When to reach for the hub

| You want to… | Do this |
|---|---|
| let someone read your results with zero install | **publish a bundle** and share the link |
| get the full hosted UI over a run on your own machine | open `vivaworkbench.org/app/?api=http://localhost:PORT` (Chrome) |
| just look at your own local run quickly | open `http://localhost:PORT/` directly |

---

**Next:** [Vivarium in Claude Science](claude-science.md) for the hosted connector, or
[Analyses, visualizations & report cards](../investigate/analyses-visualizations-report-cards.md)
for what ends up in a published study.
