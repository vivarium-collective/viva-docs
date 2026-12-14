---
title: Examples & showcases
tags:
  - reference
  - getting-started
---

# Examples & showcases

The point of Vivarium is that each subsystem can be modeled in the formalism best suited to
it — ODEs, flux-balance analysis, reaction–diffusion PDEs, agent-based models, learned
dynamics — and then **composed**. These are real, public workspaces across the ecosystem,
grouped by what they model. Every one is a `process-bigraph` workspace you can read, clone, and
run; the `*-studies` repos add the investigation/study layer on top of a simulator.

!!! tip "How to use this page"
    New here? Skim for a domain near your own, open its repo, and look at its `workspace/`
    (composites + studies). To run one, follow [Run your first model](../tutorials/first-run.md)
    pointed at that workspace instead of the scaffold.

## Whole-cell & structural

| Project | What it is |
|---|---|
| [vEcoli](https://github.com/vivarium-collective/vEcoli) | A whole-cell model of *E. coli* implemented in Vivarium. |
| [3d-ecoli](https://github.com/vivarium-collective/3d-ecoli) | A 3-D structural model of an *E. coli* cell. |
| [viva-wholecell-explorer](https://github.com/vivarium-collective/viva-wholecell-explorer) | An interactive browser for whole-cell models built with Vivarium. |
| [chromosome-rep1](https://github.com/vivarium-collective/chromosome-rep1) | A chromosome-replication study. |

## Spatial, cellular & tissue

| Project | Formalism |
|---|---|
| [viva-cpm](https://github.com/vivarium-collective/viva-cpm) · [studies](https://github.com/vivarium-collective/viva-cpm-studies) | Cellular Potts models (Rust-core). |
| [vivarium-tyssue-studies](https://github.com/vivarium-collective/vivarium-tyssue-studies) | Vertex-model epithelial tissue. |
| [viva-smoldyn](https://github.com/vivarium-collective/viva-smoldyn) | Particle-based spatial stochastic simulation (Smoldyn). |
| [viva-pde-particle](https://github.com/vivarium-collective/viva-pde-particle) | A PDE/particle hybrid co-simulation (FEniCSx + Smoldyn). |
| [spatio-flux](https://github.com/vivarium-collective/spatio-flux) · [studies](https://github.com/vivarium-collective/spatio-flux-studies) | Spatio-temporal microbial simulations (diffusion + dFBA). |
| [viva-lumenoid](https://github.com/vivarium-collective/viva-lumenoid) | Collagen-IV basement-membrane networks. |
| [viva-biofilm](https://github.com/vivarium-collective/viva-biofilm) | Individual-based biofilm framework (Rust). |

## Immunology, disease & tumor

| Project | What it reproduces |
|---|---|
| [viva-tb-multiscale](https://github.com/vivarium-collective/viva-tb-multiscale) | May & Kirschner TB-granuloma models across scales. |
| [viva-iirabm](https://github.com/vivarium-collective/viva-iirabm) | The An & Cockrell IIRABM (systemic inflammation / sepsis). |
| [viva-tumor-tcell](https://github.com/vivarium-collective/viva-tumor-tcell) | A tumor-microenvironment T-cell agent-based model. |

## Metabolism, kinetics & bioprocess

| Project | What it is |
|---|---|
| [viva-ketchup](https://github.com/vivarium-collective/viva-ketchup) | KETCHUP kinetic-parameter estimation, wrapped as a process. |
| [viva-expressions-studies](https://github.com/vivarium-collective/viva-expressions-studies) | Expression-defined dynamics. |
| [viva-bioreactordesign](https://github.com/vivarium-collective/viva-bioreactordesign) · [studies](https://github.com/vivarium-collective/viva-bioreactordesign-studies) | BioReactorDesign (BiRD) bioreactor simulation. |

## Other engines & frontiers

| Project | What it is |
|---|---|
| [viva-genesis](https://github.com/vivarium-collective/viva-genesis) | Origins-of-life simulation campaigns. |
| [viva-munk](https://github.com/vivarium-collective/viva-munk) · [studies](https://github.com/vivarium-collective/viva-munk-studies) | A 2-D physics engine (pymunk) as a process. |
| [viva-compucell3d-studies](https://github.com/vivarium-collective/viva-compucell3d-studies) · [viva-chaste-studies](https://github.com/vivarium-collective/viva-chaste-studies) | Bridges to established cell-based engines (CompuCell3D, Chaste). |

## Showcases & the discovery engine

| Project | What it demonstrates |
|---|---|
| [viva-showcase](https://github.com/vivarium-collective/viva-showcase) | One investigation across many of the ecosystem's simulators. |
| [discovery-showcase](https://github.com/vivarium-collective/discovery-showcase) | The discovery engine driving example-led investigations. |
| [discovery-engine-investigations](https://github.com/vivarium-collective/discovery-engine-investigations) | Controlled scientific investigations run with the discovery engine. |

---

Looking for a simulator to *install into your own* workspace rather than a whole example repo?
See the [module catalog](../catalog.md). Want the source for every package? It's all at
[github.com/vivarium-collective](https://github.com/vivarium-collective).
