---
title: Time of Flight (ToF) and Transfer Time Equation
description: 'The duration a spacecraft flies between two specified states, together with the equations that connect it to orbital elements: the time-of-flight equation in the Lambert problem and the transfer time determined by invariant-manifold geometry in the CR3BP. Covers the remaining time of flight (time-to-go) in explicit guidance, the universal-variable transfer time equation, the stepwise growth pattern of minimum Earth-Moon transfer flight time, and the residence time of ballistic capture.'
keywords: Time of Flight, ToF, transfer time, time-to-go, Lambert problem, transfer time equation, flight time equation, minimum time of flight, ballistic capture, Earth-Moon transfer, stable manifold
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Time of Flight (ToF) and Transfer Time Equation
  desc: Transfer duration, the Lambert universal-variable flight time equation, stepwise growth of minimum ToF, and ballistic capture residence time.
  image: /logo.png
og:
  title: Time of Flight (ToF) and Transfer Time Equation Explained | Term Definition
  description: 'The duration a spacecraft flies between two specified states, together with the equations that connect it to orbital elements: the time-of-flight equation in the Lambert problem and the transfer time determined by invariant-manifold geometry in the CR3BP. Covers explicit guidance, the universal-variable form, the minimum-ToF staircase rule, and ballistic capture residence time.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Time of Flight (ToF) and Transfer Time Equation Explained | Term Definition
  description: 'The duration a spacecraft flies between two specified states, together with the equations that connect it to orbital elements: the time-of-flight equation in the Lambert problem and the transfer time determined by invariant-manifold geometry in the CR3BP. Covers explicit guidance, the universal-variable form, the minimum-ToF staircase rule, and ballistic capture residence time.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/tof/
---

# Time of Flight (ToF) and Transfer Time Equation

## Definition

Time of flight (ToF) is the time a spacecraft takes to travel between two specified states, usually the time between two position vectors, between an initial parking orbit and a target orbit, or between two points on a manifold. In the Lambert problem, ToF together with the two position vectors forms a three-part boundary condition that uniquely determines a conic section. In the CR3BP, ToF is determined by the geometry of the selected invariant-manifold trajectory itself. The transfer time equation and the flight time equation specifically refer to relations in Lambert-type solutions that express ToF as an explicit function of orbital parameters. The remaining time of flight (time-to-go, $t_\text{go}$) is the remaining ToF from the current state to the terminal condition, appearing as a parameter of explicit guidance laws. The ballistic capture residence time refers to the duration of a ballistic capture orbit from its first perilune passage until it escapes the lunar sphere of influence.

## Lambert Problem: ToF as a Boundary Condition

Given two position vectors $\mathbf r_0$, $\mathbf r$ and the transfer angle $\Delta\nu$, Lambert's theorem states that ToF depends only on the semimajor axis $a$, the distance sum $r_0 + r$, and the chord length $c = \|\mathbf r - \mathbf r_0\|$, independent of the specific orbit shape\cite{valladoFundamentalsAstrodynamicsApplications2022}. Introducing the semiperimeter $s = (r_0 + r + c)/2$ and the variables

$$
\sin\tfrac{\alpha_e}{2} = \sqrt{\tfrac{s}{2a}}, \qquad \sin\tfrac{\beta_e}{2} = \sqrt{\tfrac{s-c}{2a}},
$$

the time-of-flight equation in the elliptic case (Lagrange form) is

$$
\Delta t = \sqrt{\tfrac{a^3}{\mu}} \big[\, 2\pi n_\text{rev} + \alpha_e - \sin\alpha_e \mp (\beta_e - \sin\beta_e)\,\big],
$$

The sign selects the short or long path, and $n_\text{rev}$ is the number of complete revolutions. This transfer time equation $\Delta t = T(a)$ is exactly the core of the Lambert solver iteration: given $\Delta t$, solve for $a$.

The universal-variable form was given by Bate, Mueller, and White, and by Battin in 1999, using a single universal variable $\chi$ in place of $\alpha_e, \beta_e$, valid uniformly for elliptic, parabolic, and hyperbolic orbits\cite{bateFundamentalsAstrodynamics1971,battinIntroductionMathematicsMethods1999}:

