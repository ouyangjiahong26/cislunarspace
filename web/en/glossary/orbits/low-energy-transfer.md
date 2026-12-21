---
title: Low-Energy Transfer
description: 'A collective term for Earth-Moon transfer orbits that save energy relative to Hohmann transfer at the cost of longer flight time. Three technical routes explain the energy-saving mechanism: invariant manifolds, the weak stability boundary, and ballistic capture. The literature uses three low-energy criteria: total ΔV, instantaneous eccentricity, and two-body energy at arrival.'
keywords: low-energy transfer, Low-Energy Transfer, invariant manifold, weak stability boundary, ballistic capture, Earth-Moon transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Low-Energy Transfer
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Low-Energy Transfer Explained | Term Definition
  description: 'A collective term for Earth-Moon transfer orbits that save energy relative to Hohmann transfer at the cost of longer flight time. Three technical routes explain the energy-saving mechanism: invariant manifolds, the weak stability boundary, and ballistic capture. The literature uses three low-energy criteria: total ΔV, instantaneous eccentricity, and two-body energy at arrival.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Low-Energy Transfer Explained | Term Definition
  description: 'A collective term for Earth-Moon transfer orbits that save energy relative to Hohmann transfer at the cost of longer flight time. Three technical routes explain the energy-saving mechanism: invariant manifolds, the weak stability boundary, and ballistic capture. The literature uses three low-energy criteria: total ΔV, instantaneous eccentricity, and two-body energy at arrival.'
  image: /logo.png
permalink: /en/glossary/orbits/low-energy-transfer/
related:
  - ref: orbits/ballistic-lunar-transfer
    relation: related
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
  - ref: orbits/lmo
    relation: related
---

# Low-Energy Transfer

## Definition and Criteria

Low-energy transfer is a collective term for Earth-Moon transfer orbits that consume less energy than Hohmann transfer but take longer \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010,ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}. Three low-energy criteria coexist in the literature and should be specified when citing:

- Cost criterion: total ΔV is lower than that of a Hohmann transfer between the same endpoints. The magnitude depends on the endpoints: WSB transfers save about 18% compared with Hohmann \cite{belbrunoSunperturbedEarthtomoonTransfers1993}, typically 80–270 m/s (the example cited in \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} is about 150 m/s; \cite{sousa-silvaFastEarthMoon2018} gives about 80 m/s). Reference lower bound: Sweetser estimated the global minimum ΔV in the CR3BP from a 167 km Earth circular orbit to a 100 km lunar circular orbit to be about 3.72 km/s. Low-energy transfers that include solar perturbations can go below this CR3BP theoretical lower bound \cite{andersonSurveyBallisticTransfers2012}.
- Geometric criterion: the instantaneous eccentricity remains below 1 throughout the transfer, meaning the spacecraft always stays in a two-body bound (elliptical) state relative to the Earth/Moon. A Hohmann transfer arrives near the Moon with hyperbolic velocity and can never be ballistically captured \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010,xuConstructionLowenergyCislunar2013}.
- Arrival energy criterion: when approaching the Moon, the two-body (Keplerian) energy relative to the Moon changes from positive to negative \cite{topputoOptimalTwoimpulseEarth2013a,parker2014low}; see [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/).

In terms of time, low-energy transfers typically take 2.5–5 months \cite{belbrunoSunperturbedEarthtomoonTransfers1993,parker2014low}, compared with about 3 days for Hohmann transfer.

## Three Technical Routes

Low-energy transfer is not a single technique but three interlocking routes:

1. Invariant manifold route (within the Earth-Moon system): Conley \cite{conleyLowEnergyTransit1968} established the orbit classification of the neck region of libration points (transit/non-transit/asymptotic/periodic orbits, with manifolds as separators). Koon et al. patched the manifold tubes of the Sun-Earth and Earth-Moon CR3BPs in a Poincaré section; trajectories continuous in both position and velocity are low-energy transfers (\cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} notes that this solved a theoretical problem that had troubled celestial mechanics for more than a decade). Internal transfers purely inside the Earth-Moon system require no solar perturbation and can be defined within the Earth-Moon three-body model \cite{topputoOptimalTwoimpulseEarth2013a}.
2. WSB/exterior route: a lunar gravity assist takes the spacecraft out to the Earth's weak stability boundary (about 4 times the Earth-Moon distance); the dynamical sensitivity of this region is exploited to connect with near-zero maneuvers to a ballistic capture orbit on the lunar WSB \cite{belbrunoSunperturbedEarthtomoonTransfers1993}. See [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/).
3. Ballistic capture is a mechanism at the arrival end rather than an independent route: both the WSB route and the manifold route end in ballistic capture: aiming at a region inside the stable manifold tube of the Earth-Moon L2 Lyapunov orbit, that is, constructing an orbit that is ballistically captured by the Moon \cite{rossDynamicalSystemsThreebody2022}.

