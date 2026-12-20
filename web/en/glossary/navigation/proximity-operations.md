---
title: Proximity Operations
description: Close-range relative motion and operations performed by a chaser spacecraft near the target after rendezvous, covering parking-point holding, circumnavigation, approach, and final translation and closing. Together with rendezvous it is called RPO, and under three-body dynamics it requires specialized relative motion modeling, guidance, and safety design.
keywords: proximity operations, Proximity Operations, RPO, rendezvous and proximity operations, relative navigation, close-range operations, parking point, circumnavigation, approach corridor, passive safety
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-12-12
wechatShare:
  title: Proximity Operations
  desc: Close-range relative motion and operations near the target after rendezvous, including parking-point holding, circumnavigation, approach, and safety design.
  image: /logo.png
og:
  title: Proximity Operations Explained | Term Definition
  description: Definition, operations, relative dynamics modeling, guidance navigation and control, and safety design in cislunar missions for proximity operations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Proximity Operations Explained | Term Definition
  description: Definition, operations, relative dynamics modeling, guidance navigation and control, and safety design in cislunar missions for proximity operations.
  image: /logo.png
permalink: /en/glossary/navigation/proximity-operations/
aliases:
  - Proximity Operations
  - proximity operations
  - Rendezvous and Proximity Operations
  - RPO
  - 交会与接近操作
  - 近场操作
  - 接近操作
related:
  - ref: navigation/orbital-rendezvous
    relation: broader
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: orbits/far-rendezvous
    relation: related
  - ref: orbits/departure-time
    relation: related
  - ref: orbits/family-curve-of-transfers
    relation: related
  - ref: orbits/low-thrust-trajectory
    relation: related
  - ref: orbits/position-keeping
    relation: related
  - ref: orbits/thrust-magnitude-continuation
    relation: related
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: navigation/on-orbit-servicing
    relation: related
---

# Proximity Operations

## Definition

Proximity operations refer to the close-range relative motion and operations performed by a chaser spacecraft near the target spacecraft after completing rendezvous, covering parking-point holding, circumnavigation, approach, and final translation and closing, up to docking, capture, or departure\cite{fehseAutomatedRendezvousDocking2003,bucchioniFullySafeRendezvous2022}. Rendezvous and proximity operations together are called RPO (Rendezvous and Proximity Operations).

This definition has three elements: maintaining relative motion with the target sufficient to measure the relative state, controllably changing the relative state within the confined space near the target, and completing an operation according to the mission objective. Only when all three elements hold is there a complete proximity operations mission.

Proximity operations and [orbital rendezvous](/en/glossary/navigation/orbital-rendezvous/) are consecutive phases, not synonyms. Rendezvous eliminates phase difference and orbital-plane deviation at long range and brings the chaser near the target. Proximity operations complete fine position and attitude control under conditions of small relative distance and strong relative coupling. The Rendezvous Interoperability Standard divides the phases after rendezvous into approach, circumnavigation, and close-range operations, and constrains entry to and exit from these phases with the rendezvous sphere, approach sphere, keep-out sphere, and approach corridor\cite{internationalRendezvousSystemInteroperability2019}.

## Operations

Proximity operations fall into several categories of operations by mission, with boundaries determined jointly by mission design and interface standards.

Parking-point holding is the normal operation during the approach process. The chaser waits for permission at a designated parking point around the target, whose location is pre-allocated according to drift safety under candidate failure cases. The long-range segment first organizes safety by parking points, and the close-range segment adds active avoidance\cite{bucchioniFullySafeRendezvous2022}. During the stop the spacecraft maintains the relative state, waiting for the next command from the ground or the onboard autonomous system.

Circumnavigation is close-in observation of the target's geometry. The chaser follows a relative trajectory to acquire target images and pose information from multiple viewpoints. Circumnavigation of non-cooperative targets requires online replanning because the target state and relative motion constraints both change with time\cite{ChenYingHangTianQiJiaoHuiYuJieJinCaoZuoCaiYangYunDongGuiHuaYuKongZhi2020}.

