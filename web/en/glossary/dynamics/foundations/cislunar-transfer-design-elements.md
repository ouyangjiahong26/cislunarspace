---
title: Cislunar Transfer Design Elements
description: The classification system, transfer cost metrics, impulsive transfer methods, flyby gravity-assist mechanisms, phasing methods, and orbit databases of cislunar transfer orbits. Covers core design concepts including Jacobi-energy classification (direct/low-energy transfer), two-/multi-impulse transfers, Hohmann-like transfers, direct fly-by transfers, apsidal transfer, and preceding/receding phasing.
keywords: cislunar transfer, transfer orbit classification, transfer cost, two-impulse transfer, multi-impulse transfer, Hohmann-like transfer, direct fly-by transfer, DFBT, apsidal transfer, phasing, transfer leg, Cislunar Transfer, Transfer Classification, Phasing, Transfer Cost, Trajectory Database, Earth-Moon Transfer Design
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-05
wechatShare:
  title: Cislunar Transfer Design Elements
  desc: Cislunar transfer classification, cost, impulsive methods, and phasing methods
  image: /logo.png
og:
  title: Cislunar Transfer Design Elements Explained | Term Definition
  description: The classification system, transfer cost metrics, impulsive transfer methods, flyby gravity-assist mechanisms, phasing methods, and orbit databases of cislunar transfer orbits. Covers Jacobi-energy classification (direct/low-energy transfer), two-/multi-impulse transfers, and Hohmann-like transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cislunar Transfer Design Elements Explained | Term Definition
  description: The classification system, transfer cost, impulsive transfer methods, and phasing methods of cislunar transfer orbits.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/cislunar-transfer-design-elements/
related:
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
  - ref: fundamentals/cislunar-space
    relation: related
---

# Cislunar Transfer Design Elements

> Author: 天疆说
>
> Website: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Cislunar transfer design elements refer to the sum of engineering concepts that must be considered when planning a spacecraft's transfer from one orbit to another in cislunar space, including classification systems, cost metrics, maneuver methods, auxiliary gravity-assist strategies, and phase adjustment methods. These elements constitute the toolbox for cislunar transfer mission design. Unlike [low-energy transfer](/glossary/dynamics/libration-point-orbits/low-energy-transfer/), which focuses on the natural dynamics of invariant manifolds, the design elements cover the engineering implementation of various transfer modes from impulsive chemical propulsion to flyby gravity assists.

## Classification System of Cislunar Transfers

Cislunar transfer orbits can be divided into two major categories according to Jacobi energy and flight time \cite{liangClassificationCislunarTrajectories2016}:

- Direct transfer: the spacecraft's Jacobi energy is far below $C_1$ (i.e., $C \ll C_1$), with a flight time of 2--6 days. Because energy is sufficient, the zero-velocity surface is fully open, and the spacecraft can complete the Earth-Moon transfer along an approximately two-body orbit; a braking impulse (about 0.6--0.8 km/s) must be applied at arrival.

- Low-energy transfer: $C$ is slightly below $C_1$ but above $C_2$, i.e., $C_2 < C < C_1$, so the neck at $L_1$ is just open. The flight time is as long as tens to over a hundred days, but the capture impulse required at arrival is greatly reduced or even zero.

In a grid scan of the Poincaré section, initial conditions can be classified into five categories according to the spacecraft's final behavior in the lunar region \cite{sousa-silvaFastEarthMoon2018}: good capture (G), low-orbit capture (L), high-orbit capture (H), lunar impact (C), and escape (O). This classification provides a quantitative framework for screening candidate solutions for low-energy transfers.

### Transfer Orbit Family

In the restricted three-body or four-body model, a set of transfer orbits with the same dynamical symmetry and topological structure forms a transfer orbit family. These orbits are indexed by continuous parameters (such as a velocity component at the Poincaré section). Wei Bingwei and Li Yinshan found in 2017 that there are at least 16 families of low-energy Earth-Moon transfer orbits passing near the Moon, and the families differ significantly in departure epoch, flight time, $\Delta v$ cost, and perilune altitude distribution \cite{WeiBingWeiJingGuoYueQiuPangJinDeDiNengDiYueZhuanYiGuiDao2017}. The concept of orbit families means that global search no longer needs to blindly sample the continuous parameter space, but can search family by family, greatly improving efficiency.

