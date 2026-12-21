---
title: Station-Keeping / Orbit Maintenance
description: 'Control operations that keep a spacecraft near a nominal orbit under three-body perturbations: covering the three cislunar orbit types NRHO/DRO/Halo, the two modes of impulsive and continuous thrust, the four strategies of target point / Floquet / DLQR / x-axis control, and the cross-orbit annual cost comparison data of Zhang & Wang 2022.'
keywords: station-keeping, Station-Keeping, station keeping, cislunar space, NRHO, DRO, halo orbit, libration point, target point method, Floquet mode, DLQR, impulsive station-keeping, annual station-keeping cost, solar radiation pressure
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-05
wechatShare:
  title: Station-Keeping / Orbit Maintenance
  desc: Control operations that keep a spacecraft near a nominal orbit under three-body perturbations, covering strategies, costs, and engineering constraints.
  image: /logo.png
og:
  title: Station-Keeping Explained | Term Definition
  description: 'Control operations that keep a spacecraft near a nominal orbit under three-body perturbations: covering the three cislunar orbit types NRHO/DRO/Halo, the two modes of impulsive and continuous thrust, the four strategies of target point / Floquet / DLQR / x-axis control, and the cross-orbit annual cost comparison data.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Station-Keeping Explained | Term Definition
  description: 'Control operations that keep a spacecraft near a nominal orbit under three-body perturbations: covering the three cislunar orbit types NRHO/DRO/Halo, the two modes of impulsive and continuous thrust, the four strategies of target point / Floquet / DLQR / x-axis control, and the cross-orbit annual cost comparison data.'
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/station-keeping/
related:
  - ref: orbits/tcm
    relation: related
---

# Station-Keeping / Orbit Maintenance

## Definition

Station-keeping (also called orbit maintenance or orbit keeping) refers to applying thrust maneuvers to a spacecraft to counteract drift caused by perturbations and keep its actual trajectory within the deviation range specified for the nominal orbit. In the two-body problem, station-keeping is mainly used to overcome dissipative forces such as atmospheric drag. In cislunar three-body space, station-keeping faces a dynamically new class of problems: many nominal orbits are themselves unstable (such as halo orbits around collinear libration points), and even without perturbations initial deviations grow exponentially with time constants as short as a few days; together with the long-term accumulation of perturbations such as solar gravity, solar radiation pressure (SRP), and non-spherical lunar gravity, continuous deviation of the spacecraft from the designed orbit is unavoidable\cite{foltaEarthMoonLibration2014}; related assessments are given in Zhang et al. 2022.

In engineering, station-keeping is not a one-time orbit correction but a periodic control loop throughout the entire mission life: the navigation system determines the orbit, the ground or onboard system computes correction maneuvers, the propulsion system executes impulses or continuous thrust, and the cycle repeats. The natural drift-correction interval between two maneuvers is called the impulse interval (or coast duration), with typical values ranging from 2 days to tens of days depending on orbit stability.

## Why Station-Keeping Is Needed: Perturbation Sources

In cislunar space, the perturbation sources driving orbit drift, ordered by magnitude, are as follows:

- Intrinsic divergence from orbit instability (primary driver): orbits near collinear libration points L1/L2 (halo, Lyapunov, and the large-amplitude branch of NRHO) have a pair of real Floquet multipliers, with unstable eigenvalue $\lambda > 1$, so that any initial deviation grows exponentially along the unstable manifold direction. For Earth-Moon halo orbits, the divergence time constant is about 5-14 days; the actual experience of the ARTEMIS mission is that a station-keeping maneuver is needed about once a week\cite{foltaSurveyEarthMoon2004,pavlakStrategyOptimalLongterm2012}.

- Solar gravity (third-body perturbation): near collinear libration points, the solar gravitational acceleration is of order $5 \times 10^{-6}$ m/s$^2$, the same order of magnitude as the drift induced by the unstable manifold.

- Solar radiation pressure (SRP): for spacecraft with typical area-to-mass ratios (such as Gateway class: area 50 m$^2$, mass 25.8 tonnes), the SRP acceleration is about $2 \times 10^{-7}$ m/s$^2$. Individually it is not large, but if the nominal orbit is constructed in a low-fidelity model without SRP (CR3BP), ignoring SRP leads to an additional station-keeping cost of 5-6 m/s per year, see Table 7 of Zhang et al. 2022\cite{PerformanceAnalysisImpulsive2022}.

- Non-spherical lunar gravity: for orbits with low perilune altitude (such as the NRHO, with perilune at only about 3200 km, very close to the Moon), high-order spherical harmonic terms (GRAIL model truncated to degree 8) significantly change the dynamics near perilune. Ignoring non-spherical lunar gravity raises the annual station-keeping cost of the NRHO from 1.63 to 3.68 m/s, see Zhang et al. 2022.

- Planetary perturbations: the influence of Jupiter's gravity is usually less than 1% and can be ignored or optionally retained in actual missions.

