---
title: International Rendezvous System Interoperability Standards (IRSIS)
description: A multilateral rendezvous and docking interface standard developed by International Space Station partner agencies. It unifies rendezvous phases, zones and corridors, trajectory safety criteria, inter-spacecraft telemetry, crew capabilities, and relative navigation performance, enabling chasers and targets from different sources to cooperatively perform rendezvous, proximity operations, and docking in cislunar space and deep-space missions.
keywords: rendezvous and docking interoperability standard, International Rendezvous System Interoperability Standards, IRSIS, rendezvous and docking, trajectory safety, passive safety, inter-spacecraft telemetry, relative navigation, secondary state determination, cislunar space
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-12-06
wechatShare:
  title: International Rendezvous System Interoperability Standards (IRSIS)
  desc: A multilateral rendezvous and docking interface standard unifying phases, safety zones, inter-spacecraft telemetry, and relative navigation interfaces.
  image: /logo.png
og:
  title: International Rendezvous System Interoperability Standards (IRSIS) Explained | Term Definition
  description: A multilateral rendezvous and docking interface standard developed by International Space Station partner agencies, unifying rendezvous phases, safety zones, inter-spacecraft telemetry, and relative navigation interfaces for cislunar and deep-space crewed missions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: International Rendezvous System Interoperability Standards (IRSIS) Explained | Term Definition
  description: A multilateral rendezvous and docking interface standard unifying phases, safety zones, inter-spacecraft telemetry, and relative navigation interfaces.
  image: /logo.png
permalink: /en/glossary/navigation/rendezvous-interoperability-standard/
aliases:
  - International Rendezvous System Interoperability Standards
  - International Rendezvous System Interoperability Standard
  - IRSIS
  - 交会对接互操作标准
  - 国际交会对接互操作标准
related:
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/orbital-rendezvous
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/deficient-rank
    relation: related
  - ref: navigation/liaison-navigation
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: navigation/sun-referenced-lvlh
    relation: related
  - ref: navigation/keep-out-sphere
    relation: related
  - ref: navigation/automatic-abort-corridor
    relation: related
  - ref: navigation/approach-ellipsoid
    relation: related
  - ref: navigation/on-orbit-servicing
    relation: related
---

# International Rendezvous System Interoperability Standards (IRSIS)

## Definition

The International Rendezvous System Interoperability Standards (IRSIS) are a set of interface standards jointly developed by International Space Station partner agencies. Their goal is to enable chaser and target spacecraft developed by different countries or commercial organizations to cooperatively perform rendezvous, [proximity operations](/en/glossary/navigation/proximity-operations/), and docking in cislunar space and deep-space crewed missions according to unified terminology, phase definitions, and safety criteria\cite{internationalRendezvousSystemInteroperability2019}. The standard provides only common design parameters at the interface level and does not prescribe the system implementation behind the interface; specific mission requirements are still defined by the respective interface control documents.

In the March 2019 baseline, the Multilateral Coordination Board (MCB) is responsible for configuration control, and NASA's Human Exploration and Operations Mission Directorate (HEOMD) undertakes configuration management. The document was signed by NASA, ESA, the Canadian Space Agency, and Japan's Ministry of Education, Culture, Sports, Science and Technology; the signature block of Roscosmos is marked pending signature in the baseline. This edition focuses on cislunar missions and serves as the starting point for subsequent deep-space missions\cite{internationalRendezvousSystemInteroperability2019}.

## Scope and Phases

The standard covers rendezvous operations from the initial relative maneuver to first mechanical contact, as well as departure operations starting from separation; both nominal and off-nominal cases are within scope. Docking and berthing after first mechanical contact are outside IRSIS\cite{internationalRendezvousSystemInteroperability2019}.

Phases are divided into launch and insertion, transfer, rendezvous, far rendezvous, near rendezvous, proximity, fly-around, proximity operations, docking, berthing capture, departure, separation, retreat, hold, free drift, and abort, to unify terminology; the applicable scope follows the boundaries in the previous paragraph. Decision points are placed at phase transitions. Decision points begin with the plan-level element readiness, followed by rendezvous entry, approach initiation, final approach, docking or capture, separation, and return. Checkpoints are set by each vehicle according to mission design; the standard only unifies checkpoint design criteria to accommodate differences in chaser capability\cite{internationalRendezvousSystemInteroperability2019}.

## Zones and Trajectory Safety

The standard defines four zones around the target spacecraft as initial design points that all participants must jointly satisfy. The Rendezvous Sphere (RS) is a sphere centered on the target's center of mass with a radius of 10 km, used to determine the rendezvous entry decision. The Approach Sphere (AS) has a radius of 1 km. The Keep-Out Sphere (KOS) has a radius of 200 m. The approach and departure corridors lie inside the keep-out sphere, centered on the docking port axis, with an opening angle of $\pm 10^\circ$. These values are marked as to be confirmed in the baseline, and actual dimensions are tailored to chaser capability and mission objectives\cite{internationalRendezvousSystemInteroperability2019}.

