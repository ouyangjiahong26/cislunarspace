---
title: Station-Keeping Point
description: A fixed point on a periodic orbit where station-keeping maneuvers are executed each period. On a resonant DRO it is taken as the same state each period, serving as both the execution location of the correction maneuver and the target state for the next period; the selection criterion is the convergence criterion of the perturbed trajectory after one resonant period.
keywords: station-keeping point, station keeping point, stationkeeping point, SK point, orbit station-keeping, orbit maintenance, DRO
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-11-05
wechatShare:
  title: Station-Keeping Point
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Station-Keeping Point Explained | Term Definition
  description: A fixed point on a periodic orbit where station-keeping maneuvers are executed each period, serving as both the correction location and the next-period target state, selected point by point according to an error convergence criterion.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Station-Keeping Point Explained | Term Definition
  description: A fixed point on a periodic orbit where station-keeping maneuvers are executed each period, serving as both the correction location and the next-period target state, selected point by point according to an error convergence criterion.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/station-keeping-point/
aliases:
  - Station-Keeping Point
  - station-keeping point
  - station keeping point
  - stationkeeping point
  - SK point
  - station-keeping maneuver point
related:
  - ref: dynamics/relative-guidance-control/station-keeping
    relation: broader
  - ref: dynamics/foundations/target-point-strategy
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: dynamics/libration-point-orbits/lyapunov-exponent
    relation: related
  - ref: navigation/predictor-corrector-guidance
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-modal-method
    relation: related
  - ref: dynamics/foundations/x-z-plane-crossing-target
    relation: related
  - ref: orbits/tcm
    relation: related
---

# Station-Keeping Point

## Definition

A station-keeping point is a fixed point on a periodic orbit at which station-keeping control is executed periodically. For periodic orbits such as DROs, station-keeping control is executed periodically at this point to keep the spacecraft moving along the nominal orbit \cite{huangRobustIntelligentGuidance2026}. On a resonant DRO, the station-keeping point is taken as the same state of the spacecraft in each period and must be a point that converges for that orbit, meaning that after accounting for position and velocity errors caused by navigation and control, the perturbed trajectory still returns to the nominal orbit after one resonant period \cite{huangRobustIntelligentGuidance2026}. In other words, a robust station-keeping point is the position with the smallest drift after evolving for one period.

A station-keeping point plays two roles at once. It is the execution location of the correction maneuver, and before the maneuver the spacecraft drifts naturally to that point. It is also the target state for the next period, and the maneuver magnitude is optimized to bring the terminal state to that point. The original paper expresses the two roles at the same point and does not define a separate term for a target point or maneuver point \cite{huangRobustIntelligentGuidance2026}.

The Chinese name is the translation used on this site. The original writes Station-Keeping Point and abbreviates it as SK point throughout the text, with no spaced form, and Chinese literature found in searches has no established corresponding term. There is another usage of the same name in the rendezvous context, discussed below.

## Role in the Guidance Loop

In the outer loop of the dual-loop guidance framework, navigation and control errors are handled by the station-keeping point. When the spacecraft approaches the station-keeping point, the outer loop predicts the trajectory of the next period according to the dynamical uncertainty given by the inner loop, then optimizes the trajectory correction maneuver so that the terminal state error at the next station-keeping point falls within an acceptable range \cite{huangRobustIntelligentGuidance2026}. One correction maneuver is executed at each station-keeping point.

When planning multiple correction maneuvers, one of them must fall on the station-keeping point, and the remaining maneuvers are optimized separately according to the relation between the initial state and the target station-keeping point \cite{huangRobustIntelligentGuidance2026}. This rule distinguishes the station-keeping point from corrections made at arbitrarily chosen times. The station-keeping point is the timing reference of the closed loop; executing a correction away from it loses the meaning of a periodic target.

## Why Screen Point by Point

Under the elliptic restricted three-body problem, the arcs of different revolutions of a resonant DRO do not coincide, unlike the coincident revolutions of a DRO in the circular restricted three-body problem, so trajectory correction efficiency varies from revolution to revolution. Therefore station-keeping points must be sought on all arcs of the resonant DRO, not at a single point on one revolution \cite{huangRobustIntelligentGuidance2026}. Point-by-point screening is a necessary consequence of this arc structure, not an algorithmic preference.

## Selection Criterion

The criterion uses a Lyapunov exponent, measuring the amplification or contraction of the initial position error and initial velocity error after one resonant period. The position term is defined by Eq. (14) of the original paper, and the velocity term by Eq. (19) after equivalent conversion; the forms of the two terms are given in [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/). The criterion is that the signs of all terms are negative, in which case the perturbed trajectory converges to the nominal orbit after one resonant period and the node is a robust station-keeping point. If any sign is positive, that initial state diverges and cannot be used as a station-keeping point \cite{huangRobustIntelligentGuidance2026}.

When computing from velocity errors, setting the initial position error to zero makes the expression of the position term singular. The original paper therefore constructs an equivalent error method: first solve two sets of Jacobian matrices for position and velocity, then convert velocity errors into equivalent initial position errors:

$$
\mathbf{M}_{R2V}=\mathbf{J}_{\delta R}^{-1}\mathbf{J}_{\delta V},\qquad
\delta\mathbf{R}_V=\mathbf{M}_{R2V}\,\delta\mathbf{V}
$$

