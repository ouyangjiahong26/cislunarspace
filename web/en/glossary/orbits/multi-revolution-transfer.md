---
title: Multi-Revolution Transfer
description: A transfer mode in which the transfer arc from the departure orbit to the target orbit makes more than one revolution around the central body or in the synodic frame; classified by thrust type into impulsive multi-revolution transfers and continuous low-thrust multi-revolution spiral transfers. Long-arc sensitivity means its computation relies on multiple shooting and differential correction.
keywords: Multi-Revolution Transfer, Multi-Revolution Spiral Transfer, multi-revolution halo orbit, multi-revolution near-rectilinear halo orbit, low-thrust spiral, orbit design
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Multi-Revolution Transfer
  desc: Cislunar transfer modes whose transfer arcs span multiple revolutions, including impulsive multi-revolution transfers and low-thrust multi-revolution spiral transfers.
  image: /logo.png
og:
  title: Multi-Revolution Transfer Explained | Term Definition
  description: A transfer mode in which the transfer arc from the departure orbit to the target orbit makes more than one revolution around the central body or in the synodic frame; classified by thrust type into impulsive multi-revolution transfers and continuous low-thrust multi-revolution spiral transfers. Long-arc sensitivity means its computation relies on multiple shooting and differential correction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multi-Revolution Transfer Explained | Term Definition
  description: A transfer mode in which the transfer arc from the departure orbit to the target orbit makes more than one revolution around the central body or in the synodic frame; classified by thrust type into impulsive multi-revolution transfers and continuous low-thrust multi-revolution spiral transfers. Long-arc sensitivity means its computation relies on multiple shooting and differential correction.
  image: /logo.png
permalink: /en/glossary/orbits/multi-revolution-transfer/
aliases:
  - 多圈转移
  - 多圈螺旋转移
  - Multi-Revolution Transfer
  - Multi-Revolution Spiral Transfer
  - 多圈转移轨道
  - Multi-Revolution Transfer Orbit
related:
  - ref: orbits/earth-escape-spiral
    relation: related
  - ref: orbits/low-thrust-orbit-transfer
    relation: related
  - ref: orbits/insertion-phase-angle
    relation: related
  - ref: orbits/orthogonal-plane-crossing-condition
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
---

# Multi-Revolution Transfer

## Definition

A Multi-Revolution Transfer is a transfer mode in which the transfer arc from the departure orbit to the target orbit makes more than one revolution around the central body or in the synodic frame. The transfer arc spans multiple revolutions; the phase of the insertion point and the per-revolution accumulation of energy, orbital plane, and periapsis altitude changes jointly determine the terminal state, so the revolution count is a design variable independent of the departure and arrival conditions.

Multi-revolution transfers fall into two categories by thrust form. Impulsive multi-revolution transfers perform multiple revolutions of unpowered coasting between two maneuvers. Continuous low-thrust multi-revolution spiral transfers slowly change the orbit with small thrust revolution by revolution, producing a spiral trajectory in the rotating frame. Both span multiple revolutions, but differ in dynamical mechanism, cost structure, and numerical treatment.

In the elliptic restricted three-body problem framework, periodic orbits are themselves multi-revolution orbits; periodic solutions of the circular problem cannot be carried over directly and require continuation in eccentricity, or solving the entire multi-revolution trajectory as a single arc \cite{neelakantanDesignMultirevolutionOrbits2021}. The two-impulse multi-revolution halo orbit transfer in the Earth-Moon system was proposed under this framework; lunar orbital eccentricity makes the primary separation vary from revolution to revolution, so the transfer arc is no longer a repeating Keplerian ellipse \cite{neelakantanTwoimpulseTransferMultirevolution2022}.

## Impulsive Multi-Revolution Transfers

Impulsive multi-revolution transfers usually consist of two maneuvers: a departure impulse and an insertion impulse. The departure impulse sends the spacecraft into a transfer arc spanning multiple revolutions; the spacecraft completes several revolutions of unpowered flight before reaching the target orbit region, then applies an insertion impulse to enter the target orbit. The number of revolutions of the transfer arc is determined by the ratio of flight time to orbital period; more revolutions mean stronger coupling between the departure window and the insertion point phase.

Unknowns of this transfer type include departure epoch, arrival epoch, revolution count, and insertion point state. As the revolution count increases, the sensitivity of the solution to the departure state rises, and shooting residuals are amplified at the terminal end. Multi-revolution orbit design can start from periodic solutions of the circular problem and continue in eccentricity, or hand the entire multi-revolution trajectory as a single arc to global optimization, avoiding the initial-guess dependence of continuation and segmentation \cite{neelakantanDesignMultirevolutionOrbits2021}.

