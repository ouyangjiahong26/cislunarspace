---
title: Collision Avoidance Maneuver (CAM)
description: An orbital maneuver executed within a given warning time to reduce the probability of collision with another space object below a mission threshold. Covers trigger criteria, impulsive and low-thrust forms, optimization objectives, and dynamics and autonomy constraints in cislunar space.
keywords: collision avoidance maneuver, Collision Avoidance Maneuver, CAM, collision avoidance, conjunction assessment, collision probability, impulsive maneuver, low thrust, cislunar space
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-12-15
wechatShare:
  title: Collision Avoidance Maneuver (CAM)
  desc: An orbital maneuver executed after a conjunction warning to reduce collision probability, covering trigger criteria, impulsive and low-thrust forms, and cislunar constraints.
  image: /logo.png
og:
  title: Collision Avoidance Maneuver (CAM) Explained | Term Definition
  description: The definition of a collision avoidance maneuver (CAM), collision probability trigger criteria, impulsive and low-thrust optimization methods, and dynamics and autonomy constraints in cislunar space.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Collision Avoidance Maneuver (CAM) Explained | Term Definition
  description: The definition of a collision avoidance maneuver (CAM), collision probability trigger criteria, impulsive and low-thrust optimization methods, and dynamics and autonomy constraints in cislunar space.
  image: /logo.png
permalink: /en/glossary/navigation/collision-avoidance-maneuver/
aliases:
  - 碰撞规避机动
  - Collision Avoidance Maneuver
  - collision avoidance maneuver
  - CAM
  - 避碰机动
related:
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/ocbe
    relation: related
  - ref: navigation/u-ocbe
    relation: related
  - ref: navigation/relative-trajectory-following
    relation: related
  - ref: navigation/orbital-rendezvous
    relation: related
  - ref: observation/space-threat-assessment
    relation: related
  - ref: dynamics/foundations/penalty-coefficient
    relation: related
  - ref: dynamics/optimal-control/scp
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: dynamics/optimal-control/chance-constraint
    relation: related
---

# Collision Avoidance Maneuver (CAM)

## Definition

A collision avoidance maneuver (CAM) is an orbital maneuver executed by a spacecraft within a given warning time to reduce the probability of collision with another space object below a mission-defined threshold. It addresses short-term conjunctions with cataloged or tracked targets, and is decided and executed after a conjunction prediction flags a risk, in contrast to reducing collision risk through trajectory selection during orbit design\cite{liReviewSpaceobjectCollision2022,bucchioniFullySafeRendezvous2022}.

This definition contains three elements: assessment of collision probability, the constraint of warning time, and an executable orbital maneuver. Without probability assessment, one cannot distinguish when a maneuver is needed from when continued tracking suffices. Without a warning-time constraint, the maneuver could be arbitrarily slow and lose engineering meaning. Without an executable maneuver, risk assessment cannot be translated into action.

## Trigger and Decision Process

An avoidance is driven by conjunction assessment, following the chain of catalog tracking, conjunction prediction, collision probability calculation, threshold comparison, maneuver design and execution, and effect confirmation.

Collision probability is the core criterion\cite{chanSpacecraftCollisionProbability2008}. Let the distribution density of relative position error within the conjunction window be $p(\delta\boldsymbol{r})$, and let the sum of the equivalent radii of the two targets be $R$. The probability that the relative position falls within the combined sphere is

$$P_c=\int_{\lVert\delta\boldsymbol{r}\rVert\le R}p(\delta\boldsymbol{r})\,\mathrm{d}V$$

In engineering practice, the short-term conjunction approximation is commonly used: relative motion is linearized and $P_c$ is computed under a Gaussian distribution, then checked with Monte Carlo simulation or approximate methods\cite{liReviewSpaceobjectCollision2022,vittaldevSpaceObjectCollision2017}.

The threshold is set by the mission operator according to risk acceptance criteria. When $P_c$ exceeds the threshold, maneuver assessment is triggered; when it is below, tracking continues. The threshold is not a fixed constant; it varies with target value, catalog accuracy, and available velocity increment, and the conjunction risk assessment paradigm itself involves multiple trade-offs\cite{hejdukSatelliteConjunctionProbability2020}. Miss distance and collision probability are related, but their risk meanings differ; formation collision risk analysis discusses the correspondence between the two metrics\cite{garzonRelatingCollisionProbability2021}.

The assessment result gives the maneuver window and the required velocity increment, and the operator selects the execution time within the window. After execution, the trajectory must be re-predicted to confirm that the collision probability has fallen below the threshold and to check whether the maneuver itself introduces a new conjunction.

## Maneuver Forms and Optimization

Avoidance maneuvers are divided into impulsive and finite-thrust categories by thrust form. The impulsive model simplifies the maneuver to an instantaneous velocity increment and suits cases with a long warning time where the thrust duration is negligible relative to the requirement. The finite-thrust model handles thrust arcs, on/off switching, and direction constraints, and suits low-thrust spacecraft or cases where the warning time is too short for an impulse approximation.