## Transfer Cost

Transfer cost refers to the total velocity increment $\Delta v_{\text{total}}$ required to complete the orbit transfer, equal to the sum of the departure impulse $\Delta v_{\text{dep}}$ and the insertion impulse $\Delta v_{\text{ins}}$:

$$
\Delta v_{\text{total}} = \Delta v_{\text{dep}} + \Delta v_{\text{ins}}
$$

Transfer cost is a core metric for selecting parking orbits in cislunar space (such as DRO, NRHO, and halo orbits), and directly determines propellant requirements. Zhang et al. pointed out in 2021 that for the same starting DRO, direct transfers and low-energy transfers can differ in cost by more than 400 m/s. Transfer cost is usually presented together with flight time as a Pareto front ($\Delta v$--TOF Pareto front), helping mission designers make trade-offs between timeliness and fuel.

### Transfer Orbit Database

For sets of transfer trajectories generated by Monte Carlo trajectory shooting or grid search, a transfer orbit database can be established to store key states and parameters, enabling fast queries and maneuver planning; this method is found in Chao et al., 2022. The database method is particularly suitable for scenarios where missions require real-time or near-real-time maneuver decisions (such as situational awareness, rendezvous planning, and debris avoidance).

## Impulsive Transfer Methods

### Two-Impulse / Double-Pulse Transfer

The two-impulse transfer is a classic application of Lambert's problem: one velocity impulse is applied at the initial orbit and one at the final orbit \cite{ZhaoHongQianJiYuDongTaiGuiHuaDeYueMianDingDianZhaoLuKuaiSuZhiDaoFangFa2021}. The first impulse causes the spacecraft to leave the initial orbit and enter the transfer orbit, and the second impulse causes the spacecraft to match the target orbit velocity. The two-impulse method is simple in structure and physically intuitive, but it demands relatively large single-thrust magnitudes (the farther the target orbit or the shorter the flight time, the larger the impulse magnitude), so it is suitable for chemical propulsion missions.

### Multi-Pulse Transfer

The whole journey is divided into multiple maneuver points, and a velocity impulse is applied at each maneuver point so that the spacecraft transfers along a reference trajectory in segments; this is multi-pulse transfer \cite{YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023}. Compared with two-impulse transfers, multi-pulse schemes are closer to the chemical propulsion mode commonly used in engineering: by increasing the number of maneuvers, the magnitude of each impulse is reduced, allowing a trade-off between propellant consumption and transfer time.

### Hohmann-like Transfer

The Hohmann-like transfer is an Earth-Moon analogue of the classic Hohmann transfer: the apogee of the transfer orbit is raised from low Earth orbit to the altitude of a libration-point orbit, and a second maneuver is applied upon reaching apogee to complete insertion \cite{renk2010exploration}. This method is simple and intuitive but especially expensive for EML2 transfers: the spacecraft moves slowly at apogee while EML2 moves relatively fast in the inertial frame, resulting in a severe velocity mismatch. Therefore, the Hohmann-like method is usually not the first choice for cislunar low-energy transfers, but its simplicity makes it a baseline scheme for teaching and preliminary estimates.

### Apsidal Transfer

A transfer between coplanar elliptical orbits achieved by rotating the line of apsides of an elliptical orbit \cite{ZhangRenWeiWeiXingGuiDaoZiTaiDongLiXueYuKongZhi1998}. In two-body mechanics, the apsidal transfer is the optimal two-impulse scheme for changing the perigee/apogee position while preserving the orbit shape; it is widely used in classical satellite orbit maintenance, but its applicability in the three-body environment is limited.

### Quasi-Circular Transfer

The process in which a low-thrust vehicle slowly spirals between nearly circular orbits. Because the thrust is extremely low (of electric propulsion magnitude), the orbit remains approximately circular throughout the transfer. Edelbaum's analytical formulas can be used to estimate the required velocity increment and transfer time, avoiding the computational cost of revolution-by-revolution numerical integration \cite{kluever1997nuclear}.

## Flyby Gravity-Assist Transfers

### Direct Fly-By Transfer (DFBT)

