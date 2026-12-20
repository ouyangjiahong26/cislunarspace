---
title: Stationkeeping
description: The control process of compensating navigation errors, execution errors, and environmental perturbations so a spacecraft stays on its nominal orbit for the long term. Libration-point orbits are inherently unstable and require periodic small velocity increments using strategies such as target-point methods, Floquet mode control, optimal control, and model predictive control; cislunar missions from ARTEMIS to Gateway rely on it as a core operation.
keywords: stationkeeping, station keeping, orbit maintenance, libration point orbit, halo orbit, NRHO, DRO, Lissajous orbit
author: 天疆说
date: 2026-10-01
lastUpdated: 2026-11-06
wechatShare:
  title: Stationkeeping
  desc: Your one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Stationkeeping Explained | Term Definition
  description: The control process of compensating navigation errors, execution errors, and environmental perturbations so a spacecraft stays on its nominal orbit for the long term. Libration-point orbits are inherently unstable and require periodic small velocity increments using strategies such as target-point methods, Floquet mode control, optimal control, and model predictive control.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Stationkeeping Explained | Term Definition
  description: The control process of compensating navigation errors, execution errors, and environmental perturbations so a spacecraft stays on its nominal orbit for the long term. Libration-point orbits are inherently unstable and require periodic small velocity increments using strategies such as target-point methods, Floquet mode control, optimal control, and model predictive control.
  image: /logo.png
permalink: /en/glossary/orbits/stationkeeping/
aliases:
  - 轨道保持
  - 位置保持
  - 轨道维持
  - stationkeeping
  - station keeping
  - orbit maintenance
related:
  - ref: orbits/halo-orbit
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/lissajous-orbit
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: dynamics/libration-point-orbits/lbmpc
    relation: related
---

# Stationkeeping

## Definition

Stationkeeping is the control process of periodically applying small velocity-increment corrections to compensate for navigation errors, maneuver execution errors, and environmental perturbations so a spacecraft remains near its nominal orbit over the long term; it is also often called orbit maintenance or position keeping. Most periodic orbits near Earth-Moon libration points are linearly unstable: errors grow exponentially along unstable directions on short divergence timescales, so regular maintenance is required, which constrains maneuver locations and operation windows \cite{foltaEarthMoonLibration2014}. Maintenance of periodic orbits such as halo orbits can be designed with linear periodic control theory, transforming the time-varying dynamics into a form convenient for synthesis \cite{XuMingHaloGuiDaoWeiChiDeXianXingZhouQiKongZhiCeLue2008}.

## Method Families

- Target-point methods and on-orbit validation: corrections are applied relative to preselected target points on the nominal orbit. ARTEMIS, as one of the first Earth-Moon libration-point orbiters, completed on-orbit validation of such maintenance strategies \cite{foltaStationkeepingFirstEarthmoon2012}. The theory, modeling, and operational experience of Earth-Moon libration-point orbit maintenance have been systematically summarized \cite{foltaEarthMoonLibration2014}.
- Floquet modes and optimal control: eigendecomposition of the monodromy matrix identifies unstable directions, confining corrections to a few sensitive axes, which are then combined with optimal control or reduced-order methods to reduce propellant consumption \cite{cuevasdelvalleOptimalFloquetStationkeeping2023}.
- Low-cost maintenance of near-rectilinear halo orbits: high-fidelity simulations accounting for orbit determination errors, perturbations, and thrust noise yield dual-strategy maintenance schemes with real-time trajectory divergence warnings \cite{guzzettiStationkeepingAnalysisSpacecraft2017}. Long-term maintenance strategies for Gateway are further standardized \cite{muralidharanStationkeepingEarthmoonRectilinear2021}, and full-state target model predictive control moves maneuver planning online \cite{shimaneStationkeepingNearrectilinearHalo2025}.
- Low-thrust maintenance: continuous low thrust replaces impulsive corrections, and feedback control laws achieve low-thrust stationkeeping on near-rectilinear halo orbits \cite{gaoLowthrustStationkeepingControl2023}.
- Formation keeping on stable orbits: distant retrograde orbits are stable over the long term, but close formations still require periodic maneuvers to bound uncertainty propagation in relative motion \cite{aoStationkeepingStrategiesClose2024}.

## Related Concepts

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Lyapunov-Based Model Predictive Control (LBMPC)](/en/glossary/dynamics/libration-point-orbits/lbmpc/)