## Classification: Impulsive Thrust and Continuous Thrust

Divided into two major classes by how thrust is applied:

Impulsive Station-Keeping: maneuvers are applied as discrete velocity increments $\Delta V$ (impulses), and between two impulses the spacecraft drifts freely under natural dynamics. This is the mainstream approach in current engineering practice; ARTEMIS, Gateway, the Chang'E-4 relay satellite, and other missions all use impulsive station-keeping\cite{muralidharanStationkeepingEarthmoonRectilinear2021}. The mathematical form of impulsive station-keeping applies an instantaneous jump to the state at discrete times $t_k$:

$$
\mathbf{x}(t_k^+) = \mathbf{x}(t_k^-) + \begin{bmatrix} \mathbf{0} \\ \Delta \mathbf{v}_k \end{bmatrix}
$$

Continuous / Low-Thrust Station-Keeping: uses electric propulsion (such as Hall thrusters) to apply control continuously with small thrust. Mathematically, the control force $\mathbf{u}(t)$ enters the right-hand side of the equations of motion, and no instantaneous jump is assumed. Continuous thrust can cancel unstable components more finely and has greater potential in the fuel-optimal sense, but limited by the low thrust-to-weight ratio of current propulsion systems, actual missions still mainly use impulses\cite{zhangContinuousthrustStationkeepingCislunar2022}.

## Control Strategies

The following four strategies constitute the mainstream methodology of cislunar orbit maintenance, arranged by historical origin and engineering maturity:

### Target Point Method

Proposed by Howell and Pernicka in 1993. The core idea is to discretize the nominal orbit into a series of time-indexed target points $\{\mathbf{x}^*_k\}$, propagate the current deviation $\delta \mathbf{x}_k = \mathbf{x}_k - \mathbf{x}^*_k$ forward through the state transition matrix $\Phi(t_{k+1}, t_k)$ to predict position/velocity deviations at future target points, and then solve for the optimal impulse $\Delta \mathbf{v}$ by minimizing the performance index

$$
J = \Delta \mathbf{v}^T \mathbf{Q} \Delta \mathbf{v} + \sum_{i=1}^{n} (\mathbf{p}_i^T \mathbf{R}_i \mathbf{p}_i + \mathbf{v}_i^T \mathbf{S}_i \mathbf{v}_i)
$$

The simplest variant only drives the future position deviation to zero, with the expression $\Delta \mathbf{v} = -(\mathbf{B}_k^{k+1})^{-1}(\mathbf{A}_k^{k+1} \mathbf{p}_k + \mathbf{B}_k^{k+1} \mathbf{v}_k)$, where $\mathbf{A}, \mathbf{B}$ are blocks of the state transition matrix.

The target point method works well on DRO and halo orbits. Zhang et al. 2022 report that for a 2:1 DRO, the target point method considering a cost index has an annual cost of only 1.12 m/s. It may fail for the NRHO, however, because the dynamics in the NRHO perilune region are highly sensitive, and the linear prediction of the target point method becomes inaccurate under strongly nonlinear conditions.

### Floquet Mode Approach

It uses Floquet theory of periodic orbits: the eigenstructure of the monodromy matrix $\mathbf{M}$ distinguishes unstable, stable, and center modes. Applying a velocity increment along the unstable eigenvector at the impulse time exactly cancels the component of the current deviation along the unstable direction, eliminating divergence without wasting thrust in the stable/center directions, see Gómez et al. 2001 and Simó et al. 1987\cite{gomezDynamicsMissionDesign2001b}. Post-mission analysis of the ARTEMIS mission shows that the $\Delta V$ directions of the roughly 60 station-keeping maneuvers actually executed were highly aligned with the local stable eigenvector, implying that the optimal maneuver does not simply cancel the unstable mode but uses the stable mode to pull the spacecraft back naturally.

The limitation of this method is that it relies on the Floquet decomposition of periodic orbits and does not directly apply to quasi-periodic orbits (such as the NRHO in the ephemeris model). For stable or near-stable orbits (such as the low-amplitude branch of the NRHO), the unstable component itself is small or even absent, and the Floquet method degrades to non-optimal.

### Discrete Linear Quadratic Regulator (DLQR)

Station-keeping is modeled as a quadratic optimal control problem for a discrete linear system. With state transition matrix $\mathbf{A} = \Phi(t_{k+1}, t_k)$ and control matrix $\mathbf{B}$, the discrete dynamics are constructed as

$$
\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k + \mathbf{B}\Delta \mathbf{v}_k
$$

Then the discrete algebraic Riccati equation is solved for the time-invariant feedback gain $\mathbf{K}$, giving $\Delta \mathbf{v}_k = -\mathbf{K} \mathbf{x}_k$ (see [Discrete Linear Quadratic Regulator (DLQR)](/en/glossary/dynamics/optimal-control/dlqr/)). The advantage of DLQR is high computational efficiency (gains can be precomputed and stored) and no dependence on the periodic structure of the nominal orbit, so it applies equally to quasi-periodic orbits and orbits in the ephemeris model. The 200 Monte Carlo simulations of Zhang et al. 2022 show that DLQR has the lowest average cost among all strategies (2:1 DRO: 0.82 m/s/year. halo(3): 1.15 m/s/year. 9:2 NRHO: 1.63 m/s/year).

