---
title: Wait Time (WT)
description: A time interval during which a spacecraft stays on its initial orbit or a specific parking orbit to wait for the phase of the target orbit geometry to align.
keywords: Wait Time, WT, navigation, orbital rendezvous
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Wait Time (WT)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/wt/
---

# Wait Time (WT)

## Definition

Wait Time (WT) refers to the time span during which a chaser spacecraft coasts on its initial reference orbit before reaching a specific intermediate parking orbit or a homo/heteroclinic transfer rendezvous window, in order to eliminate the phase angle offset between the chaser and target spacecraft and match the optimal insertion geometry.

## Physical Mechanism and Engineering Value

In the non-Keplerian three-body gravitational environment of cislunar space, the design of phasing orbits and transfer orbits depends heavily on the resonance characteristics and periodic motion laws of the celestial system:

1. Balance between phase difference and impulse cost: In multi-impulse phasing strategies on NRHO or Halo orbits, directly performing orbital maneuvers to forcibly eliminate an initial phase offset often requires an extremely large velocity increment (Delta-V). By reasonably introducing wait time and exploiting the natural synodic period of the spacecraft and target orbits, orbital resonance and phase coincidence can be achieved with a very small velocity increment or even zero impulse cost \cite{fossaTwoThreeImpulses2022}.
2. Transfer window grid search: In engineering mission planning, orbit designers often construct a wait time search grid with a fixed time step (e.g., 30 minutes), comprehensively evaluate transfer time of flight (TOF) and propellant consumption surfaces across wait times, and seek the global Pareto optimal solution.
3. Constraint trade-offs and mission flexibility: The upper bound on wait time is constrained by onboard power lifetime, the capacity of crew life support systems, and TT&C window visibility. Reasonable wait time planning provides valuable time flexibility and contingency margin for deep space rendezvous launch windows \cite{davisOrbitMaintenanceNavigation2017}.

## Related Concepts

- [Effective Time of Flight (ETOF)](/en/glossary/orbits/effective-time-of-flight/)
- [Halo Orbit Rendezvous](/en/glossary/navigation/halo-orbit-rendezvous/)
- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [Approach Phase](/en/glossary/orbits/approach-phase/)
