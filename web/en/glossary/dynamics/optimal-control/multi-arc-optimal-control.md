---
title: Multi-arc Optimal Control
description: An optimal control framework that splits a spacecraft trajectory into several arcs, each of which may use a different coordinate representation, and imposes corner (matching) conditions at the interfaces between arcs. Covers the Weierstrass-Erdmann corner conditions, interface matching functions, the implicit costate transformation proposed by Pozzi et al. (2025), which reduces the dimension of a multi-arc TPBVP to that of a single arc, and applications to cislunar low-thrust transfers between Gateway and the Earth or Moon. Also discusses the relation to single-arc optimal control, patch points, and defect constraints.
keywords: Multi-arc optimal control, Multi-arc Optimal Control, single-arc optimal control, corner conditions, Weierstrass-Erdmann, patch points, multi-arc trajectory optimization, implicit costate transformation, Gateway, low-thrust transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Multi-arc Optimal Control
  desc: Split a trajectory into arcs, join them with corner conditions, and reduce dimension via an implicit costate transformation.
  image: /logo.png
og:
  title: Multi-arc Optimal Control Explained | Cislunar Low-Thrust Transfers
  description: An optimal control framework that splits a spacecraft trajectory into several arcs, each of which may use a different coordinate representation, and imposes corner (matching) conditions at the interfaces between arcs. Covers the Weierstrass-Erdmann corner conditions, interface matching functions, the implicit costate transformation proposed by Pozzi et al. (2025), and applications to cislunar low-thrust transfers between Gateway and the Earth or Moon.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multi-arc Optimal Control Explained | Cislunar Low-Thrust Transfers
  description: An optimal control framework that splits a spacecraft trajectory into several arcs, each of which may use a different coordinate representation, and imposes corner (matching) conditions at the interfaces between arcs.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/multi-arc-optimal-control/
---

# Multi-arc Optimal Control

## Definition

Multi-arc optimal control extends the continuous-time optimal control problem to a trajectory composed of $N$ arcs: each arc $j$ may use a different state-coordinate representation, and adjacent arcs are joined at $N-1$ interfaces through matching (corner) conditions. Its single-arc counterpart treats the transfer as a single continuous IVP-to-TPBVP problem and uses one set of state coordinates throughout\cite{pozziOptimalLowthrustOrbit2025,bettsSurveyNumericalMethods1998}.

The motivation for splitting into multiple arcs is that a single state-coordinate set cannot efficiently describe the whole path, for example when transferring from the NRHO where Gateway resides to low Earth orbit (LEO): the trajectory must cross the Earth-Moon gravitational transition region, lunar-centered modified equinoctial elements (MEE) are singular near $e=1$, and Earth-centered MEE become ill-conditioned near the libration points. The multi-arc structure allows switching coordinates at interfaces, at the cost of introducing additional matching conditions\cite{conwaySpacecraftTrajectoryOptimization2010}.

## Mathematical Structure

For each arc $j\in\{1,\dots,N\}$, the state equation is

$$\dot{\boldsymbol{x}}^{(j)} = \boldsymbol{f}^{(j)}\!\left(\boldsymbol{x}^{(j)}, \boldsymbol{u}^{(j)}, \boldsymbol{p}, \tau\right),$$

with a shared auxiliary independent variable $\tau\in[0, t_f-t_0]$ (which may be integrated forward or backward), but each arc's $\boldsymbol{x}^{(j)}$ may be a different set of coordinates. At the interface time $\tau_j$ between arc $j$ and arc $j+1$, three types of conditions are imposed:

- A scalar transition function $\zeta_j(\boldsymbol{x}^{(j+1)}_{\text{ini}}, \boldsymbol{x}^{(j)}_{\text{fin}}, \tau_j)=0$ that marks the occurrence of the transition (for example, crossing a threshold in geocentric distance).
- A vector matching function $\boldsymbol{\chi}_j$ that maps the terminal state of the outgoing arc to the initial state of the incoming arc; it is usually an implicit nonlinear relation, not simple equality.
- A time-consistency equality constraint that links the duration of each arc to the overall time parameter $\boldsymbol{p}=[t_0, t_f]^T$.

Together with the dynamics of each arc, these conditions form an augmented TPBVP. The dimension of the system is $\sum_j n_j$ state variables plus interface multipliers.

## Corner Conditions and Costate Matching

For a smooth interior corner $\tau_j$, the first-order necessary conditions of the calculus of variations reduce to the [Weierstrass-Erdmann corner conditions](/en/glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/):

$$\boldsymbol{\lambda}^{(j)}(\tau_j^{-}) = \boldsymbol{\lambda}^{(j+1)}(\tau_j^{+}), \qquad H^{(j)}(\tau_j^{-}) = H^{(j+1)}(\tau_j^{+}),$$

