---
title: The compute layer
---

# The compute layer

The computational spine — how you write and run composites. This is for modelers: it turns the
[core concepts](../foundations/core-concepts.md) into the concrete API for typing state, writing
edges, wiring them into a runnable whole, and getting the data back out.

- [**Schema, types & state**](schema-types-state.md) — the `bigraph-schema` type system: what state can be and how deltas merge back into it.
- [**Processes & steps**](processes-and-steps.md) — the two kinds of edge, temporal and reactive, from base-class contract to runnable code.
- [**Composites & wiring**](composites-and-wiring.md) — assemble edges and stores into the one object the engine runs, and see what happens on every tick.
- [**Emitters**](emitters.md) — record wired state each tick to a durable sink, so a run's trajectory survives.
- [**Templates & draft processes**](templates-and-draft-processes.md) — interface-first modeling: design a document with the mechanism left out, then fill it in later.
- [**Process contracts**](process-contracts.md) — the guarantees a process makes to everything wired to it.
- [**Explore a bigraph**](../explore.md) — see a real composite in the live loom explorer: pan, zoom, and drill into its wiring.