The trajectory safety provisions require that, before the approach initiation maneuver, all coast trajectories of the chaser stay out of the approach sphere for at least 24 h. The chaser may enter the keep-out sphere only along the approach corridor after obtaining authority to proceed. An abort command must place the chaser on a 24 h safe free-drift trajectory. The 24 h duration is likewise marked as to be confirmed and needs to be determined separately according to the dynamics of cislunar and deep-space missions\cite{internationalRendezvousSystemInteroperability2019}. The three sphere sizes and the 24 h criterion given in the [Passive Safety](/en/glossary/navigation/passive-safety/) entry come from this standard. Relative dynamics in orbits such as NRHO, DRO, and cislunar L2 Halo differ greatly from low Earth orbit; zones and corridors must be reanalyzed according to relative dynamics, configuration, and navigation accuracy, which is why the standard lists the relevant values as initial design points.

## Inter-Spacecraft Interfaces

The interfaces specified by the standard fall into several categories: operating principles, trajectory safety, inter-spacecraft telemetry, crew capabilities, common display and operations products, demonstrations and validation, RF ranging, and secondary state determination. For coordinate systems, it adopts the International Celestial Reference System and the geocentric J2000 inertial frame, and defines the lunar-centered inertial frame, the Synodic Rotating Frame (SRF), the target-centered Sun-Referenced LVLH frame, and the vehicle body frame; docking and berthing coordinate systems follow the IDSS definitions. For time, it requires all vehicles to maintain a unified Coordinated Universal Time, exchange it in Modified Julian Date format, and specify the time scale item by item\cite{internationalRendezvousSystemInteroperability2019}.

Inter-spacecraft telemetry is exchanged bidirectionally over a wireless link during rendezvous. The minimum data set includes per-item data validity flags, absolute navigation data, relative navigation data for the chaser and target respectively, chaser flight mode, and target state. Relative position and velocity must be provided in two sets: between centers of mass and between mechanical interfaces. The former is expressed in the target-centered Sun-Referenced LVLH frame, and the latter in the docking or berthing coordinate system; attitude is represented by quaternions, and angular velocity is expressed in the vehicle body frame. Once the telemetry format is unified, crew displays, training, and flight software can be reused across vehicles\cite{internationalRendezvousSystemInteroperability2019}.

RF ranging provides range and range rate within about 400 km as a long-range relative navigation means. The Secondary State Determination System (SSDS) takes over from RF ranging within about 750 m, providing independent relative navigation data for crew cross-checking. The performance table gives a target acquisition time of no more than 90 s, a tracking update rate of no less than 1 Hz, a field of view greater than $45^\circ \times 20^\circ$, a line-of-sight angle bias less than $0.3^\circ$, line-of-sight angle noise less than $0.15^\circ$, ranging bias and noise less than 0.5% of the target range, and accuracy requirements for six-degree-of-freedom pose and relative attitude at closest and farthest range, and requires the metrics to be met even when the Sun enters the field of view\cite{internationalRendezvousSystemInteroperability2019}. Most of these values are preliminary metrics, with some marked to be confirmed or to be reviewed.

## Division of Responsibilities with IDSS

The division of responsibilities between IRSIS and IDSS is cut at the moment of contact. IRSIS governs operations, safety, and information interfaces from rendezvous to before first mechanical contact, while the International Docking System Standard (IDSS) governs the mechanical interface, capture envelope, and docking coordinate system of the docking mechanism. Robotic arm operations after berthing capture are covered by robotics operations documents. Only together do the two cover the complete rendezvous and docking chain; citing either one alone is insufficient to define cross-vehicle interfaces\cite{internationalRendezvousSystemInteroperability2019}.

## Significance in Cislunar Missions

The Gateway and Human Landing System of the Artemis program come from multiple partners, so rendezvous and docking must be interoperable across vehicles. IRSIS provides common phase terminology, safety zones, and telemetry formats, reducing the cost and risk of each party defining its own interfaces. JAXA's HTV-X Lunar Gateway resupply mission study designs its NRHO rendezvous trajectory according to the standard's 24 h passive safety criterion: from NRHO insertion until just before the start of final approach at 500 m from Gateway, the free-drift trajectory after any planned maneuver must not enter the forbidden set\cite{nakamuraRendezvousTrajectoryDesign2023}.

Follow-on topics for the standard include applicability to small satellites and free flyers, and tailoring of zones and corridors in orbits near celestial bodies such as low lunar orbit and Mars orbit. The former determines whether the standard extends to uncrewed missions, while the latter determines the applicability boundary beyond cislunar space\cite{internationalRendezvousSystemInteroperability2019}.

## Related Concepts

- [Passive Safety](/en/glossary/navigation/passive-safety/)
- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [Close-Range Rendezvous](/en/glossary/navigation/close-range-rendezvous/)
- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)
- [Deficient Rank](/en/glossary/navigation/deficient-rank/)
- [Liaison Navigation](/en/glossary/navigation/liaison-navigation/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Sun-Referenced LVLH Frame](/en/glossary/navigation/sun-referenced-lvlh/)
- [Keep-Out Sphere, KOS](/en/glossary/navigation/keep-out-sphere/)
- [Automatic Abort Corridor, AAC](/en/glossary/navigation/automatic-abort-corridor/)
- [Approach Ellipsoid, AE](/en/glossary/navigation/approach-ellipsoid/)
- [On-Orbit Servicing, OOS](/en/glossary/navigation/on-orbit-servicing/)
