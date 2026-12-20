---
title: Numerical Ephemeris and Full Ephemeris Model
description: 'Data tables of celestial body positions and velocities obtained by high-precision numerical integration, stored in blocks of Chebyshev polynomial coefficients and interpolated on demand. The JPL DE series (DE430, DE440) is the de facto standard. This entry also covers the accuracy comparison with analytical ephemerides and the full ephemeris model / high-fidelity ephemeris model built from it: an n-body dynamical model that introduces the true positions of all relevant celestial bodies into the equations of motion, and is the final environment in which CR3BP design results move toward engineering verification.'
keywords: numerical ephemeris, analytical ephemeris, ephemeris, JPL DE, DE430, DE440, Chebyshev polynomial, full ephemeris model, high-fidelity ephemeris model, Earth-Moon libration point, orbit prediction
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Numerical Ephemeris and Full Ephemeris Model
  desc: JPL DE ephemerides, Chebyshev block storage, and the n-body high-fidelity verification environment complementary to CR3BP.
  image: /logo.png
og:
  title: Numerical Ephemeris and Full Ephemeris Model Explained | Term Definition
  description: Data tables of celestial body positions and velocities obtained by high-precision numerical integration, stored in blocks of Chebyshev polynomial coefficients and interpolated on demand. The JPL DE series is the de facto standard. Covers analytical ephemeris comparison and the full ephemeris model built from it.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Numerical Ephemeris and Full Ephemeris Model Explained | Term Definition
  description: Data tables of celestial body positions and velocities obtained by high-precision numerical integration, stored in blocks of Chebyshev polynomial coefficients and interpolated on demand. The JPL DE series is the de facto standard. Covers analytical ephemeris comparison and the full ephemeris model built from it.
  image: /logo.png
permalink: /en/glossary/fundamentals/numerical-ephemeris/
aliases:
  - high-fidelity ephemeris model
related:
  - ref: orbits/dynamical-substitute
    relation: related
---

# Numerical Ephemeris and Full Ephemeris Model

## Definition

A numerical ephemeris is a table of positions and velocities of solar system bodies (Sun, Moon, planets) obtained by high-precision numerical integration of their equations of motion followed by fitting to observational data. The de facto standard is provided by NASA/JPL's DE (Development Ephemeris) series: modern missions use DE430 and DE440, while DE405 appears often in older literature. By contrast, an analytical ephemeris gives body positions through trigonometric series of orbital elements or analytical formulas; it is fast and storage-free but limited in accuracy. The full ephemeris model (also called the high-fidelity ephemeris model) refers to the dynamical model obtained by integrating the spacecraft equations of motion together with the true body positions supplied by a numerical ephemeris, that is, the n-body engineering environment beyond the CR3BP.

## Numerical Ephemeris vs. Analytical Ephemeris

Analytical ephemerides use analytical expansions (such as Newcomb's or Brown's lunar theories, or semianalytical theories such as SALT and DSST) to write body positions as trigonometric series of orbital elements. They are compact and continuously differentiable, but high-frequency terms must be truncated, and errors accumulate over long time spans to the meter-to-kilometer level. Numerical ephemerides directly integrate the relativistic n-body equations and perform least-squares fitting to radar ranging, lunar laser ranging (LLR), and spacecraft tracking data, achieving centimeter-level lunar position accuracy (Vallado 2022, Chap. 10)\cite{valladoFundamentalsAstrodynamicsApplications2022}.

For Earth-Moon libration point orbits, this accuracy gap is decisive. Periodic orbits near $L_1$/$L_2$, distant retrograde orbits (DROs), and weak stability boundary (WSB) transfers have perturbation sensitivities at the $10^{-3}$–$10^{-4}$ g level, so the noise of an analytical ephemeris already exceeds the signal itself. Therefore, in Earth-Moon libration point predictions, solar and lunar positions must come from a numerical ephemeris; otherwise qualitative deviations occur (Deng et al. 2017)\cite{DengHuiDiYueXiGongXianPingDongDianTanCeQiDeXingShangGuiDaoYuBaoWenTi2017}.

