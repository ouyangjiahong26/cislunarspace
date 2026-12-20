---
title: Near-Rectilinear Halo Orbit (NRHO)
description: 'A subset of the halo orbit family defined by stability: low perilune, large out-of-plane amplitude, and linearly stable or nearly stable. Its 9:2 lunar synodic resonant member (period about 6.56 days) is the nominal orbit of the Gateway space station, and CAPSTONE has verified on-orbit operation.'
keywords: Near-Rectilinear Halo Orbit, NRHO, Gateway, CAPSTONE, halo orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: Near-Rectilinear Halo Orbit (NRHO)
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Near-Rectilinear Halo Orbit (NRHO) Explained | Term Definition
  description: 'A subset of the halo orbit family defined by stability: low perilune, large out-of-plane amplitude, and linearly stable or nearly stable. Its 9:2 lunar synodic resonant member (period about 6.56 days) is the nominal orbit of the Gateway space station, and CAPSTONE has verified on-orbit operation.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Near-Rectilinear Halo Orbit (NRHO) Explained | Term Definition
  description: 'A subset of the halo orbit family defined by stability: low perilune, large out-of-plane amplitude, and linearly stable or nearly stable. Its 9:2 lunar synodic resonant member (period about 6.56 days) is the nominal orbit of the Gateway space station, and CAPSTONE has verified on-orbit operation.'
  image: /logo.png
permalink: /en/glossary/orbits/nrho/
aliases:
  - NRHO
  - 近直线晕轨道
  - 近直线型晕轨道
  - 9:2 NRHO
  - Sun-resonant NRHO
related:
  - ref: orbits/halo-orbit
    relation: broader
  - ref: orbits/distant-retrograde-orbit-dro
    relation: transfer
  - ref: orbits/resonant-orbit-family
    relation: related
  - ref: orbits/lissajous-orbit
    relation: related
  - ref: orbits/weak-stability-boundary-transfer-trajectory
    relation: related
  - ref: orbits/plsb
    relation: related
  - ref: orbits/tcm
    relation: related
  - ref: orbits/llo
    relation: transfer
  - ref: orbits/indirect-transfer
    relation: related
  - ref: orbits/ballistic-lunar-transfer
    relation: related
  - ref: orbits/missed-thrust-event
    relation: related
---

# Near-Rectilinear Halo Orbit (NRHO)

## Definition

NRHO is a subset of the halo orbit family defined by stability: the stable or nearly stable (bounded linear and near-linear stability) portion of the halo orbit family \cite{spreenTrajectoryDesignTargeting2021,gaoLowthrustStationkeepingControl2023}. Specifically, L2 NRHO takes the members between the first and third stability changes on the halo family, corresponding to perilune radii of about 1832–17390 km. L1 NRHO takes the members between the first and fourth stability changes, with perilune radii of about 900–19000 km and periods of 8–10 days \cite{spreenTrajectoryDesignTargeting2021,JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}.

Morphologically, NRHOs have very low perilune and very large out-of-plane amplitude, and the orbit is so narrow and elongated that it approaches a straight line \cite{singhLowthrustTransfersSouthern2021,gaoLowthrustStationkeepingControl2023}. Taking the 9:2 NRHO as an example, its three-axis amplitudes are [x, y, z] = [13090, 31925, 73197] km, with out-of-plane amplitude more than twice the in-plane amplitude \cite{spreenTrajectoryDesignTargeting2021} (Appendix C). The etymology traces back to the almost rectilinear halo orbits approximation proposed by Howell & Breakwell in 1983 \cite{spreenTrajectoryDesignTargeting2021}.

![Schematic of the Earth-Moon L₂ southern 9:2 near-rectilinear halo orbit: the orbit is narrow and elongated, with perilune near the lunar south side and apoapsis far away, period about 6.556 days](../figures/orbits/nrho/9-2-south-nrho.svg)

Caption: The Earth-Moon L₂ southern 9:2 lunar synodic resonant near-rectilinear halo orbit is narrow and close to a straight line, with a perilune radius of about 3,153 km near the lunar south side, an apoapsis radius of about 71,230 km, 9 revolutions per 2 synodic months, and a period of about 6.556 days. Source: drawn for this site.

## The 9:2 Synodic Resonant Member

The most important NRHO is the L2 southern family member in 9:2 resonance with the lunar synodic period: 9 revolutions per 2 synodic months (≈29.53 days), period about 6.556 days. Exact CR3BP parameters are perilune radius 3153 km, apoapsis radius 71230 km, and Jacobi constant 3.04719 \cite{spreenTrajectoryDesignTargeting2021} (Appendix C); engineering literature quotes about 6.5 days and 3200/70000 km \cite{capannoloModelPredictiveControl2023} (note these are selenocentric radii, not altitudes).

Two presentation points:

- The resonance reference is the lunar synodic period, not the tropical year. Some literature calls it Sun-resonant NRHO \cite{gaoLowthrustStationkeepingControl2023}; in that model the apparent motion period of the Sun in the Earth-Moon rotating frame is numerically equal to the lunar synodic period, so it and lunar synodic resonant are two ways of stating the same resonance.
- The synodic resonance makes the Earth-Moon-Sun geometry repeat with the synodic month, which is the source of the eclipse-avoidance geometry of the 9:2 NRHO and one reason it was selected as the Gateway nominal orbit \cite{zimovan-spreenDynamicalStructuresNearby2022,spreenTrajectoryDesignTargeting2021}.

