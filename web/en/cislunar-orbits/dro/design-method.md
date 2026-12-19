---
title: DRO Design Methods
description: Initial condition search, Floquet mode analysis, ephemeris lifting and orbit maintenance design for distant retrograde orbits.
wechatShare:
  title: DRO Design Methods
  desc: Initial condition search, Floquet mode analysis, ephemeris lifting and orbit maintenance design for distant retrograde orbits.
  image: /logo.png
keywords: DRO design, initial condition search, Floquet analysis, ephemeris lifting, orbit maintenance
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/dro/design-method/
---

> Author of this article: 天疆说
>
> Editing source of this article: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# DRO Design Methods

## Initial Condition Search

Initial condition search for DRO is the first step in orbit design. In the CR3BP model, DRO initial conditions are usually chosen at the periapsis or apoapsis state of the orbit in the rotating coordinate system.

### Grid Search Method

A direct search method is grid search in phase space:

1. Select grid points in the $(x, \dot{x}, C_J)$ parameter space
2. For each grid point, numerically integrate for one period $T$
3. Check the periodicity condition: $\mathbf{X}(T) - \mathbf{X}(0) \approx \mathbf{0}$

This method requires large computation, but for orbits with clear geometric features such as DRO, near-elliptic analytic approximations can be used as prior knowledge to narrow the search range \cite{kimuraAnalyticalExpressionDistant2019}.

### Continuation Method

A more efficient method is to use continuation (Continuation) starting from a known periodic orbit:

1. Start from a known Lyapunov orbit or DRO boundary orbit
2. Gradually vary $C_J$ or the amplitude parameter
3. Use the shooting method in each step to correct the periodicity condition

Because DRO and Lyapunov orbits share a common-origin branch relationship, one can gradually continue from the L1/L2 Lyapunov orbit family to the DRO family \cite{ChenGuanHuaDiYueKongJianDeYuanJuChiNiXingGuiDaoZuJiQiFenChaYanJiu2022}.

## Floquet Mode Analysis

For a computed DRO, Floquet mode analysis is needed to evaluate its stability. Floquet theory gives the eigenvalues of the single-period state transition matrix $\mathbf{M}(T)$, namely the Floquet multipliers:

$$\mathbf{M}(T)\mathbf{v} = \lambda \mathbf{v}$$

DRO is characterized by Floquet multipliers lying near the unit circle and distributed in conjugate pairs, indicating that DRO has marginal stability, i.e., neutral stability, in the CR3BP model \cite{YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023}.

The existence of an unstable multiplier $|\lambda| > 1$ indicates that this DRO family will gradually diverge under perturbations and requires orbit maintenance.

## Ephemeris Lifting

DRO initial conditions obtained from the CRTBP model need to be "lifted" to the real ephemeris environment, i.e., JPL DE440 or a higher-precision ephemeris model. The ephemeris lifting process:

1. CRTBP propagation: propagate for one period in the CRTBP model to obtain the exact periodic orbit
2. State mapping: map the CRTBP state to the time coordinate system of the real ephemeris
3. Numerical verification: verify the quasi-periodicity of the orbit in the real ephemeris model
4. Deviation correction: if the orbit does not satisfy periodicity in the real ephemeris, perform iterative correction

Typical ephemeris lifting deviations are on the order of about 1 to 10 km in orbit position and about minutes per period in period, which can be iteratively corrected in the ephemeris model by algorithms such as adaptive two-level differential correction \cite{chenCalculatingQuasiperiodicDistant2024}.

## Orbit Maintenance Design

Station-keeping design for DRO needs to consider the following factors:

### Maintenance Strategy

DRO's low maintenance ΔV budget is about 5 to 20 m/s per year; simple impulsive maintenance based on sensitivity analysis can meet the requirements \cite{AoHaiYueYuanJuChiNiXingGuiDaoDeJinJuChiBianDuiGuiDaoBaoChiCeLue2024}:

- Maintenance frequency: usually a small correction every 1-2 weeks, $\Delta V \approx 0.5-2$ m/s
- Correction direction: correction is performed along the direction of the orbit's unstable Floquet mode
- Timing selection: correction is performed at the velocity extremum point of the orbit, i.e., the point of minimum kinetic energy

### Maintenance ΔV Budget Breakdown

| Perturbation Source | Contribution to Maintenance ΔV |
| -------- | ------------------ |
| Solar gravity | 3-8 m/s/year |
| Lunar non-spherical gravity | 1-3 m/s/year |
| Solar radiation pressure | 0.5-2 m/s/year |
| Others | < 1 m/s/year |

The contributions of the two perturbation sources, solar gravity and solar radiation pressure, in the table vary with orbit configuration and spacecraft area-to-mass ratio; systematic studies have given the influence characteristics of these two perturbation sources \cite{WangXinTaiYangYinLiHeTaiYangGuangYaLiDuiDiYueYuanJuChiNiXingGuiDaoDeYingXiangTeXingYanJiu2025}.
