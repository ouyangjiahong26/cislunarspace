---
title: Trajectory Constraints
description: 'A unified framework for constraints in spacecraft trajectory optimization problems: terminal/boundary constraints, path constraints, state constraints, and event/phase constraints; their mathematical structure, typical forms in cislunar missions (eclipse avoidance, multi-revolution Lambert boundaries, Howell-Kakoi inter-system transfer phase constraints), and numerical treatment techniques such as constraint relaxation and smoothing. State constraints trigger costate jumps in indirect methods and are handled through defect constraints and active sets in direct methods.'
keywords: trajectory constraints, trajectory constraints, terminal constraints, boundary constraints, path constraints, state constraints, event constraints, eclipse avoidance, constraint relaxation, multi-revolution Lambert, optimal control, cislunar transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Trajectory Constraints
  desc: Mathematical structure of the four constraint classes (terminal/path/state/event) and typical cislunar examples.
  image: /logo.png
og:
  title: Trajectory Constraints Explained | Transfer Orbit Design
  description: 'A unified framework for constraints in spacecraft trajectory optimization problems: terminal/boundary constraints, path constraints, state constraints, and event/phase constraints; their mathematical structure, typical forms in cislunar missions (eclipse avoidance, multi-revolution Lambert boundaries, Howell-Kakoi inter-system transfer phase constraints), and numerical treatment techniques such as constraint relaxation and smoothing.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Trajectory Constraints Explained | Transfer Orbit Design
  description: Mathematical structure of the four constraint classes (terminal/boundary, path, state, event) and typical cislunar examples in spacecraft trajectory optimization.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/trajectory-constraints/
related:
  - ref: dynamics/optimal-control/isoperimetric-reformulation
    relation: related
---

# Trajectory Constraints

## Definition

Trajectory constraints are all additional restrictions that a trajectory must satisfy in a spacecraft trajectory optimization problem, apart from the dynamical equations themselves. They translate abstract engineering requirements into mathematical conditions: when the spacecraft must arrive where, what it must avoid along the way, and which state or control boundaries cannot be exceeded. A trajectory that simultaneously satisfies the dynamics and all constraints is called a *feasible solution*. The task of an optimization algorithm is to minimize the performance index over the set of feasible solutions\cite{bettsSurveyNumericalMethods1998,conwaySpacecraftTrajectoryOptimization2010}.

By where and how they act, constraints fall into four categories:

- Terminal/boundary constraints: acting at the initial or terminal time of an arc, such as rendezvous, orbit insertion, or interception conditions.
- Path constraints: inequalities that must hold at every instant throughout an arc, such as eclipse avoidance, heat flux, or thrust magnitude upper bounds.
- State constraints: path constraints involving only state quantities and no control quantities, such as a minimum altitude or maximum flight distance. They trigger costate jumps in indirect methods.
- Event/phase constraints: acting at specific instants within an arc or on variables linked across arcs, such as phase angle matching at the interface of an inter-system transfer.

Inter-arc continuity conditions at patch points are often expressed as *defect constraints* in direct collocation, see [Defect Constraints](/en/glossary/dynamics/optimal-control/direct-collocation/). For the theoretical framework of inter-arc matching, see [Multi-Arc Optimal Control](/en/glossary/dynamics/optimal-control/multi-arc-optimal-control/).

## Mathematical Structure

Standard form of a single-arc optimal control problem with all four constraint classes:

$$\min_{\boldsymbol{u}(\cdot),\,t_f} J = \Phi[\boldsymbol{x}(t_0),\boldsymbol{x}(t_f),t_f] + \int_{t_0}^{t_f} L\,\mathrm{d}t,$$

subject to

$$\dot{\boldsymbol{x}} = \boldsymbol{f}(\boldsymbol{x},\boldsymbol{u},t),$$

$$\boldsymbol{\psi}[\boldsymbol{x}(t_0),\boldsymbol{x}(t_f),t_f] = \boldsymbol{0} \quad \text{(terminal/boundary)},$$

$$\boldsymbol{g}_l \leq \boldsymbol{g}[\boldsymbol{x}(t),\boldsymbol{u}(t),t] \leq \boldsymbol{g}_u \quad \text{(path)},$$