## Stability and Neighborhood Structure

The stability index of the NRHO segment ranges from 1 to 1.69, including linearly stable and mildly unstable members \cite{spreenTrajectoryDesignTargeting2021,JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025} (Jin Shoucong 2025 gives stability indices all near ±1). A set of high-period orbit families bifurcates from the NRHO neighborhood (P2HO1, i.e., the butterfly family, P2HO2, P4HO1/2, etc.); their manifolds can be used to construct transfers between NRHO and other orbits \cite{zimovan-spreenDynamicalStructuresNearby2022}.

## Applications

- Gateway and CAPSTONE: the L2 southern 9:2 synodic resonant NRHO is the nominal orbit of the Gateway space station \cite{zimovan-spreenDynamicalStructuresNearby2022}. CAPSTONE entered this orbit in 2022 and operates on orbit, verifying navigation and orbit maintenance \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}.
- Lunar navigation constellation: an L1/L2 northern and southern NRHO (parameterized by perilune radius 2000–16000 km) is used to build a lunar global positioning constellation; the optimal configuration is four orbital planes with 16 satellites, with polar-region [geometric dilution of precision (GDOP)](/en/glossary/navigation/dilution-of-precision/) better than a halo orbit constellation of comparable size \cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}. In the resonant navigation constellation study, L2 northern/southern NRHOs (denoted L2NH/L2SH, family periods about 1.37–3.42 time units) appear in all optimal Rank 1/2 configurations for the near-Earth region, lunar region, and integrated region. The optimal integrated-region configuration combines L2NH-L2SH with L4/L5 vertical orbits \cite{heDesignCislunarNavigation2025}.
- Escort and formation flight: the quasi-periodic invariant torus (QPT) around Gateway can serve as a natural bounded region for Orion escort, with model predictive control performing phase reconstruction on the torus \cite{capannoloModelPredictiveControl2023}.

## Arrival and Departure

- NRHOI (insertion maneuver): the insertion maneuver for entering NRHO. Comparing two schemes \cite{kikuchiComparisonTransferTrajectory2024}: the NRHOI of the [Indirect Transfer (IDT)](/en/glossary/orbits/indirect-transfer/) is applied at a true anomaly of 160°, contains a large non-velocity-direction component, and costs about 240 m/s. The perilune rendezvous method (PRM) is applied along the velocity direction at perilune and costs only about 55 m/s. PRM first brakes at perilune into a long elliptical lunar orbit, waits about two weeks until the orbital plane aligns with the NRHO, then inserts and directly rendezvous with Gateway in one maneuver.
- Earth↔NRHO: IDT about 5.8 days/593 m/s (including TLI), PRM about 18.3 days/545 m/s, WSB transfer >100 days but only 60–100 m/s \cite{kikuchiComparisonTransferTrajectory2024}. The sGTO↔southern L2 NRHO low-thrust transfer treats the stable manifold as a long coasting arc, on the order of 93 days/1541 m/s \cite{singhLowthrustTransfersSouthern2021}.
- NRHO↔DRO: two-impulse transfers exploit symmetry to simplify the search and can reach 184–248 m/s via perilune flyby and Lyapunov-like orbits \cite{wangTransfersNRHOsDROs2021}. Using manifolds of neighboring bifurcated families gives about 20 days and 200 m/s, with eclipse avoidance throughout \cite{zimovan-spreenDynamicalStructuresNearby2022}.
- Gateway↔elsewhere: bidirectional low-thrust transfers under a high-fidelity ephemeris model between Gateway (9:2 NRHO) and low lunar orbit take about 36 days, and between Gateway and LEO about 144–153 days \cite{pozziOptimalLowthrustOrbit2025}.
- Low-energy phasing \cite{liuRendezvousDockingOperations2025}: NRHOs lack well-defined invariant manifolds, so the maximum-stretch direction of the Cauchy-Green tensor is used instead to construct escape/approach flows and find their intersections, achieving phase matching between the chaser and target station and significantly saving fuel compared with impulsive phasing.

## Terminology Variant Comparison

| Term | Meaning | Source |
|------|---------|--------|
| 9:2 NRHO | L2 southern resonant member with 9 revolutions / 2 synodic months, Gateway nominal orbit | \cite{spreenTrajectoryDesignTargeting2021} |
| Sun-resonant NRHO | Another description of solar resonance; the reference is actually the lunar synodic period | \cite{gaoLowthrustStationkeepingControl2023} |
| NRHOI | Insertion maneuver into NRHO (PRM along velocity at perilune / IDT at true anomaly 160°) | \cite{kikuchiComparisonTransferTrajectory2024} |
| NRHO transfer | Transfer with NRHO as departure or arrival orbit | \cite{pozziOptimalLowthrustOrbit2025} |
| QPT | Quasi-periodic torus around NRHO, used for escort flight | \cite{capannoloModelPredictiveControl2023} |
| L2NH / L2SH | L2 northern / southern NRHO (resonant navigation constellation context) | \cite{heDesignCislunarNavigation2025} |

## Related Concepts

- [Indirect Transfer](/en/glossary/orbits/indirect-transfer/)
- [Powered Lunar Swingby (PLSB)](/en/glossary/orbits/plsb/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Trajectory Correction Maneuver (TCM)](/en/glossary/orbits/tcm/)
- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
- [Missed Thrust Event (MTE)](/en/glossary/orbits/missed-thrust-event/): impact and recovery of thrust interruption during low-thrust spiral insertion into NRHO