## JPL DE Ephemerides: Structure and Accuracy

JPL integrates the orbits of the Sun, Moon, and planets with variable-step numerical integration (average step about 0.3 days), then stores them in blocks fitted by Chebyshev polynomials (Standish 1990; Vallado 2022, §10.4):

- Outer planets: 32 days per block.

- Sun, Earth, Venus: 16 days per block.

- Mercury and lunar libration: 8 days per block.

- Moon (fastest moving): 4 days per block.

The file stores only polynomial coefficients; user software recomputes position for the block containing the requested time. Typical accuracy: about $0.01''$ for planets, about 2 m ($0.001''$) for the Moon, and about 200 m ($0.0003''$) for the Sun (Vallado 2022, §10.4)\cite{valladoFundamentalsAstrodynamicsApplications2022}. DE430 (2013) and DE440 (2021) are the current standards; DE441 offers a longer time span than DE440 for historical studies.

The ephemeris independent variable is barycentric coordinate time; JPL adjusts its rate and epoch to be consistent with TT (terrestrial time), denoted $T_\text{eph}$. For cislunar missions, TT, TDB, and $T_\text{eph}$ differ by no more than 1.7 ms and can be interchanged (Vallado 2022, §3.4)\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Full Ephemeris Model (n-Body High-Fidelity Model)

The full ephemeris model writes the spacecraft equations of motion directly in an inertial frame (usually ICRF) and reads the true positions of the Sun, Earth, Moon (and other planets when needed) from DE440 at every integration step:

$$
\ddot{\mathbf r} = -\sum_i G m_i \Big( \frac{\mathbf r - \mathbf r_i(t)}{\|\mathbf r - \mathbf r_i(t)\|^3} \Big) + \mathbf a_\text{oblat} + \mathbf a_\text{SRP} + \dots
$$

where $\mathbf r_i(t)$ comes from the numerical ephemeris, and $\mathbf a_\text{oblat}$, $\mathbf a_\text{SRP}$, etc. add Earth/Moon nonspherical gravity and solar radiation pressure. Because time $t$ appears explicitly, the full ephemeris model is non-autonomous and has no Jacobi integral. Periodic orbit theory gives way to quasi-periodic invariant tori and numerical continuation (Baresi 2023; Liu & Liu 2025)\cite{baresiTransitionTwodimensionalQuasiperiodic2023,liuNoteComputationMultirevolution2025}.

The full ephemeris model is the final verification environment for any CR3BP design result. A typical workflow: obtain an initial design in the CR3BP, transfer the initial state at a specified epoch into the full ephemeris model, and then use differential correction to reproduce the target geometry (NRHO maintenance, multi-revolution DROs, etc.). The difference between the two models is the correction to the ideal solution caused by real perturbations such as solar gravity and lunar orbital eccentricity (Welch et al. 2015)\cite{welchMissionConsiderationsTransfers2015a}.

## Practical Points

- File choice: DE440/DE441 have replaced DE430, with orientation aligned to ICRF. The lunar part includes libration and the Earth-Moon mass ratio.

- Simplification strategy: when simulations last only a few hours, the Sun and Moon positions can be fixed at the midpoint epoch; long arcs must use the full ephemeris. Lv et al. 2025 discuss ephemeris simplification schemes with controllable accuracy loss \cite{lvPreciseOrbitDetermination2025}.

- LTE440 (Lu et al. 2025) is a lunar time ephemeris companion to DE440, used for high-precision lunar ranging \cite{luLunarTimeEphemeris2025}.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Chebyshev Polynomial](/en/glossary/fundamentals/chebyshev-polynomial/)

- [Dynamical Substitute](/en/glossary/orbits/dynamical-substitute/)

## References

- Standish, 1990, "The observational basis for JPL's DE200, the planetary ephemerides of the Astronomical Almanac," *A&A* 233:252–271.