$$\boldsymbol{x}_l \leq \boldsymbol{x}(t) \leq \boldsymbol{x}_u \quad \text{(simple state bounds)}.$$

Setting $g_l = g_u$ for a component degenerates it into an equality constraint. Betts also distinguishes *integral functions* $\int q\,\mathrm{d}t$, used to constrain accumulated quantities (such as cumulative eclipse duration).

In indirect methods, terminal constraints couple to the costate through the multiplier $\boldsymbol{\nu}$: $\boldsymbol{\lambda}(t_f) = \partial\Phi/\partial\boldsymbol{x}(t_f) + (\partial\boldsymbol{\psi}/\partial\boldsymbol{x}(t_f))^{T}\boldsymbol{\nu}$, which together with the unknown $\boldsymbol{\lambda}(t_0)$ forms a [two-point boundary value problem](/en/glossary/dynamics/numerical-methods/tpbvp/).

## State Constraints and Costate Jumps

When a pure state inequality $S(\boldsymbol{x})\leq 0$ is active on an interval $[t_1,t_2]$ (called a *boundary arc*), standard first-order necessary conditions require a nonnegative multiplier $\eta(t)\geq 0$ (nonzero only on the boundary arc). The costate satisfies a [jump condition](/en/glossary/dynamics/optimal-control/indirect-methods/) at the entry/exit instants $t_i$ of the boundary arc:

$$\boldsymbol{\lambda}(t_i^{+}) = \boldsymbol{\lambda}(t_i^{-}) - \eta(t_i)\,\nabla S[\boldsymbol{x}(t_i)].$$

For a $p$-th order state constraint (that is, $S$ must be differentiated $p$ times with respect to time before $\boldsymbol{u}$ appears explicitly), the jump appears in $\boldsymbol{\lambda}^{(p-1)}$ rather than in $\boldsymbol{\lambda}$ itself. This nonsmoothness is the root of the difficulty indirect methods face with active state constraints. Direct methods absorb it implicitly through the NLP active-set mechanism, with far less impact on the algorithm; the 2022 analysis by You and Dai supports this conclusion\cite{You2022}.

## Typical Examples in Cislunar Space

### Terminal: Multi-Revolution Lambert Boundary

In addition to fixed $\boldsymbol{r}_0$, $\boldsymbol{r}_f$, and flight time $T$, the multi-revolution Lambert problem adds the number of revolutions $N$. Duan et al.\cite{duanAdaptivePolynomialChaos2025} showed that orbital dynamical boundary constraints reshape the distribution of admissible solution manifolds with $N$: as $N$ increases, more and more $(\boldsymbol{r}_0,\boldsymbol{r}_f,T)$ samples have no feasible solution at that revolution number, and the fraction of feasible single-revolution solutions decreases monotonically with $N$. The reason is geometric: for a fixed transfer angle, wrapping more revolutions squeezes the semimajor axis into an increasingly narrow range. This phenomenon must be explicitly modeled when choosing initial guesses for the [shooting method](/en/glossary/dynamics/numerical-methods/differential-correction/) or building surrogate models for the uncertain Lambert problem.

### Path: Eclipse Avoidance

Solar electric propulsion missions cannot thrust (or can only thrust at reduced capability) inside the umbra/penumbra cone of the occulting body. Sowell & Taheri\cite{sowellEclipseconsciousLowthrustTrajectory2024} express this constraint as a smooth thrust-acceleration cutoff factor

$$\boldsymbol{\Delta}_{\text{prop}} = \frac{T_{\max}}{m}\,\delta\,\bar{\delta}_e\,\hat{\boldsymbol{\alpha}}, \quad \bar{\delta}_e = \tfrac{1}{2}\left[1 + \tanh(S_e/\rho_e)\right],$$

where $S_e = a_D - a_{RS} - a_{RB}$ is an eclipse switching function constructed from the apparent angular radii and angular separation of the Sun and the occulting body, and $\rho_e$ controls smoothness. Embedding $\bar{\delta}_e\in[0,1]$ directly into the dynamics avoids explicitly modeling the eclipse entry/exit times in a multi-segment collocation transcription, at the cost of one extra parameter $\rho_e$ that trades smoothness against event localization accuracy. The same construct can be extended to *constrain cumulative eclipse duration* by simply adding $\int (1-\bar{\delta}_e)\,\mathrm{d}t$ to the performance index.

