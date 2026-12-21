---
title: Nominal Orbit
description: The designed reference orbit state, such as a nominal Halo orbit, serving as the baseline for actual manifold deviations and optimization .
keywords: Nominal Orbit, orbit design, periodic orbit, transfer orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Nominal Orbit
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Nominal Orbit Explained | Term Definition
  description: The designed reference orbit state, such as a nominal Halo orbit, serving as the baseline for actual manifold deviations and optimization .
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Nominal Orbit Explained | Term Definition
  description: The designed reference orbit state, such as a nominal Halo orbit, serving as the baseline for actual manifold deviations and optimization .
  image: /logo.png
permalink: /en/glossary/orbits/nominal-orbit/
---

# Nominal Orbit

## Definition

A nominal orbit is the reference sequence of orbital states obtained in the design phase from a nominal dynamical model and nominal parameters, used as the baseline against which in-flight deviations are measured and corrected, for example a nominal halo orbit. In cislunar space a nominal orbit usually starts from a periodic solution of the circular restricted three-body problem and is then converged in an ephemeris model by differential correction \cite{gomezDynamicsMissionDesign2001Vol1}.

## Physical Mechanism and Engineering Value

A nominal orbit is, in essence, a set of time-tagged state vectors together with the state transition relation along them. Periodic orbits near libration points are mostly linearly unstable, so a deviation along the unstable direction grows exponentially and any departure from the nominal path increases with time. This amplification is what lets navigators map tracking residuals into predicted future errors and schedule corrective maneuvers accordingly \cite{duOrbitalPerturbationAnalysis2022}.

In the design flow the nominal orbit freezes the mission constraints, such as amplitude, period, geometry relative to Earth and Moon, and communication or observation conditions, into a set of states at discrete times. Transfers, insertion maneuvers, and station-keeping strategies all refer to it. A low-thrust nominal orbit also contains thrust arcs, and maneuver execution errors change the remaining trajectory, so the nominal solution is often generated together with the control law and updated as the flight proceeds \cite{duOrbitalPerturbationAnalysis2022}.

## Related Concepts

- Homoclinic Connection
- [Z-amplitude](/en/glossary/orbits/halo-orbit/)
- Plane Window
- [Long-Path Transfer Orbit](/en/glossary/orbits/long-path-transfer-orbit/)
- [Nominal Transfer](/en/glossary/orbits/nominal-transfer/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Stationkeeping](/en/glossary/orbits/stationkeeping/)