The two-impulse multi-revolution halo orbit transfer in the Earth-Moon system combines two impulses with a multi-revolution coasting arc; the insertion point lies on the periodic solution of the multi-revolution halo orbit, and the terminal conditions include position, velocity, and periodicity conditions simultaneously \cite{neelakantanTwoimpulseTransferMultirevolution2022}. Multiple solution sets may exist for multi-revolution halo orbits at the same period, and the combination of departure epoch and revolution count must be screened between cost and flight time.

## Continuous Low-Thrust Multi-Revolution Spiral Transfers

Continuous low-thrust multi-revolution spiral transfers provide small thrust continuously from the engine; orbital radius or energy changes revolution by revolution, and the trajectory approximates a spiral in the rotating frame. When thrust is very low, the orbit remains nearly circular throughout the transfer; transfers between near-circular orbits can be estimated with the Edelbaum formula for velocity increment and transfer time, avoiding the computational cost of revolution-by-revolution numerical integration \cite{edelbaumPropulsionRequirementsControllable1961}.

The escape spiral starting from a near-Earth parking orbit is a typical example of this transfer type. Electric propulsion with an initial thrust-to-weight ratio of $3\times10^{-3}$ takes about 2.2 days to complete a 12-revolution spiral escape, with orbital radius increasing each revolution until escaping Earth's gravitational bound \cite{klueverOptimalLowthrustThreedimensional1995}. The angle between the thrust direction and the orbital plane determines how thrust components are allocated between energy change and inclination change; continuous thrust has no instantaneous velocity jump like an impulsive transfer, shifting the cost to a longer transfer time.

The revolution count of a low-thrust multi-revolution spiral is directly related to thrust acceleration and allowed transfer time. The smaller the thrust, the more revolutions are needed for the same energy change, and the more sensitive the trajectory is to accumulated perturbations and thrust-direction errors. Trajectory optimization often uses the multi-revolution spiral as an initial guess, then corrects the terminal state with a high-fidelity model.

## Numerical Computation and Design Constraints

The computational difficulty of multi-revolution transfers is long-arc sensitivity. The condition number of the state transition matrix grows with revolution count, and single shooting struggles to converge under ephemeris models. Multiple shooting splits the multi-revolution arc into several segments and simultaneously corrects states and times at patch points, keeping the condition number within an acceptable range \cite{liuNoteComputationMultirevolution2025}. For multi-revolution near-rectilinear halo orbits under ephemeris models, L1 members with perilune radius less than 12000 km or L2 members with period less than 8.8 days can be computed for at least 30 revolutions, with as few as 2 segments per revolution; patch points should avoid the lunar vicinity, and approaching it is allowed only when the number of segments increases \cite{liuNoteComputationMultirevolution2025}.

Design constraints also include the [insertion phase angle](/en/glossary/orbits/insertion-phase-angle/) and the [orthogonal plane-crossing condition](/en/glossary/orbits/orthogonal-plane-crossing-condition/). The insertion phase angle determines the position of the insertion point on the target orbit \cite{renFamiliesTransfersMoon2020}. The orthogonal plane-crossing condition requires the multi-revolution arc to cross the reference plane at a specified time and in a specified direction, fixing the terminal state to the periodic solution of the target orbit \cite{neelakantanTwoimpulseTransferMultirevolution2022}. Together they constrain the terminal geometry of the multi-revolution arc, while the revolution count determines how much phase is accumulated between departure and insertion.

## Conceptual Distinction

A multi-revolution transfer is not the same as a low-thrust spiral transfer. A low-thrust spiral is one implementation of a multi-revolution transfer; impulsive multi-revolution transfers also span multiple revolutions but do not maintain a near-circular orbit and do not require continuous thrust. Treating the two as synonyms confuses two independent dimensions: thrust form and transfer arc revolution count.

A multi-revolution transfer is also not the same as the multi-revolution Lambert problem. The multi-revolution Lambert problem is the mathematical solution of a boundary value problem branched by revolution count, giving a multi-revolution arc for two fixed points and a flight time. A multi-revolution transfer is a mission-design-level transfer mode that can choose impulsive or continuous thrust and must satisfy insertion phase and periodic-solution constraints. Multi-revolution Lambert solutions can serve as initial guesses for impulsive multi-revolution transfers.

Compared with single-revolution transfers, multi-revolution transfers add the discrete variable of revolution count. The same set of departure and arrival conditions may correspond to solutions with multiple revolution counts, each with different flight time, velocity increment, and sensitivity, which need to be evaluated one by one during scheme screening.

## Related Concepts

- [Earth Escape Spiral](/en/glossary/orbits/earth-escape-spiral/)
- [Low-Thrust Orbit Transfer](/en/glossary/orbits/low-thrust-orbit-transfer/)
- [Insertion Phase Angle](/en/glossary/orbits/insertion-phase-angle/)
- [Orthogonal Plane-Crossing Condition](/en/glossary/orbits/orthogonal-plane-crossing-condition/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
