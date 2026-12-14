---
tags:
  - concepts
  - investigate
---

# The discovery cycle

The computational spine answers *what runs*; the agentic spine answers *what reasons*. The
**discovery cycle** is the shape of that reasoning — a six-stage loop that turns a question
into graded evidence and then into the next question. It is the top-down "argument" reading
of [the stack](the-stack.md), and it is what the **discovery engine**
(`viva-discovery-engine`) computes.

Crucially, the cycle is **not a script an AI improvises**. The deterministic parts — grading
a run, scoring rigor, deciding a verdict, choosing what is missing — are plain Python in the
discovery engine. An agent (or you) supplies judgment where judgment is genuinely needed; the
engine supplies the structure, the gates, and the honesty rules everywhere else.

## The six stages

<div class="viva-grid" markdown>

<div class="viva-card part-investigate" markdown>
### 1 · Question
Frame the research question and load the cycle's inputs — the workspace's composites, prior
studies, findings, and open debts.
</div>

<div class="viva-card part-investigate" markdown>
### 2 · Hypothesize
Propose candidate mechanisms and the predictions that would distinguish them. This is the
*generation seam* — the one place an LLM is asked to be creative — fenced by the honesty
rules (no fabricated numbers; provided mechanisms only).
</div>

<div class="viva-card part-build" markdown>
### 3 · Model
Get the model that could answer the question: **reuse** an existing composite, **compose**
several simulators, or **build** a new process by wrapping a real tool. The computational
spine does the work.
</div>

<div class="viva-card part-build" markdown>
### 4 · Experiment
Design discriminating studies and run them: plan the candidate actions, author the arms and
the acceptance **tests**, seed the study, and execute the runs.
</div>

<div class="viva-card part-investigate" markdown>
### 5 · Evaluate
Grade each run against its tests, reconcile the evidence, and compare hypotheses. A
**report card** compiles a run into a signed margin per axis; the engine rolls those into a
**verdict** — *computed, not asserted*.
</div>

<div class="viva-card part-investigate" markdown>
### 6 · Synthesize
Roll the verdicts up into findings, decisions, and visualizations — and propose the next
studies. The cycle closes: synthesis surfaces the next question.
</div>

</div>

!!! note "Where the stages live in the object model"
    The stages are not new machinery — they are views of the objects you already know. A
    **Study** is one turn of Question→Experiment→Evaluate around a single composite; an
    **Investigation** is the Synthesize-driven DAG that wires studies into an argument;
    a **report card** is the Evaluate step made concrete; a **verdict** is its output. See
    [Studies](../investigate/studies.md) and [Investigations](../investigate/investigations.md).

## What the discovery engine computes

`viva-discovery-engine` (distribution `viva-discovery-engine`, imported as `discovery_engine`)
is the deterministic core of the cycle. It holds:

- **Run evaluation & verdicts** — grading a run's tests into a graded, signed result, and the
  study **status** that follows from it.
- **The rigor scorecard** — a code-computed readiness score across dimensions like
  threshold-provenance, discrimination, held-out generalization, and conservation.
- **The report linter** — catches overclaiming (a pin counted as an acceptance criterion, a
  verdict unsupported by its evidence) before a study is published.
- **The cycle projections** — the argument / knowledge / narrative views, and the frontier
  (the "next moves"), each tagged with the stage it belongs to.

Because it is a plain library below the AI layer, the Workbench imports it, and so can you —
no agent required to grade a run or read a verdict.

## The four services

Read across the cycle and four recurring roles appear — a useful vocabulary for how work is
divided:

| Service | Role | Stages it serves |
|---|---|---|
| **Reasoner** | proposes hypotheses, interprets findings | Hypothesize · Evaluate |
| **Strategist** | chooses what to run next, designs discriminating studies | Experiment · Synthesize |
| **Orchestrator** | runs the cycle, schedules the gated DAG | all |
| **Knowledge Base** | the workspace's typed documents — composites, studies, findings | all |

## The honesty rules

The cycle only produces *auditable* evidence because the generative stages are fenced:

- **No fabricated numbers** — a result value must come from a run, never from the model's
  prose.
- **Provided mechanisms only** — Hypothesize reasons over the mechanisms actually in the
  workspace, not invented ones.
- **Interpretation ≠ evidence** — an interpretation is recorded as such; only a graded run
  is evidence.
- **Computed, not asserted** — a verdict is the engine's output over the tests, not a claim
  an agent writes.

These are why a Vivarium investigation can be handed to a skeptical reader: every number
traces to a run, every verdict to its tests. See
[Rigor & evidence](../investigate/rigor-and-evidence.md).

??? info "Design vs shipped"
    The deterministic spine — evaluation, verdicts, status, the rigor scorecard, the report
    linter, and the stage-tagged frontier — ships today in `viva-discovery-engine`. The fully
    autonomous end-to-end loop (an agent walking all six stages unattended to a gate) is an
    active direction; the pieces are real and composable, and the engine runs the structure
    whether a human or an agent supplies the judgment.

---

**Next:** see the cycle made concrete in [Studies](../investigate/studies.md) and
[Investigations](../investigate/investigations.md), or how an agent drives it in
[Working with AI agents](../investigate/working-with-agents.md).