After conversion, the velocity term is computed in the same form as the position term \cite{huangRobustIntelligentGuidance2026}. The purpose of this step is to bring both types of error into the same convergence criterion rather than judge them separately and superimpose them.

## Example: Station-Keeping Point Segment of a 2:1 Resonant DRO

The example uses a 2:1 resonant DRO, divided into 10 000 nodes at equal intervals over the resonant period; each node is taken as an initial value and propagated for one resonant period to compute the index, with the equivalent transformation matrix updated with the node initial value \cite{huangRobustIntelligentGuidance2026}.

The result is not a single point but a continuous interval. Table 2 of the original paper gives a phase interval of 6.4499 to 12.9399 deg, corresponding to days 20.1166 to 20.3060, with a duration of 0.1893 days, i.e. 16 359.3055 s \cite{huangRobustIntelligentGuidance2026}. The original paper therefore calls this object a station-keeping point segment. The engineering meaning is that the maneuver time has a window of about 4.5 hours rather than an instantaneous moment.

The location of the station-keeping point segment has one further practical conclusion. This segment lies on the lunar far side but, by triangle geometry, is not occluded by the Moon, and the original paper therefore judges it usable in actual missions \cite{huangRobustIntelligentGuidance2026}.

Convergence is verified by Monte Carlo. Navigation errors are taken as 10 km in position and 10 mm/s in velocity, and control errors as 1.7 mm/s in post-maneuver velocity, the latter converted from a 1% thrust magnitude error and a 1 deg thrust direction error, giving a combined equivalent error of about 145.642 km. The terminal position error of 10 000 simulations falls between 0 and 120 km, smaller than the initial combined error, and the initial error envelope covers the terminal error envelope \cite{huangRobustIntelligentGuidance2026}.

## Difference from the Target Point Strategy

The [Target Point Strategy](/en/glossary/dynamics/foundations/target-point-strategy/) discretizes the nominal orbit in time into a set of reference points, with the control goal of making the actual trajectory's deviations at these points as small as possible \cite{howellStationkeepingMethodLibration1993}. Both approaches choose points on the orbit, but the selected objects differ.

The target point strategy selects a reference set; the points themselves are given by the discretization method, and what can be adjusted is the discretization granularity and weights. The station-keeping point selects the segment where the convergence criterion holds; the point set is filtered by the error propagation criterion, and points where the criterion fails cannot be used no matter how uniform they are. Target points are constructed references, whereas the station-keeping point is simultaneously the maneuver time and the target state. Treating the two as the same thing obscures the constraint that maneuvers must fall on convergence points.

## Difference from the Floquet Modal Method and x-Axis Control

All three maintenance approaches require corrections at specific locations, with different bases for selecting points.

The [Floquet Modal Method](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/) determines the maneuver direction from the unstable eigenvector, and the maneuver location is mostly fixed where tracking, telemetry, and operations are convenient; the selection basis is modal decomposition \cite{cuevasdelvalleOptimalFloquetStationkeeping2023}. The x-axis control strategy exploits the symmetry of the NRHO with respect to the xz plane and places maneuvers near apoapsis, requiring the x-direction velocity at downstream perilune crossings to match a reference value; the selection basis is symmetry and tracking convenience \cite{davisStationkeepingTransferTrajectory2017}. The selection basis of the station-keeping point is only the error convergence criterion, unrelated to operational convenience. The three criteria can be used together, but the definition of the station-keeping point does not depend on the other two.

## Concept Discrimination: Same Name in the Rendezvous Context

The same English term refers in the rendezvous and proximity operations context to the hold position of the chaser relative to the target. Woffinden and Geller, describing the Space Shuttle rendezvous with the International Space Station, write that the Shuttle first transfers to a station-keeping point and then executes various subsequent approach trajectories \cite{woffindenNavigatingRoadAutonomous2007}. There it refers to a relative holding position between two spacecraft, sharing no criterion with the periodic-orbit station-keeping point in this entry.

The related concepts of the repository's navigation/ocbe entry also include a dangling Holding Point, which belongs to this other usage. Distinguish the two by context when searching and writing; do not merge them into one entry because the wording is the same.

## Limitations

- The criterion is computed under the model of a resonant DRO; switching to the ephemeris model changes the convergence margin, and whether the station-keeping point segment still holds must be recalculated.
- The criterion is evaluated over a single resonant period; long-arc accumulated errors are not included.
- The equivalent error method converts velocity errors into position errors using Jacobian matrices linearized at the node; conversion accuracy decreases when initial errors are large.
- The original paper gives only the example of a 2:1 resonant DRO. Station-keeping point locations for other resonance ratios and other orbit families must be screened separately; the values of this segment cannot be treated as general values.
- The existence of a station-keeping point does not imply low station-keeping cost. Maneuver magnitude and frequency are still determined by orbit instability and error level.

## Related Concepts

- [Station-Keeping / Orbit Maintenance](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Target Point Strategy](/en/glossary/dynamics/foundations/target-point-strategy/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- [Predictor-Corrector Guidance](/en/glossary/navigation/predictor-corrector-guidance/)
- [Floquet Modal Method](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [x-z Plane Crossing Target](/en/glossary/dynamics/foundations/x-z-plane-crossing-target/)
- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)