$$
\sqrt{\mu}\,\Delta t = \tfrac{r_0 r}{\sqrt{a}} \sin\!\tfrac{\Delta\nu}{2}\, \chi + (1 - \lambda\cos\!\tfrac{\Delta\nu}{2})\,\chi^3 C(z) + \mu D(z),
$$

where $z = \chi^2/a$, and $C, D$ are Stumpff functions. Good initial guess schemes (such as Thorne's estimate based on the transfer angle) keep the iteration stably convergent even in the multiple-revolution case.

## ToF in the CR3BP: Stable Manifold Transfer Time

In the restricted three-body problem, transfer duration is determined by the geometry of the stable/unstable manifolds rather than by Lambert conic sections. For transfers from the lunar surface along the stable manifold into $L_1$ or $L_2$ halo orbits\cite{alessiLeavingMoonMeans2009}:

- Direct transfer (without lunar revolutions): ToF ≈ 10 days, of which ≈ 5 days are used for asymptotic approach to the reference orbit. Within 1000 km of the halo orbit, the relative velocity is below 0.25 km/s.

- Each additional lunar revolution increases the ToF by about 10 days.

- The integration start point is taken 70–90 km from the reference halo orbit. Without this truncation, the manifold definition itself gives infinite time.

Low-energy Earth-Moon transfers stitched along the Sun-Earth manifold take much longer, typically 70–120 days\cite{parker2014low}, but save more $\Delta v$.

## Stepwise Growth of Minimum ToF (Earth-Moon)

For transfers from the minimum parking orbit (MPO, radius about 0.20 normalized units) to the lunar surface, Liang et al. give the minimum ToF at fixed Jacobi energy $C$\cite{liangClassificationCislunarTrajectories2016}:

| $C$ | 2.08 | 2.28 | 2.48 | 2.68 | 2.78 | 2.88 | 2.98 | 3.08 | 3.18 |
|---|---|---|---|---|---|---|---|---|---|
| Minimum ToF (days) | 3.13 | 3.37 | 4.25 | 4.31 | 4.80 | 30.8 | 45.9 | 41.8 | 67.4 |

ToF does not grow smoothly with $C$, but in steps: at $C \le 2.78$ it is about 3–5 days (direct transfers), then jumps to 30–46 days, then to more than 60 days. The cause of the steps is that the stable manifold of the $L_1$ Lyapunov orbit intersects the MPO only at certain perilunes: when the first perilune does not intersect, the spacecraft must make several more Keplerian twists (about 11 days per revolution, corresponding to half the Keplerian period at the Earth-Moon distance) to find an intersection.

## Remaining Time of Flight in Guidance

In explicit guidance and optimal guidance laws, $t_\text{go}$ is the remaining ToF from the current state to the terminal condition, appearing as a parameter of the guidance command. For time-optimal problems with Hamiltonian structure, $t_\text{go}$ is obtained analytically from the Hamiltonian terminal condition (usually a quartic equation). Its accuracy directly determines the accuracy of the guidance command\cite{ZhaoHongQianJiYuDongTaiGuiHuaDeYueMianDingDianZhaoLuKuaiSuZhiDaoFangFa2021}.

## Ballistic Capture Residence Time

Ballistic capture orbits can be temporarily captured by the Moon without an orbit-insertion burn. The residence time (from the first perilune passage to escape from the lunar sphere of influence) is an indicator of capture quality. In the patched three-body model of Sousa-Silva, Terra, and Ceriotti, the integration upper limit is $t_\text{max} = 180$ days\cite{sousa-silvaFastEarthMoon2018}. For the selected Jacobi energies and perilune altitudes of 90–400 km, residence times of 90–120 days or more can be achieved. Longer residence means more robust capture and more flexibility for downstream missions (descent, orbit insertion, sample return).

## Related Concepts

- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)

- [Low-Energy Transfer](/en/glossary/dynamics/libration-point-orbits/low-energy-transfer/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