### x-Axis Control

This is the engineering method currently adopted by the Gateway mission\cite{davisStationkeepingTransferTrajectory2017}. Its core relies on the symmetry of the NRHO with respect to the xz plane in the synodic frame: in the CR3BP model, $\dot{x} = 0$ when the orbit crosses the xz plane. The strategy applies maneuvers near apoapsis, with the goal of matching the $\dot{x}$ value at the perilune xz-plane crossing several downstream revolutions later to the reference trajectory (tolerance about 0.45 m/s).

The strategy has three adjustable parameters that are coupled and affect performance:

- Coast duration: the minimum interval between two impulses. Stable orbits can accept wider intervals to reduce cost, while unstable orbits require frequent corrections.

- Maneuver location: generally chosen near apoapsis. Although this is not the most dynamically sensitive region (the most sensitive region is near perilune), navigation errors are sharply amplified in the sensitive region, so in practice maneuvers should not be executed there.

- Target horizon: the number of revolutions from the maneuver to the target crossing. A farther target horizon produces smaller maneuvers, but mission constraints (such as tracking windows) may require limiting the horizon.

## Annual Station-Keeping Cost: Comparison Across Orbits

Annual Station-Keeping Cost is the core metric for the economy of orbit maintenance, defined as the cumulative $\Delta V$ consumed over a full year (in m/s). Zhang et al. 2022 performed a systematic Monte Carlo evaluation of three typical cislunar orbit classes in the full ephemeris model (200 simulations, including navigation errors of 1 km / 1 cm/s, maneuver error of 1%, and 2-day impulse interval), with the main conclusions:

| Orbit | Period (days) | Stability index $\nu$ | DLQR annual cost (m/s) |
|------|-----------|-----------------|---------------------|
| DRO (5): 2:1 resonance | 13.66 | 1.000 (stable) | 0.82 |
| DRO (1): small amplitude | 5.46 | 1.000 (stable) | 1.96 |
| halo (3): medium amplitude | 13.35 | 51.6 (strongly unstable) | 1.15 |
| halo (1): large amplitude | 14.58 | 349.0 (extremely unstable) | 1.25 |
| NRHO (4): 9:2 resonance | 6.56 | 1.32 (weakly unstable) | 1.63 |
| NRHO (5): lowest perilune | 6.13 | 1.09 (weakly unstable) | 2.78 |

Key finding: there is no direct monotonic relation between the stability index $\nu$ and the annual maintenance cost. Stable orbits (such as the DRO, $\nu = 1$) do not necessarily cost less than unstable orbits (halo, $\nu \gg 1$), because maintenance cost is a combined trade-off among navigation error, maneuver execution error, SRP modeling error, and impulse interval; unstable orbits can keep total cost under control by offsetting divergence with a higher impulse frequency. Large-amplitude DROs have the lowest cost (about 0.82 m/s/year) because they are far from the Moon and the dynamics are smoother. Because of the sensitive perilune region, the NRHO has an annual cost generally higher than halo orbits even when $\nu$ is close to 1. Note that $\nu$ in the table is not the eigenvalue itself: converted by $\nu = (\lambda + 1/\lambda)/2$, the eigenvalue moduli of the two NRHOs are about 2.2 and 1.5, respectively, still weakly hyperbolic unstable; "close to stable" only means the value of $\nu$ is numerically close to 1.

## Engineering Constraints

In actual mission planning, several practical constraints determine the feasibility of strategies and the direction of optimization:

- Initial orbit insertion error: after nominal orbit insertion, position deviation is about 10 km and velocity deviation about 1 cm/s (3$\sigma$), introduced into Monte Carlo simulations through a random direction distribution.

- Navigation error: orbit determination interval is usually 2 days (i.e. the lower limit of the impulse interval), with position error 3$\sigma \approx$ 1 km and velocity 3$\sigma \approx$ 1 cm/s.

- Maneuver execution error: 1% of the impulse magnitude (1$\sigma$).

- Minimum maneuver threshold: actual propulsion systems cannot execute arbitrarily small impulses; $\Delta v_{\min}$ = 1 cm/s is usually set, and commanded impulses below this threshold are not executed.

- SRP modeling uncertainty: the reflectivity coefficient $C_r$ and effective cross-sectional area each have about 5-10% uncertainty, one of the largest error sources in long-term simulations.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

- [Discrete Linear Quadratic Regulator (DLQR)](/en/glossary/dynamics/optimal-control/dlqr/)

- [Target Point Strategy](/en/glossary/dynamics/foundations/target-point-strategy/)

- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)

- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

- [Solar Radiation Pressure](/en/glossary/dynamics/perturbation-models/srp/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)
