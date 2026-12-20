---
title: Forced Coast
description: "A modeling technique in missed-thrust analysis: at a specified epoch on the reference trajectory, the planned thrust is replaced by a coast of fixed duration to simulate a missed-thrust event. The epoch and duration are specified by the analyst and do not come from optimality conditions."
keywords: forced coast, Forced Coast, coast arc, missed thrust, missed thrust event, low-thrust trajectory, spiral transfer, NRHO, Gateway
aliases:
  - Forced Coast
  - forced coast
  - forced-coast
author: 天疆说
date: 2026-11-27
lastUpdated: 2026-11-27
wechatShare:
  title: Forced Coast Explained
  desc: A coast of fixed duration replaces thrust at a specified epoch to simulate a missed-thrust event.
  image: /logo.png
og:
  title: Forced Coast Explained | Term Definition
  description: "A modeling technique in missed-thrust analysis: at a specified epoch on the reference trajectory, the planned thrust is replaced by a coast of fixed duration to simulate a missed-thrust event."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Forced Coast Explained | Term Definition
  description: At a specified epoch, a coast of fixed duration replaces thrust to simulate a missed-thrust event.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/forced-coast/
related:
  - ref: fundamentals/coast-arc
    relation: related
  - ref: orbits/low-thrust-orbit-transfer
    relation: related
  - ref: orbits/missed-thrust-event
    relation: related
---

# Forced Coast

## Definition

Forced coast is a modeling technique in missed-thrust analysis of low-thrust trajectories: at a specified epoch on the reference trajectory, the originally planned thrust is replaced by a coast of fixed duration, using this artificial shutdown to simulate a missed-thrust event\cite{karnMissedThrustFramework2026,mccartyMissedThrustAnalysis2021}. The interruption epoch and duration are inputs to the analysis; the engine does not operate during the coast segment, and the spacecraft is subject only to gravity.

The position and length of a forced coast do not come from optimality conditions. It parameterizes the interruption event so that the same reference trajectory can be evaluated one combination at a time under different epochs and durations.

## Difference from Coast Arc

A [coast arc](/en/glossary/fundamentals/coast-arc/) is a free-flight segment in a trajectory during which the engine is off. In low-thrust optimal trajectories, the position and length of a coast arc are determined by switching functions and optimality conditions and are the result of optimization. A forced coast is the opposite: it is an input to the analysis, fixed by the analyst at a given epoch and forced to last a given time.

Both appear on the trajectory as the same thrust-free interval and are physically indistinguishable; they differ in origin and purpose. The former describes the structure of an optimal trajectory, while the latter constructs an interrupted trajectory to answer whether the target can still be reached after the interruption.

## Use in Missed-Thrust Analysis

A missed-thrust event means that a planned thrust arc is not executed at all or is terminated early, causing the spacecraft to deviate from the reference trajectory. Once an interruption is represented by a forced coast, comparing the state deviation between the interrupted and reference trajectories over the remaining flight, as well as the velocity increment and propellant required to reach the target orbit, gives the cost of that interruption.

Scanning forced coasts over epoch and duration gives the distribution of interruption impact as a function of occurrence time. The earlier the interruption occurs, the longer the remaining flight time, the more opportunities for correction, and the longer the deviation accrues; the impact must be evaluated for the specific trajectory\cite{mccartyMissedThrustAnalysis2021}.

Karn and Wentzel-Long 2026 incorporated this type of analysis into end-to-end optimization. The study concerns the Lunar Transit transfer that delivers the initial capability of the Lunar Gateway from medium Earth orbit (MEO) to near-rectilinear halo orbit (NRHO); the entire low-thrust spiral is designed in three segments, each using its own dynamical environment and mission objective. The framework completes end-to-end optimization of the multi-revolution spiral while keeping interruption events analyzable, and uses large-scale interruption analysis to test the robustness of the entire transfer over all candidate launch dates\cite{karnMissedThrustFramework2026}.

## Difference from Operational-Constraint Coasting

Operational constraints can also require shutdown over specified intervals, for example ground-station visibility, thermal control, and power limits; such trajectories are often solved under duty-cycle constraints. Both forced coasting and operational-constraint coasting fix a thrust-free interval at specified times, and the same interval-constraint method can be reused. They differ in purpose and evaluation metrics. Operational-constraint coasting is part of normal mission execution and focuses on mission feasibility and propellant. Forced coasting represents a failure and focuses on deviation extent and recovery capability.

## Engineering Significance

Thrust arcs of low-thrust spiral transfers can last months, and the energy loss caused by a missed thrust is difficult to make up with the remaining arc. The interruption-impact distribution obtained with forced coasts can be used to determine reliability requirements for the propulsion system, reserve recovery margins during trajectory design, and support launch window selection\cite{karnMissedThrustFramework2026}.

## Terminology Distinction

- Coast arc: a zero-thrust arc in an optimal trajectory determined by the switching law; it is a result of optimization. A forced coast is a zero-thrust arc specified by the analyst; it is an input to analysis.
- [Missed Thrust Event](/en/glossary/orbits/missed-thrust-event/): a thrust that is actually not executed or is terminated early. A forced coast is its deterministic model in analysis, with one event corresponding to one forced coast.
- Operational-constraint coasting: coasting arranged to satisfy operational conditions such as visibility and thermal control; it is part of normal mission operations.
- Stochastic interruption: interruption epoch and duration sampled from probability distributions for statistical evaluation. A forced coast gives the result of a single deterministic event.

## Related Concepts

- [Coast Arc](/en/glossary/fundamentals/coast-arc/)
- [Low-thrust Orbit Transfer](/en/glossary/orbits/low-thrust-orbit-transfer/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Lunar Gateway](/en/glossary/programs/lunar-gateway/)
- [Missed Thrust Event](/en/glossary/orbits/missed-thrust-event/)
