---
title: Formation Flying
description: Dynamics, control, and applications of cislunar spacecraft formation flying
keywords: formation flying, distributed systems, DRO formation, relative motion, starshade, autonomous navigation
author: 天疆说
date: 2026-09-14
lastUpdated: 2026-12-19
wechatShare:
  title: 'Formation Flying'
  desc: 'Dynamics, control, and applications of cislunar spacecraft formation flying'
  image: /logo.png
---

# Formation Flying

## Research Background

Formation flying coordinates multiple spacecraft to distribute observation aperture, baseline length, and coverage that a single satellite can hardly achieve across distributed platforms. It is an important technical path for distributed cislunar observation, on-orbit servicing, and deep-space scientific exploration. Cislunar space's strongly nonlinear gravitational field and long communication delays make formation flying face challenges different from near-Earth orbit in dynamical modeling, configuration maintenance, and autonomous control.

## Dynamics and Control Foundations

Cislunar formations cannot rely long-term on the Hill or Clohessy-Wiltshire linear relative motion equations commonly used in near-Earth orbit. The combined gravity of Earth, the Moon, and the Sun gives relative motion nonlinear, time-varying, and multi-timescale characteristics, and relative configurations near libration-point orbits and DROs vary periodically with the main orbit phase\cite{scheeresStabilizingMotionRelative2003}.

For formation design near periodic orbits, researchers use relative orbital elements, state transition tensors, and periodic orbit families to analyze natural configuration evolution and design low-cost maintenance strategies under perturbations\cite{capannoloModelPredictiveControl2023}. For large reconfigurations or transfers with safety-distance constraints, fuel consumption, collision risk, and configuration reachability must all be considered\cite{baiOptimalImpulsiveFormation2025}.

## Key Technologies and Mission Types

- Configuration design and reconfiguration: adjust inter-satellite distances, baselines, and relative phases according to observation targets or mission phases so the formation maintains the required geometric relationships in different orbital intervals.
- Formation maintenance and autonomous control: long communication delays require inter-satellite measurement and autonomous control capabilities, reducing dependence on ground closed-loop scheduling\cite{aoStationkeepingStrategiesClose2024}.
- Distributed perception and formation navigation: share measurement information over inter-satellite links to maintain relative positioning accuracy outside navigation constellation coverage while supporting mission-level cooperative decision-making.
- Safe operation and deorbit: design safe fly-around, collision avoidance, and post-mission disposal trajectories in the multibody environment to reduce long-term debris risk.

## Cislunar Telescope-Starshade Formation Flying

A starshade is an emerging application scenario for cislunar formation flying. A starshade is essentially a huge artificial flower-shaped occulter that flies in formation with a telescope, blocking starlight along the line of sight while letting light from a sideways exoplanet through, enabling high-contrast direct imaging. The technology has not yet been used in an actual mission, and technology demonstration is the current research focus.

Existing research has systematically surveyed the feasibility of telescope-starshade formation flying on three typical cislunar orbit classes: DRO, EML1 halo orbit, and EML2 halo orbit. Results show that at a 120,000 km separation, the minimum retargeting velocity increment can reach 216.55 m/s, three orders of magnitude larger than for a Sun-Earth L2 halo orbit, mainly because the cislunar system's differential gravitational acceleration is about 180 times larger than that of the Sun-Earth system. A complete science mission is not feasible in cislunar space, but a technology demonstration mission with total velocity increment within 60 m/s and three retargetings is a realistic goal\cite{genszlerSurveyingOrbitsCislunar2026}.

## Representative Literature

[1] Genszler G, Savransky D, Soto G J. Surveying orbits in cislunar space for telescope-starshade observatories[J]. Acta Astronautica, 2026, 244: 445-455.

## Further Reading

- [Space Situational Awareness](/en/research-frontiers/directions/ssa/)
- [Research Directions Overview](/en/research-frontiers/directions/)
- [Cislunar Orbits](/en/cislunar-orbits/)