A transfer method using lunar gravity assist: after passing lunar perilune, the spacecraft flies directly along a shorter path to the target libration-point orbit and performs an insertion maneuver. Compared with indirect flyby transfers (first entering the libration-point region, adjusting energy, then entering the target orbit), DFBT has a shorter transfer time but may require a larger insertion velocity increment, representing a typical trade-off between time and fuel.

### Close Lunar Flyby Out-of-Plane Transfer

A low-energy transfer method that uses the out-of-plane velocity component generated by a close lunar flyby in place of the departure impulse to provide orbital plane inclination change \cite{zhangTransfersLunarDROs2021}. In low-energy transfers from DRO to Earth orbits, the out-of-plane component of the departure impulse can be as low as within 5 m/s, while a close flyby can provide more than 200 m/s of velocity change in the $z$ direction. This makes the low-energy transfer cost barely rise with increasing target orbit inclination, whereas the cost of traditional direct transfers increases substantially because the out-of-plane impulse grows with inclination.

### System-to-System Transfer

In the Sun-Earth-Moon four-body problem, the technique of transferring a spacecraft from a libration-point orbit of the Earth-Moon system to a libration-point orbit of the Sun-Earth system (or vice versa) \cite{howellTransfersEarthMoon2006}. The core idea is to decompose the four-body problem into two overlapping three-body problems and find common points of the manifold tubes of the two systems on the Poincaré section, achieving low-cost or even zero-fuel cross-system transit.

## Phasing

Phasing is an orbit control technique that makes a spacecraft reach the same position as a target spacecraft (or target phase point) on the target orbit. For phasing of DRO-type periodic/quasi-periodic orbits:

- Preceding phasing: the phasing orbit reaches the target point earlier than the target spacecraft; in DRO phasing, the orbital path lies inside the DRO.

- Receding phasing: the arrival time is later than that of the target spacecraft, and the orbital path lies outside the DRO; the achievable phasing range is usually larger than that of preceding phasing (impulsive phasing method for cislunar distant retrograde orbits) \cite{ZhaoMingXuDiYueYuanJuChiNiXingGuiDaoMaiChongDiaoXiangFangFa2024,YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023}.

## Transfer Leg

After an ultra-long-flight-time low-thrust transfer is split into multiple segments, the optimal arc between two adjacent stitching points is called a transfer leg \cite{patrickHybridOptimizationHighfidelity2023}. Each segment independently solves a two-point boundary value problem, and at the stitching points only state continuity is enforced while costate jumps are allowed (within coast arcs). The segmentation strategy decomposes an ultra-long problem with extremely poor convergence into several independently solvable subproblems, and is a key technology for transfer optimization under extremely low thrust acceleration.

### Typical Application Examples

Energy-dissipation L1 transfer: a strategy for sending an end-of-life GEO satellite to the Moon: first, low thrust sends the satellite into a low-energy Earth-Moon transfer; after reaching the lunar region, low thrust gradually reduces the spacecraft's energy (increasing $C$) until the neck closes to achieve permanent capture. DRO low-energy capture: using the weak stability boundary mechanism, with solar perturbation and lunar gravity assist, a very small impulse sends the spacecraft into a distant retrograde orbit (DRO) \cite{wangMechanismAnalysisDRO2025}.

## Related Concepts

- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)

- [Low-Energy Transfer](/glossary/dynamics/libration-point-orbits/low-energy-transfer/)

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Invariant Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Lambert's Problem](/glossary/fundamentals/lamberts-problem/)

- [Earth-Moon Transfer Orbit](/glossary/orbits/earth-moon-transfer-orbit/)

- [Two-Point Boundary Value Problem (TPBVP)](/glossary/dynamics/numerical-methods/tpbvp/)

- [Poincaré Section](/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Jacobi Integral](/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Weak Stability Boundary (WSB)](/glossary/dynamics/libration-point-orbits/wsb/)

- [Distant Retrograde Orbit (DRO)](/glossary/orbits/distant-retrograde-orbit-dro/)

- [Cislunar Space](/glossary/fundamentals/cislunar-space/)

- [Halo Orbit](/glossary/orbits/halo-orbit/)

## References

- Chao et al., 2022, Trajectory database generation for cislunar space domain awareness, bibliographic details to be completed
