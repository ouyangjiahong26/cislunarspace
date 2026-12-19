---
title: NRHO Stability and Stationkeeping
description: Initial condition sensitivity, Lyapunov exponent analysis, ΔV stationkeeping budget, and stationkeeping strategies for NRHO orbits.
wechatShare:
  title: NRHO Stability and Stationkeeping
  desc: Initial condition sensitivity, Lyapunov exponent analysis, ΔV stationkeeping budget, and stationkeeping strategies for NRHO orbits.
  image: /logo.png
keywords: NRHO stability, stationkeeping, station-keeping, ΔV budget, Lyapunov exponent
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/nrho/stability-maintenance/
---

> Article author: 天疆说
>
> Article edit source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# NRHO Stability and Stationkeeping

## Initial Condition Sensitivity and Divergence Timescale

The NRHO is a weakly hyperbolically unstable orbit: linearized analysis shows that it has Floquet multipliers with magnitude greater than 1 along some directions, so initial condition errors are amplified revolution by revolution. Taking the 9:2 resonant member commonly used in engineering as an example, the unstable multiplier of the monodromy matrix is about −2.18, lying in the weakly hyperbolic regime, which ranges roughly between 2.2 and 3.1; this corresponds to error amplification by about a factor of 2 per period, i.e., every 6.56 days, with a divergence rate far lower than the multiplier magnitudes of hundreds typical of large-scale halo orbits\cite{muralidharanLeveragingStretchingDirections2022,muralidharanStationkeepingEarthmoonRectilinear2021}. Converted to a continuous-time growth rate, this is on the order of 0.1 d⁻¹, with an e-folding time on the order of days rather than months.

It is precisely because the amplification is slow and controllable that the NRHO can operate for the long term at very low stationkeeping cost. However, this also means that orbit determination errors and maneuver execution errors must be monitored and suppressed every revolution, and must not be allowed to accumulate.

## ΔV Stationkeeping Budget

NRHO stationkeeping requires periodic low-thrust corrections. A typical stationkeeping ΔV budget depends on:

- Orbit location, i.e., whether at L1 or L2
- Mission duration
- Propulsion system type, i.e., electric propulsion or chemical thrust

Typical values:

- L1/L2 NRHO: annual stationkeeping $\Delta V$ is on the order of a few m/s. Modern methods such as targeted maneuvers guided by the Cauchy–Green maximum stretching direction or full-state target model predictive control can reduce this to within 2 m/s/year; the NASA Gateway mission baseline is also at this level\cite{muralidharanLeveragingStretchingDirections2022,shimaneRevolutionspacedOutputfeedbackModel2025}

## Stationkeeping Strategies

### Impulsive Station-Keeping

Periodic impulsive corrections are performed using low-thrust engines such as hydrazine thrusters. The $\Delta V$ of each correction is about 1-5 m/s, and the correction timing is usually chosen at the orbit's apocenter or pericenter, i.e., the point of minimum speed, to maximize the correction effect. Linear periodic control based on the periodicity of the orbit is a classic representative of this approach\cite{XuMingHaloGuiDaoWeiChiDeXianXingZhouQiKongZhiCeLue2008}.

### Continuous Thrust Station-Keeping

For electric propulsion systems, continuous low-thrust corrections can be used, compensating perturbations by adjusting the thrust direction\cite{gaoLowthrustStationkeepingControl2023}. This requires more complex attitude-orbit coupled control but can achieve more precise orbit maintenance accuracy.

### Stationkeeping Timing Optimization

An optimal stationkeeping strategy must trade off correction frequency against correction accuracy. Numerical studies show\cite{muralidharanLeveragingStretchingDirections2022} that placing maneuvers in the apolune deviation region, i.e., at a true anomaly of about 160 to 200 degrees, where the maximum stretching direction of the Cauchy–Green strain tensor is most effective, can suppress divergence with theoretically minimum energy. Combined with full-state target MPC, along-track phase drift can also be eliminated\cite{shimaneStationkeepingNearrectilinearHalo2025}. Too low a correction frequency causes accumulated deviations to increase the cost of each correction, while too high a frequency increases scheduling complexity.

## Effects of External Perturbations

### Solar Gravitational Perturbation

Solar gravity is the main external disturbance source for NRHO stationkeeping. Near the L2 NRHO, the effect of solar gravitational perturbation is particularly significant, because the gravitational gradient in the L2 direction is weaker\cite{boudadDisposalTrajectoriesRectilinear2018}.

### Lunar Nonspherical Perturbation

Lunar nonspherical gravity, such as the J2 term and the $C_{22}$ term, has a non-negligible effect on the long-term evolution of the NRHO. Especially for low-inclination NRHOs, the lunar J2 term causes drift in the right ascension of the ascending node (RAAN) of the orbit.

### Solar Radiation Pressure

For spacecraft with large solar arrays or high area-to-mass ratios, solar radiation pressure (SRP) is also a perturbation source that requires dedicated modeling.