Approach is the process of closing from a parking point or circumnavigation orbit toward the target. In engineering practice the approach is restricted to the approach corridor, which is centered on the docking port axis and requires the line-of-sight angle and approach velocity to satisfy constraints\cite{internationalRendezvousSystemInteroperability2019}. After final approach, contact operations such as docking, berthing capture, or sampling begin; operations after contact no longer belong to proximity operations.

## Relative Dynamics and Modeling

The modeling difficulty of proximity operations comes from the combination of relative distance and reference orbit. In low Earth orbit the target is usually in a circular orbit; when the relative distance is much smaller than the orbit radius, the Clohessy-Wiltshire equations can be used for linearized analysis, the relative motion is approximated as a constant-coefficient linear system, and the design of parking points and straight-line approach trajectories is relatively direct.

Reference orbits in cislunar space are mostly periodic orbits in three-body systems; the relative motion equations are periodic time-varying, and the classical Clohessy-Wiltshire equations no longer apply. There are three approaches. First, approximate the target periodic orbit analytically and then derive simplified relative motion equations near the approximate orbit to obtain semi-analytical solutions\cite{conteSemianalyticalSolutionsProximity2019}. Second, use Floquet theory and the state transition matrix to handle periodic time-varying linearized systems for stability analysis and relative trajectory design. Third, directly integrate numerically under a high-fidelity ephemeris model for terminal verification and closed-loop simulation.

Periodic orbits such as Halo, Lyapunov, and NRHO near cislunar L1 and L2 have unstable characteristics; relative state deviations grow along unstable directions, so proximity operations require more frequent corrections than in low Earth orbit\cite{blazquezRendezvousOptimizationGNC2021,zuehlkeRendezvousProximityOperations2023}. The round-trip communication delay between cislunar space and the ground can reach 2.4 s, too late for a ground closed loop to respond to such divergence; proximity operations therefore rely more on onboard autonomous navigation, guidance, and control\cite{zuehlkeRendezvousProximityOperations2023}. Linearized models remain common in relative navigation: the relative motion is linearized around the current relative state for filtering and covariance analysis\cite{zuehlkeRendezvousProximityOperations2023}.

## Guidance, Navigation and Control

Relative navigation is a prerequisite for proximity operations. The long-range segment uses radio-frequency ranging to obtain range and range rate; the close-range segment is taken over by lidar, visual cameras, or secondary state determination systems to provide independent relative pose\cite{internationalRendezvousSystemInteroperability2019}. Vision methods can identify targets at very low resolution, serving close-range rendezvous and proximity operations\cite{bezouskaVeryLowResolution2020}. When measurement means are limited, angle-only measurements can support rendezvous and proximity operations, but range observability is weak and maneuvers must be specially designed to improve observability\cite{cavesmithAnglesonlyRobustTrajectory2024}.

Guidance converts relative state constraints into trajectories or control commands. A common practice is to design a reference trajectory within the approach corridor and constrain tracking error with a line-of-sight cone, velocity limit, and thrust limit. A class of add-on control layer (Time Shift Governor, TSG) maintains the state within the safety corridor by adjusting the time-shift parameter of the reference trajectory; in NRHO proximity operations simulations it simultaneously constrains the line-of-sight cone, thrust, approach velocity, and stability\cite{kimAutonomousSpacecraftProximity2025}. For non-cooperative target scenarios, sampling-based motion planning can generate feasible trajectories tracked by receding-horizon control\cite{ChenYingHangTianQiJiaoHuiYuJieJinCaoZuoCaiYangYunDongGuiHuaYuKongZhi2020}. Six-degree-of-freedom control in the docking segment handles both translation and rotation; the state-dependent Riccati equation and linear quadratic tracking are two common designs\cite{leeOptimalControlProximity2010}.

## Safety Design

Safety design for proximity operations centers on two types of failure.