that is, the costate and Hamiltonian (unified into the same coordinate representation) remain continuous at the interface. When the matching function $\boldsymbol{\chi}_j$ is implicit, costate continuity generalizes to $\boldsymbol{\lambda}^{(j)} = (\partial \boldsymbol{\chi}_j/\partial \boldsymbol{x}^{(j)}_{\text{fin}})^{-T} (\partial \boldsymbol{\chi}_j/\partial \boldsymbol{x}^{(j+1)}_{\text{ini}})^{T} \boldsymbol{\lambda}^{(j+1)}$ plus an interface multiplier term\cite{brysonAppliedOptimalControl1975}.

## Implicit Costate Transformation

When the matching functions between adjacent arcs form an invertible mapping, Pozzi et al. (2025) showed that the corner conditions can be solved sequentially, so that the costate of one arc can be recovered from the costate of the next arc through an analytical expression (the implicit costate transformation). The number of unknowns of the multi-arc TPBVP is then the same as that of a single-arc problem: the initial costate $\boldsymbol{\lambda}^{(1)}(t_0)$, the terminal time $t_f$, and a few parameters. This avoids the linear growth of unknowns with arc count in naive $N$-arc shooting implementations, and is the fundamental reason why indirect heuristic algorithms (particle swarm plus costate integration) remain solvable for low-thrust transfers between Gateway and the Earth-Moon system.

## Relation to Patch Points and Defect Constraints

Multi-arc optimal control belongs to the *theoretical* level. [Multiple shooting](/en/glossary/dynamics/numerical-methods/differential-correction/) plus [patch points](/en/glossary/dynamics/foundations/patch-point/) belongs to the *algorithmic* level:

- Patch points are the nodes at which inter-arc continuity is enforced by Newton-type iteration after discretization, and are part of the numerical method\cite{howell1987numerical}.
- Corner conditions are the necessary optimality conditions that must hold at the nodes when the trajectory is regarded as an extremum of a multi-arc variational problem, and are part of optimal control theory.
- In direct collocation, interior-node continuity appears in the NLP as [defect constraints](/en/glossary/dynamics/optimal-control/direct-collocation/) and does not involve costates explicitly.

In short: the same physical trajectory can be obtained by splitting in either way, but multi-arc optimal control carries analytical structure that multiple shooting ignores (costate matching and Hamiltonian continuity).

## Single-Arc vs. Multi-Arc Comparison

| Dimension | Single-arc optimal control | Multi-arc optimal control |
| :--- | :--- | :--- |
| State coordinates | One set throughout | One set per arc, switched at interfaces |
| Interface conditions | None | $\zeta_j, \boldsymbol{\chi}_j, \tau_j$ matching |
| Costate treatment | Standard TPBVP | Corner conditions; can be solved sequentially |
| Singularity handling | Ill-conditioned near $e=1$, $h=k=0$ | Each arc uses its own non-singular coordinates |
| Typical use | Two-body transfers, single resonance arcs | Multibody low thrust, cislunar crossings |

## Application: Cislunar Low-Thrust Transfers

Pozzi et al. (2025) modeled the bidirectional minimum-time low-thrust transfers from Gateway (NRHO) to LEO and to low lunar orbit (LLO) in a full-ephemeris model including solar, terrestrial, and lunar gravity: the Gateway-to-LLO leg lies in the perturbed two-body framework and is solved as a single-arc OC problem\cite{pozziOptimizationGuidanceControl2024}. The Gateway-to-LEO leg is jointly governed by two primary bodies and is formulated as a 5-arc multi-arc problem, of which 3 arcs have zero length (pure coordinate transformations) and the other 2 use Earth-centered and lunar-centered MEE respectively, meeting at the Earth-Moon boundary. Combined with the indirect heuristic algorithm (particle swarm plus costate integration), this framework yields complete bidirectional transfer solutions that match high-fidelity ephemeris dynamics and connect both the Earth and the Moon to Gateway.

## Practical Guidelines

- The number of arcs is determined by *where a single coordinate set fails*, not by "more arcs is more accurate." Splitting just for the sake of splitting only adds interface constraints.
- The sequential solvability of the implicit costate transformation is a special privilege of invertible matching mappings. When an interface is non-invertible (such as collision or impact), the full augmented TPBVP must be retained.
- In direct-method implementations, the multi-arc structure corresponds to multi-phase pseudospectral collocation, with inter-phase continuity constraints replacing corner conditions.

## Related Concepts

- [Constraints in Orbit Optimization](/en/glossary/dynamics/optimal-control/trajectory-constraints/)
- [Two-Point Boundary Value Problem (TPBVP)](/en/glossary/dynamics/numerical-methods/tpbvp/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Patch Point](/en/glossary/dynamics/foundations/patch-point/)
- [Weierstrass-Erdmann Corner Conditions](/en/glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/)
- [Defect Constraints](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Multi-arc Trajectory Optimization](/en/glossary/dynamics/optimal-control/multi-arc-trajectory-optimization/)
- [Costate Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)

## References

- Beolchi, A. C., Morselli, A., & Topputo, F. (2023). A multi-arc formulation for low-thrust orbit transfers in a high-fidelity multibody ephemeris model, citation entry to be added