The three routes are unified by Belbruno \cite{belbrunoWeakStabilityBoundary2010}: within a certain energy range, points in the secondary body's WSB are exactly points on the stable manifold of L1/L2 Lyapunov orbits where the radial velocity is zero and the Keplerian energy relative to the secondary body is negative.

## Invariant Manifold Tubes and Dynamical Channels

The mathematical core of low-energy transfer is the stable manifold $\mathbf{W}^s$ and unstable manifold $\mathbf{W}^u$ of periodic orbits (Lyapunov or halo orbits) around libration points in the CR3BP. Let $\mathbf{X}_0$ be a point on the periodic orbit and $\Phi(T, 0)$ its monodromy matrix; its eigenvectors $\mathbf{v}^s$ (corresponding to eigenvalue $|\lambda_s| < 1$) and $\mathbf{v}^u$ (corresponding to $|\lambda_u| > 1$) give the stable and unstable directions at that point, respectively. Starting from each point on the periodic orbit, applying a small perturbation along $\mathbf{v}^s$ and integrating backward yields a trajectory on the stable manifold tube. Applying a perturbation along $\mathbf{v}^u$ and integrating forward yields a trajectory on the unstable manifold tube. Such trajectories as a whole family form a tubular structure in state space: the invariant manifold tube. In the synodic frame, unstable tubes eject spacecraft near the Moon, while stable tubes draw in spacecraft from near Earth; the key design step is finding where stable and unstable tubes intersect on a Poincaré section\cite{andersonComparisonLowenergyLunar2013}.

### Ballistic Arc

An arc flying along an invariant manifold tube is called a ballistic arc: the spacecraft applies no thrust and is acted on only by the gravity of the celestial bodies. In the CR3BP the Jacobi constant is conserved along a ballistic arc. A complete low-energy transfer trajectory alternates ballistic arcs and thrust arcs; thrust arcs adjust energy so that manifolds of different systems or energy levels match at the section, see Ren et al. 2012.

### Neck Transit and Transit Gates

In the topology of the zero-velocity surface, the $L_1$ and $L_2$ libration points are gateways connecting different realms. When the Jacobi constant satisfies $C_2 < C < C_1$, a transit gate opens at $L_1$: the spacecraft can pass through it and move freely between the Earth region and the Moon region\cite{campanaLowenergyEarthMoon2024}. When $C$ is further lowered to $C_3 < C < C_2$, a gate also opens at $L_2$, providing a channel to outer space. These gates form dynamical channels in state space, used in spacecraft transfer design and explaining migration of meteors and comets in the solar system\cite{belbrunoCaptureDynamicsChaotic2004}.

### Transitability

Transitability is a binary indicator proposed by Cox et al. (2021): under a given combination of low-thrust acceleration, thrust angle, and low-thrust Hamiltonian, whether a feasible orbit exists that crosses the $L_1/L_2$ gate. Transitability true means inter-region transit is achievable without costly maneuvers, while false means it is impossible under that parameter combination, providing a preliminary screening tool for low-thrust orbit search.

## Interplanetary Superhighway and Low-Energy Transfer Gateway

The Interplanetary Superhighway (IPS) is the interplanetary-scale extension of low-energy transfer proposed by Lo in 2002\cite{loInterPlanetarySuperhighwayOrigins2003}. Its core idea is to patch together invariant manifolds of libration-point orbits of different three-body systems to form a low-energy transport network spanning the inner planets and extending toward the outer planets. A typical trajectory enters the stable manifold tube of a Sun-Earth $L_1/L_2$ halo orbit, drifts along the manifold near the libration point, applies a small impulse on a Poincaré section to jump to another three-body system's manifold tube, and finally arrives near the target body. Impulses only connect manifold tubes while most of the flight is unpowered coasting. NASA's Genesis and MAP (now WMAP) missions are practical IPS applications. At the Earth-Moon scale, the corresponding concept is often called the gravitational superhighway or Earth-Moon low-energy transfer corridor.

The Low-Energy Transfer Gateway (LETG) is a specific concept in weak stability boundary transfers: on the DRO capture projection plane, the intersection region where the transfer orbit and the DRO capture orbit achieve mechanical energy matching\cite{wangMechanismAnalysisDRO2025}. It characterizes from an energy perspective where insertion into a DRO saves the most fuel.

