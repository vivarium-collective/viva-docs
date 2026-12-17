---
title: Build models
---

# Build models

Everything you need to go from an idea to a running, typed simulation — the **concepts**
first, then the **mechanics** of building and wiring processes, then the **catalog** of
simulators you can reuse. New to Vivarium? Read the concepts top to bottom; they're short and
everything else builds on them.

## Concepts

- [**What is Vivarium?**](what-is-viva-eco.md) — the two spines, the rebuild tax it removes, and the discovery loop that makes it trustworthy.
- [**Core concepts**](core-concepts.md) — the whole vocabulary from first principles: stores, processes, steps, wiring, the `apply` law, and sites/fill/ground.
- [**The stack**](the-stack.md) — how the packages layer in strict dependency order, and why that acyclicity is the separation of concerns.
- [**The discovery cycle**](the-discovery-cycle.md) — the six-stage loop from question to synthesis that the tooling realizes.

## Building

- [**The compute layer**](../compute/index.md) — what you assemble, at a glance.
- [**Schema, types & state**](../compute/schema-types-state.md) — how state is typed and how deltas merge.
- [**Processes & steps**](../compute/processes-and-steps.md) — the two kinds of edge, and when to use which.
- [**Composites & wiring**](../compute/composites-and-wiring.md) — assemble and wire processes through a shared store.
- [**Emitters**](../compute/emitters.md) — record a run into a durable store.
- [**Templates & draft processes**](../compute/templates-and-draft-processes.md) — sketch an interface before the mechanism.
- [**Process contracts**](../compute/process-contracts.md) — the guarantees a process makes to everything wired to it.
- [**Explore a bigraph**](../explore.md) — inspect state trees interactively.

## Reuse: the module catalog

- [**Module catalog**](../catalog.md) — installable simulators and what each one wraps.
- [**Ecosystem map**](../catalog/map.md) — the repos and how they connect.
- [**Simulation methods**](../catalog/methods.md) — the methods available across the ecosystem.
