---
title: LPO Constellation
description: A constellation system that uses cislunar libration-point orbits (LPOs) as its baseline satellite orbits and optimizes the configuration of multiple satellites to provide cislunar communication and navigation services. Compared with conventional satellite orbits, libration-point orbits offer more diverse orbit options and more flexible spatial layouts.
keywords: LPO constellation, LPO Constellation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: LPO Constellation
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: LPO Constellation Explained | Term Definition
  description: A constellation system that uses cislunar libration-point orbits (LPOs) as its baseline satellite orbits and optimizes the configuration of multiple satellites to provide cislunar communication and navigation services. Compared with conventional satellite orbits, libration-point orbits offer more diverse orbit options and more flexible spatial layouts.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: LPO Constellation Explained | Term Definition
  description: A constellation system that uses cislunar libration-point orbits (LPOs) as its baseline satellite orbits and optimizes the configuration of multiple satellites to provide cislunar communication and navigation services. Compared with conventional satellite orbits, libration-point orbits offer more diverse orbit options and more flexible spatial layouts.
  image: /logo.png
permalink: /en/glossary/navigation/lpo-constellation/
---

# LPO Constellation

## Definition

An LPO constellation is a constellation that uses Earth-Moon libration-point orbits (LPOs) as its baseline satellite orbits and optimizes the orbit type, amplitude, and phase of multiple satellites to deliver communication and navigation services in cislunar space. Compared with conventional Keplerian orbits, libration-point orbits offer more diverse orbit options and more flexible spatial layouts \cite{tengAutonomousOrbitDetermination2025}.

## Physical Mechanism and Engineering Value

The libration-point orbit families near Earth-Moon L1 and L2 include planar and vertical Lyapunov orbits, Halo orbits, near-rectilinear halo orbits, and quasi-periodic orbits, which differ in amplitude, period, stability, and viewing geometry toward Earth and Moon: some see the lunar far side and Earth almost simultaneously and suit communication relay. Some have a large out-of-plane amplitude and provide long high-elevation coverage of the lunar polar regions. Some have long periods, which helps a small number of satellites keep a continuous service over cislunar space. Constellation design takes the orbit type, the number of satellites on each orbit, the amplitudes, and the phases as decision variables and optimizes coverage multiplicity, geometric dilution of precision, navigation accuracy, and deployment and maintenance cost. A multi-objective optimization framework yields a Pareto front among these conflicting metrics \cite{heMultiobjectiveOptimizationLunar2023}, and research on a navigation system based on special long-period orbits further analyzes the autonomous orbit determination, timekeeping, and service performance of such constellations \cite{tengAutonomousOrbitDetermination2025}. Engineering limits include the dynamical instability of Halo and Lyapunov orbits, which requires periodic station-keeping. The large distance from the lunar surface, which weakens signal strength and positioning geometry compared with lunar orbits. And deployment, which needs a transfer from Earth and costs more to insert than a lunar orbit. LPO constellations are therefore often mixed with lunar orbits or Earth navigation constellations.

## Related Concepts

- Lunar Surface Receiver
- [Dilution of Precision (DOP)](/en/glossary/navigation/dilution-of-precision/)
- [Satellite-to-Satellite Tracking (SST)](/en/glossary/navigation/inter-satellite-ranging/)
- [Libration Point Orbit (LPO)](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Navigation Constellation](/en/glossary/navigation/navigation-constellation/)
- [Libration Point Navigation Constellation](/en/glossary/navigation/libration-point-navigation-constellation/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