## Limitations

- Transfer time: low-energy transfers usually require 80 to 120 days in the Earth-Moon system, while direct transfers require only 3 to 5 days, making time cost the primary factor limiting engineering applications.
- Transfer windows: constrained by Sun-Earth-Moon relative geometry, usually only a few days per month are available.
- Numerical sensitivity: the manifold tube region, especially near the necks, is extremely sensitive to initial conditions, and small perturbations cause rapid divergence, increasing navigation and orbit determination difficulty.
- Launch energy: some schemes require a larger initial energy at departure, such as the large elliptical orbit needed to enter the weak stability boundary.

## Classification

- By trajectory geometry \cite{topputoOptimalTwoimpulseEarth2013a}: exterior transfers have apogee about 4 times the Earth-Moon distance, and the apogee must lie in the second or fourth quadrant of the geocentric frame (x axis pointing away from the Sun). Interior transfers lie mostly inside the lunar orbit and can use resonances to shorten the time.
- By libration point used \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}: L1 point manifolds give the inner-capture type (always inside the Earth-Moon system, shorter time). L2 point manifolds give the outer-capture type (= WSB route, requires solar gravity assist, longer time).
- By object crossed \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}: LL1 transit (minimum-energy transfer), LL1-Halo transit, LL2 transit (inner/outer, outer being WSB), LL2-Halo transit.
- By mission profile \cite{parker2014low}: direct (3–6 days), direct-staging (2–10 weeks), direct to Earth-Moon L1 (1–5 weeks), low-thrust (several months), low-energy (2.5–4 months).

## Design Methods and Numerical Results

- Two-impulse all-ballistic solution: global optimum 82.6 days, 3769 m/s \cite{topputoOptimalTwoimpulseEarth2013a}. Exterior transfer with one lunar gravity assist: 162 days, 3775 m/s \cite{campanaLowenergyEarthMoon2024}.
- Three/four-impulse schemes (EML1 Halo to GEO direction) \cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024}: three-impulse energy optimum 1.55 km/s/40 days. Four-impulse 1.47 km/s/48 days: redirect at the velocity minimum point of the unstable manifold and decelerate at the maximum point, with one maneuver each at the start and end of the Lambert arc.
- A single stable manifold directly connecting low-Earth and low-lunar orbits: total ΔV about 3921 m/s, 62 days \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}.
- Two-level optimization for cross-system manifold patching: minimum patching-point impulse about 12.6 m/s \cite{LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}.

## Mission Applications

Earth-Moon system: Hiten (1991, first WSB/ballistic capture transfer), GRAIL (2011, first mission to use low-energy transfer as the main mission phase and perform lunar orbit insertion directly), ARTEMIS (2010, low-energy transfer to libration-point orbits \cite{foltaApplicationsMultibodyDynamical2012}; it used a near-ballistic transfer with statistical corrections and small deterministic maneuvers). Sun-Earth reference: Genesis. SMART-1 combines low thrust with the WSB concept \cite{parker2014low,rossDynamicalSystemsThreebody2022}.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| Low-energy transfer orbit (LET) | Same as low-energy transfer. Abbreviated LET in the literature | \cite{fantinoNoteLibrationPoint2010} |
| Low-energy lunar transfer | 2.5–4 month Earth-Moon transfer using solar gravity | \cite{parker2014low} |
| Exterior transfer | Low-energy transfer with apogee about 4 times the Earth-Moon distance | \cite{topputoOptimalTwoimpulseEarth2013a} |
| Outer-capture type / inner-capture type | Classified by the libration point used (L2/L1) | \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023} |
| Three/four-impulse low-energy transfer | Manifold velocity-extremum maneuvers + Lambert arc patching scheme | \cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024} |
| Lunar ballistic transfer orbit | Alias of WSB transfer (minimum energy about 3787 m/s, about 100 days; crewed lunar landing should use Hohmann because of the long duration) | \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016} |

## Related Concepts

- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
- [Earth-Moon Transfer Orbit](/en/glossary/orbits/earth-moon-transfer-orbit/)
- [Low Mars Orbit (LMO)](/en/glossary/orbits/lmo/)
- [Ballistic Escape](/en/glossary/dynamics/foundations/ballistic-escape/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Invariant Manifold Tube](/en/glossary/dynamics/libration-point-orbits/flow-tube/)
- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)
- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Space Manifold Dynamics](/en/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