### Event: Time/Phase Constraints for Inter-System Transfers

Transfers between the Sun-Earth and Earth-Moon CR3BP systems are geometrically located by intersections of unstable/stable manifold tubes on a Poincaré section. In an ephemeris model, these intersections exist only at specific lunar phase orientations. Howell & Kakoi\cite{howellTransfersEarthMoon2006} parameterize the orientation of the Earth-Moon rotating frame relative to the Sun-Earth rotating frame using the 3-1-3 Euler angle sequence $(\alpha, i, \beta)$ (with $i\approx 5^{\circ}$ fixed), together with the Poincaré section azimuth $\psi$, reducing the time constraint to a choice of $(\alpha, \beta, \psi)$: these three angles are fitted linearly or quadratically to the transfer epoch. Jointly adjusting $\alpha$ and $\beta$ (increasing $\alpha$ while decreasing $\beta$ by the same amount) can shift the epoch while keeping the intersection position unchanged, providing a cheap means of scanning the lunation window for low-cost transfers.

## Numerical Treatment Techniques

- Direct transcription: translate each constraint into NLP rows: defect equations at each collocation point (see [Defect Constraints](/en/glossary/dynamics/optimal-control/direct-collocation/)), plus path constraint evaluations at nodes/midpoints. Sparse SQP/IP solvers (SNOPT, IPOPT) can handle constraint counts of $10^4$–$10^6$.

- Soft constraints / relaxation: replace the hard equality $\boldsymbol{X}_P = \boldsymbol{X}_Q$ (for example, exact intersection of a perturbed manifold with the target orbit Poincaré section in 4D space) with a closest-point search $\min\|\boldsymbol{X}_P - \boldsymbol{X}_Q\|$ plus Lambert arc patching. Qiao Chenyuan and Yang Leping\cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024} apply this method to an Earth-Moon $L_1$ Halo-to-GEO transfer: section intersection in 4D is *overconstrained*, and the optimizer has no solution. After relaxing it into a Lambert $\Delta V$ term in the objective, the problem becomes a parametric continuous search. Relaxation preserves feasibility (every Lambert bridge is a valid transfer), at the cost of letting $\Delta V$ absorb the geometric mismatch.

- Smoothing (hyperbolic tangent / CSC): regularize piecewise-defined constraints (eclipse on/off switching, bang-bang control) to keep indirect integrators and NLP Jacobians smooth. When used with Pontryagin's maximum principle, this commonly yields [composite smooth control](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/).

- Augmented Lagrangian / penalty functions: move active inequality constraints into the objective function, see [Augmented Lagrangian Method](/en/glossary/dynamics/optimal-control/augmented-lagrangian-method/).

## Application Notes

- Terminal constraints dominate the structure of the [shooting method](/en/glossary/dynamics/numerical-methods/differential-correction/) Jacobian. Tighter terminal boxes narrow the convergence domain.
- Frequent switching of active path-constraint states (such as eclipse on a low-thrust spiral) is the main driver of mesh refinement in pseudospectral methods.
- Inter-segment linkage constraints in the many-body problem are the bridge leading readers to the theory of [Multi-Arc Optimal Control](/en/glossary/dynamics/optimal-control/multi-arc-optimal-control/).

## Related Concepts

- [Two-Point Boundary Value Problem (TPBVP)](/en/glossary/dynamics/numerical-methods/tpbvp/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Multi-Arc Optimal Control](/en/glossary/dynamics/optimal-control/multi-arc-optimal-control/)
- [Defect Constraints](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Jump Conditions](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Direct Collocation Method](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Augmented Lagrangian Method](/en/glossary/dynamics/optimal-control/augmented-lagrangian-method/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Low-Energy Transfer](/en/glossary/dynamics/libration-point-orbits/low-energy-transfer/)
- [Three-Body Lambert Problem](/en/glossary/dynamics/libration-point-orbits/three-body-lambert-problem/)
- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Chance Constraint](/en/glossary/dynamics/optimal-control/chance-constraint/)
- [Isoperimetric Reformulation](/en/glossary/dynamics/optimal-control/isoperimetric-reformulation/)