One is failure of the trajectory itself, i.e., whether the free-drift trajectory enters the forbidden set if subsequent maneuvers are not executed after a planned maneuver. [Passive safety](/en/glossary/navigation/passive-safety/) requires that all coast trajectories of the chaser before the approach initiation maneuver avoid the approach sphere for at least 24 h, and an abort command must place the chaser on a 24 h safe free-drift trajectory\cite{internationalRendezvousSystemInteroperability2019}. The Japanese HTV-X Lunar Gateway resupply mission designs its NRHO rendezvous trajectory according to this criterion: from NRHO insertion until the start of the final approach 500 m from Gateway, no free-drift trajectory after any planned maneuver may enter the forbidden set\cite{nakamuraRendezvousTrajectoryDesign2023}.

The other is the risk of accidental rendezvous during the approach process, which requires [collision avoidance maneuvers](/en/glossary/navigation/collision-avoidance-maneuver/) as an active supplement\cite{bucchioniFullySafeRendezvous2022}. The long-range segment relies on parking-point allocation for safety, and the close-range segment relies on active avoidance under faults; the two means work together in the same rendezvous strategy.

Trajectory optimization also writes passive safety as a constraint. Successive convexification can convexify the non-convex safety constraint and solve iteratively, generating trajectories that satisfy passive safety requirements in NRHO rendezvous\cite{elangoSuccessiveConvexificationPassivelysafe2025}.

## Applications in Cislunar Missions

Cislunar proximity operations concentrate on the construction and resupply of the Lunar Gateway and lunar orbit infrastructure. The Orion spacecraft rendezvous and docks with Gateway on NRHO, and cargo and crew rotation missions likewise require rendezvous and docking. Rendezvous and docking near libration points lacks on-orbit flight experience, and schemes mainly rely on ground analysis and simulation verification\cite{blazquezRendezvousOptimizationGNC2021}.

Search and rescue missions also use proximity operations to approach disabled spacecraft. A study of rescuing disabled spacecraft in NRHO compared the response times of rescuers departing from DRO and from L1 and L2 Lyapunov orbits\cite{fayInvestigationNearrectilinearHalo2024}. Ground verification of proximity operations uses hardware-in-the-loop testbeds to reproduce cislunar relative motion and operation flows\cite{muralidharanHardwareintheloopProximityOperations2022}.

## Distinctions from Related Concepts

Versus [orbital rendezvous](/en/glossary/navigation/orbital-rendezvous/): rendezvous solves the problem of reaching the target's vicinity from afar, while proximity operations solve the problem of operating near the target after arrival; RPO refers to both together.

Versus [close-range rendezvous](/en/glossary/navigation/close-range-rendezvous/): that entry divides rendezvous and docking into phases and calls the 100 km to 1 km entry segment close-range rendezvous. Proximity operations here begin after rendezvous ends and the approach initiation maneuver, first reaching the approach sphere and then completing circumnavigation, approach, and final translation inside the approach sphere; the boundary between the two follows the mission and literature conventions.

Versus [station-keeping](/en/glossary/orbits/stationkeeping/): station-keeping maintains a spacecraft on its nominal orbit and is not directed at a specific target. Proximity operations control the relative state with respect to a target, aiming not at maintaining an orbit but at completing an operation.

Versus [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/): formation keeping maintains the relative geometry among multiple spacecraft and usually does not involve approach and contact. Proximity operations include approach and pre-contact operations, with stronger safety constraints.

## Related Concepts

- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [Far Rendezvous](/en/glossary/orbits/far-rendezvous/)
- [Close-Range Rendezvous](/en/glossary/navigation/close-range-rendezvous/)
- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)
- [Collision Avoidance Maneuver (CAM)](/en/glossary/navigation/collision-avoidance-maneuver/)
- [Rendezvous Interoperability Standard (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Departure Time](/en/glossary/orbits/departure-time/)
- [Family Curve of Transfers](/en/glossary/orbits/family-curve-of-transfers/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Position-Keeping](/en/glossary/orbits/position-keeping/)
- [Thrust-Magnitude Continuation](/en/glossary/orbits/thrust-magnitude-continuation/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [On-Orbit Servicing (OOS)](/en/glossary/navigation/on-orbit-servicing/)
- [Mean Relative Orbital Elements](/en/glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/)
