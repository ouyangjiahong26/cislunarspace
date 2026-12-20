---
title: Passive Safety
description: The open-loop safety property that a rendezvous trajectory still will not collide with the target after a planned maneuver fails. The typical criterion is that a 24 h free-drift trajectory does not enter the approach sphere or keep-out sphere; it is an important constraint in cislunar rendezvous trajectory design.
keywords: passive safety, Passive Safety, passively safe, free drift, rendezvous safety, approach sphere, keep-out sphere, forbidden set, NRHO
aliases:
  - passive safety
  - passively safe
  - passively-safe
  - 被动安全
  - 被动安全轨迹
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-12-06
wechatShare:
  title: Passive Safety
  desc: Safety criterion that a cislunar rendezvous trajectory will not collide with the target even after losing orbit control.
  image: /logo.png
og:
  title: Passive Safety Explained | Term Definition
  description: The open-loop safety property that a rendezvous trajectory still will not collide with the target after a planned maneuver fails, including the 24 h free-drift criterion and cislunar rendezvous design methods.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Passive Safety Explained | Term Definition
  description: The open-loop safety property that a rendezvous trajectory still will not collide with the target after a planned maneuver fails, including the 24 h free-drift criterion and cislunar rendezvous design methods.
  image: /logo.png
permalink: /en/glossary/navigation/passive-safety/
related:
  - ref: navigation/orbital-rendezvous
    relation: broader
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: orbits/approach-phase
    relation: related
  - ref: dynamics/optimal-control/scp
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: navigation/keep-out-sphere
    relation: related
  - ref: navigation/automatic-abort-corridor
    relation: related
---

# Passive Safety

## Definition

Passive safety is an open-loop safety property of a rendezvous trajectory: after any planned maneuver is executed, even if subsequent maneuvers fail to execute due to a fault, the spacecraft's free-drift trajectory does not enter the forbidden set around the target within a given safety time window\cite{nakamuraRendezvousTrajectoryDesign2023,elangoSuccessiveConvexificationPassivelysafe2025}. The object being judged is the natural motion after loss of orbit control, not closed-loop control or ground commands after a fault, so a trajectory satisfying this property is also called a passively safe trajectory.

## Criterion and Forbidden Set

Let the region to be avoided around the target be the forbidden set $\mathcal{A}$, such as the rendezvous sphere, approach sphere, or keep-out sphere. Taking the relative state $x(t)$ at time $t$ as the initial condition, set the control to zero and integrate to $t+\tau$ to obtain the free-drift state $\varphi_{t+\tau}(x(t))$. If the drift trajectory does not enter $\mathcal{A}$ for any $\tau$ in the safety time window $[0,t_{\mathrm{s}}]$, the state is passively safe. Using the backward reachable set of the forbidden set

$$\mathcal{B}_t(\tau)=\left\{x(t):\varphi_{t+\tau}(x(t))\in\mathcal{A}\right\}$$

the criterion can be written as

$$x(t)\notin\bigcup_{\tau\in[0,t_{\mathrm{s}}]}\mathcal{B}_t(\tau)$$

that is, the initial state does not belong to any backward reachable set\cite{elangoSuccessiveConvexificationPassivelysafe2025}.

A typical engineering criterion takes $t_{\mathrm{s}}=24\ \mathrm{h}$. The initial design values of the [International Rendezvous System Interoperability Standards (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/) take a 10 km rendezvous sphere, a 1 km approach sphere, and a 200 m keep-out sphere, and require that all coast trajectories avoid the approach sphere for at least 24 h before the approach initiation maneuver\cite{internationalRendezvousSystemInteroperability2019}. The JAXA HTV-X Lunar Gateway resupply mission study follows the same criterion: from NRHO insertion until the start of the final approach 500 m from Gateway, no free-drift trajectory for 24 h after any planned maneuver may enter the forbidden set\cite{nakamuraRendezvousTrajectoryDesign2023}.

## Difference from Active Safety

Active safety relies on fault detection, closed-loop guidance, and [Collision Avoidance Maneuver (CAM)](/en/glossary/navigation/collision-avoidance-maneuver/) to replan and fire after a fault occurs, taking the spacecraft away from the target. It requires the propulsion system, navigation link, and decision process to remain available. Passive safety builds safety into the trajectory design stage and does not depend on any action after a fault, so it covers the case of complete propulsion failure or loss of contact with the spacecraft\cite{bucchioniOpenLoopSafe2020}. In engineering practice the two are complementary: the long-range segment relies mainly on passive safety, while the final approach inside the keep-out sphere relies on the approach corridor and active abort protection\cite{bucchioniFullySafeRendezvous2022}.

## Use in Rendezvous Trajectory Design

During design, the free-drift trajectory is checked point by point for each transfer segment. If the criterion is not satisfied, the maneuver time, parking point location, or approach direction is adjusted so that the post-failure drift trajectory diverges away from the target. Optimization methods write passive safety as a path constraint, construct the constraint with the backward reachable set of the forbidden set, and adopt a continuous-time form to avoid checking only at discrete nodes and missing violations between nodes\cite{elangoSuccessiveConvexificationPassivelysafe2025}.

Relative motion in cislunar space is dominated by three-body dynamics; periodic orbits such as NRHO have unstable manifolds along which small errors grow rapidly, so the Clohessy-Wiltshire equations and safety ellipses commonly used in low Earth orbit no longer apply. Engineering analysis usually performs numerical drift checks with a three-body dynamical model or a high-fidelity ephemeris model including solar radiation pressure and lunar non-spherical gravity, rather than relying only on linear relative motion equations\cite{elangoSuccessiveConvexificationPassivelysafe2025}.

## Related Concepts

- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)
- [Close-Range Rendezvous](/en/glossary/navigation/close-range-rendezvous/)
- [Approach Phase](/en/glossary/orbits/approach-phase/)
- [Successive Convex Programming](/en/glossary/dynamics/optimal-control/scp/)
- [Rendezvous Interoperability Standard (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Collision Avoidance Maneuver (CAM)](/en/glossary/navigation/collision-avoidance-maneuver/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Keep-Out Sphere (KOS)](/en/glossary/navigation/keep-out-sphere/)
- [Automatic Abort Corridor (AAC)](/en/glossary/navigation/automatic-abort-corridor/)