Impulsive avoidance targeting minimum fuel is an optimal control problem with terminal miss-distance constraints. Bombardelli and Hernando-Ayuso provide a method for solving optimal impulsive avoidance in low Earth orbit\cite{bombardelliOptimalImpulsiveCollision2015}. Armellin models short-term conjunction avoidance as a multi-impulse sequence solved through a series of convex optimization problems without presetting thrust arc structure or thrust direction; a single problem solves in under 1 s, making it suitable for onboard computation\cite{armellinCollisionAvoidanceManeuver2021}. The multi-impulse form covers both the pure impulsive case and approximations of finite-thrust arcs.

Low-thrust avoidance treats thrust magnitude and direction as continuous control variables. De Vittori et al. study optimization methods for low-thrust avoidance\cite{devittoriLowthrustCollisionAvoidance2022}, Salemme et al. provide an optimization framework for continuous-thrust avoidance\cite{salemmeContinuousthrustCollisionAvoidance2020}, and Ströbel and Stoll give an analytical assessment of short-duration low-thrust avoidance\cite{strobelAnalyticalAssessmentShortduration2024}. In metrics that consider both fuel and collision probability, the penalty coefficient balances the two weights: a larger coefficient favors safety more, at the cost of more fuel, see [Penalty Coefficient](/en/glossary/dynamics/foundations/penalty-coefficient/). Reiter and Spencer treat mission performance requirements as constraints and discuss feasible solutions for rapid avoidance\cite{reiterSolutionsRapidCollisionavoidance2018}.

A common difficulty of optimization models is that collision probability is nonconvex and nonlinear in the state, so placing it directly as a path constraint makes the problem hard to solve. The engineering approach converts probability constraints into miss-distance or keep-out-zone constraints and approaches them iteratively with successive convexification, see [Successive Convex Programming](/en/glossary/dynamics/optimal-control/scp/).

## Characteristics in Cislunar Space

Avoidance in cislunar space differs from low Earth orbit in three respects.

Dynamics are dominated by three-body gravitation. Relative motion can no longer be described by the Clohessy-Wiltshire equations and safety ellipses; maneuver effects must be evaluated in the circular restricted three-body problem or high-fidelity ephemeris models. Tu et al. solve optimal control for low-thrust avoidance under the CRTBP\cite{tuOptimalControlLowthrust2025}. De Maria et al. conduct a prospective study of conjunction and avoidance near Earth-Moon L1 for near-rectilinear halo orbits, evaluating both impulsive and low-thrust maneuvers within the same dynamical framework\cite{demariaNumericallyEfficientImpulsive2023}.

Active avoidance and passive safety must be coordinated in close-range conjunctions. The long-range phase relies on passive-safe parking point allocation, while the close-range phase relies on active avoidance to ensure safety when a fault occurs; this division of labor is fully designed in a conjunction strategy near lunar L2\cite{bucchioniFullySafeRendezvous2022}.

Autonomy requirements are higher. If an avoidance plan is to shorten the time from warning to execution, the solution must be computed onboard; the multi-impulse convex optimization method emphasizes polynomial-time, sub-second solving, one motivation being onboard computation\cite{armellinCollisionAvoidanceManeuver2021}.

## Distinction from Related Concepts

Active versus passive. A collision avoidance maneuver is an active safety means, depending on decision and firing after fault detection or conjunction warning. Passive safety is the open-loop property that a trajectory does not enter the forbidden set even after a planned maneuver fails, and depends on no post-fault action, see [Passive Safety](/en/glossary/navigation/passive-safety/). The two are complementary: the long-range phase relies mainly on passive safety, and the close-range phase superimposes active avoidance on passive safety.

Estimation versus decision. The optimal control estimator and unscented optimal control estimator handle unmodeled dynamics and maneuver detection, providing state updates and maneuver identification for the avoidance process; they do not themselves generate avoidance commands, see [Optimal Control-Based Estimator (OCBE)](/en/glossary/navigation/ocbe/) and [Unscented Optimal Control-Based Estimator (U-OCBE)](/en/glossary/navigation/u-ocbe/).

Stationkeeping versus avoidance. [Stationkeeping](/en/glossary/orbits/stationkeeping/) compensates perturbations periodically to maintain the nominal orbit. Avoidance addresses sudden conjunction risk to reduce collision probability below a threshold. An avoidance may temporarily depart from the nominal orbit, after which a separate recovery maneuver is needed.

Formation keeping versus avoidance. Formation-keeping algorithms such as relative trajectory following correct deviations from the nominal relative trajectory, whereas avoidance addresses collision risk with a third object; the constraints originate from different sources, see [Relative Trajectory Following](/en/glossary/navigation/relative-trajectory-following/).

## Related Concepts

- [Passive Safety](/en/glossary/navigation/passive-safety/)
- [Optimal Control-Based Estimator (OCBE)](/en/glossary/navigation/ocbe/)
- [Unscented Optimal Control-Based Estimator (U-OCBE)](/en/glossary/navigation/u-ocbe/)
- [Relative Trajectory Following](/en/glossary/navigation/relative-trajectory-following/)
- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [Space Threat Assessment](/en/glossary/observation/space-threat-assessment/)
- [Penalty Coefficient](/en/glossary/dynamics/foundations/penalty-coefficient/)
- [Successive Convex Programming](/en/glossary/dynamics/optimal-control/scp/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Chance Constraint](/en/glossary/dynamics/optimal-control/chance-constraint/)
