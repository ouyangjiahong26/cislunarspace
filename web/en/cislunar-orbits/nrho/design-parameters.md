---
title: NRHO Design Parameters
description: 'Typical design parameters of NRHO orbits: period, amplitude, inclination constraints, initial condition selection, and sensitivity analysis.'
wechatShare:
  title: NRHO Design Parameters
  desc: 'Typical design parameters of NRHO orbits: period, amplitude, inclination constraints, initial condition selection, and sensitivity analysis.'
  image: /logo.png
keywords: NRHO design, design parameters, pseudo-arclength continuation, initial conditions, CRTBP
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/nrho/design-parameters/
---

> Article author: 天疆说
>
> Article edit source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# NRHO Design Parameters

## Typical Parameter Table

The typical design parameters of L1/L2 NRHOs are as follows\cite{zimovanCharacteristicsDesignStrategies2017}:

| Parameter | L1 NRHO | L2 NRHO |
| ------ | ---------- | ---------- |
| Period | About 6.5–10 days | About 6.5–9 days |
| Perilune altitude | Hundreds to thousands of km | Hundreds to thousands of km; Gateway baseline about 1500–3000 km |
| Apolune altitude | Up to about 70,000 km | Up to about 70,000 km |
| Amplitude ratio $A_z/A_x$ | Greater than about 0.3, i.e., near-rectilinear character | Same as left |
| Jacobi constant $C_J$ | About 2.95–3.05 | About 2.90–3.00, with the 9:2 member at about 3.047 |
| Typical stationkeeping ΔV | A few m/s per year; modern methods ≤ 2 m/s/year | A few m/s per year; modern methods ≤ 2 m/s/year |

Earth-Moon mass ratio parameter: $\mu_{EM} = 0.0121505853$

## Initial Condition Selection

In the CR3BP model, initial conditions for an NRHO are usually selected at the perilune or apolune of the orbit. The state vector in the synodic frame is expressed as:

$$\mathbf{X}_0 = [x_0, y_0, z_0, \dot{x}_0, \dot{y}_0, \dot{z}_0]$$

For the L1 NRHO, a typical perilune initial condition is approximately:

- $x \approx 0.825$, a dimensionless value relative to L1
- $z \approx A_z$, $\dot{x} \approx 0$, $\dot{y} \approx \dot{y}_{halo}$

Precise selection of initial conditions requires numerical continuation starting from a known halo orbit family and evolving step by step\cite{luDesignAnalysisDirect2021}.

## Periodic Orbit Computation

### Pseudo-Arclength Continuation

The pseudo-arclength continuation method is the standard approach for computing NRHO periodic orbit families. Its core idea is:

1. Start from a known periodic orbit, such as a Lyapunov orbit
2. Continue gradually in parameter space, such as the Jacobi constant $C_J$
3. Within each parameter step, solve the periodic boundary conditions using the shooting method

The objective function of the shooting method is:
$$\mathbf{F}(\mathbf{X}_0) = \mathbf{X}(T; \mathbf{X}_0) - \mathbf{X}_0 = \mathbf{0}$$

where $T$ is the orbital period and $\mathbf{X}(T; \mathbf{X}_0)$ is the state after propagating from the initial condition $\mathbf{X}_0$ for time $T$.

### Floquet Mode Analysis

For computed periodic orbits, Floquet mode analysis is required to evaluate stability. Floquet theory gives:

$$\mathbf{M}(T) \mathbf{v} = \lambda \mathbf{v}$$

where $\mathbf{M}(T)$ is the single-period state transition matrix and $\lambda$ is the Floquet multiplier. For stable orbits the Floquet multipliers lie on the unit circle, i.e., $|\lambda| = 1$, whereas unstable orbits have multipliers with $|\lambda| > 1$.

The above method applies to single-revolution periodic orbit computation in the CR3BP model. For multi-revolution NRHO computation under a real ephemeris model such as JPL DE430, multiple shooting with special patch point selection strategies is required; long-term quasi-periodic members can also be efficiently constructed by invariant torus continuation\cite{liuNoteComputationMultirevolution2025,QinLiMinChangQiNiZhouQiJinZhiXianYunGuiDaoGaoXiaoSheJiFangFa2024}, as detailed in [Multi-Revolution NRHO Ephemeris Model Computation](/en/cislunar-orbits/nrho/ephemeris-computation/).

## Sensitivity Analysis

### Effect of Mass Ratio Uncertainty

The current accuracy of the Earth-Moon mass ratio parameter $\mu_{EM}$ is about $10^{-8}$; its uncertainty has a small but cumulative effect on the NRHO period and amplitude. The typical sensitivity is about:

$$\frac{\Delta T}{T} \approx 0.1 \frac{\Delta \mu}{\mu}$$

For a 10-year mission, this cumulative effect may cause a period deviation of several minutes, which must be considered in the stationkeeping strategy.

### Effect of Initial Position Errors

The sensitivity of an NRHO to initial position errors can be assessed using the unstable Floquet mode of the monodromy matrix. Taking the 9:2 member as an example, errors grow by about a factor of 2 to 3 per revolution along the unstable direction; see [Stability and Stationkeeping](/en/cislunar-orbits/nrho/stability-maintenance/) for details. Long-term missions must incorporate per-revolution monitoring and targeted corrections\cite{muralidharanLeveragingStretchingDirections2022}.
