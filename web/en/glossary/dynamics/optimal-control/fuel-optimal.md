---
title: Fuel-optimal Control
description: 'The unified framework for the three mainstream performance indices of spacecraft optimal control (fuel-optimal (L¹ norm), energy-optimal (L² norm), and time-optimal). Covers Mayer/Lagrange forms, the switching function derived from the Pontryagin extremum principle and the Bang-bang/Bang-off-Bang structure, singular arcs, connection with energy-fuel homotopy, and typical applications such as powered descent, cislunar low-thrust transfer, and orbit stationkeeping.'
keywords: fuel-optimal control, Fuel-optimal Control, energy-optimal, Energy-optimal, time-optimal, Time-optimal, performance index, switching function, Bang-bang, Bang-off-Bang, indirect method, homotopy method, powered descent, low-thrust transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-22
wechatShare:
  title: Fuel-optimal Control
  desc: 'Unified treatment of fuel, energy, and time performance indices in optimal control: switching function, Bang-bang structure, and homotopy solution.'
  image: /logo.png
og:
  title: Fuel-optimal Control Explained | Optimal Control Performance Indices
  description: 'The unified framework for the three mainstream performance indices of spacecraft optimal control (fuel-optimal (L¹), energy-optimal (L²), and time-optimal). Covers the Pontryagin extremum principle, switching function, Bang-bang/Bang-off-Bang structure, singular arcs, energy-fuel homotopy, and engineering applications such as powered descent and cislunar low-thrust transfer.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Fuel-optimal Control Explained | Optimal Control Performance Indices
  description: 'The unified framework for the three mainstream performance indices of spacecraft optimal control (fuel-optimal (L¹), energy-optimal (L²), and time-optimal). Covers the Pontryagin extremum principle, switching function, Bang-bang/Bang-off-Bang structure, singular arcs, and energy-fuel homotopy.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/fuel-optimal/
related:
  - ref: fundamentals/tsiolkovsky-rocket-equation
    relation: related
---

# Fuel-optimal Control

## Definition

Fuel-optimal control is a class of optimal control problems aimed at minimizing propellant consumption. Under the rocket equation assumption, it is equivalent to maximizing the terminal mass or minimizing the total velocity increment. Together with energy-optimal control (minimize $\int\|\mathbf{u}\|^2 dt$) and time-optimal control (minimize $t_f-t_0$), it is one of the three mainstream performance indices of spacecraft trajectory optimization; under the framework of the [Pontryagin extremum principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/), the three yield optimal control laws of different structures\cite{bettsSurveyNumericalMethods1998,conwaySpacecraftTrajectoryOptimization2010}, and Bryson and Ho provided a systematic comparison in 1975\cite{brysonAppliedOptimalControl1975}.

| Index | Mathematical form | Control structure | Typical scenarios |
| :--- | :--- | :--- | :--- |
| Fuel-optimal ($L^1$) | $J=\int_{t_0}^{t_f}\|\mathbf{u}\|\,dt=-m(t_f)/c$ | Bang-off-Bang (on-off switching) | Low-thrust deep-space transfer, powered descent |
| Energy-optimal ($L^2$) | $J=\int_{t_0}^{t_f}\|\mathbf{u}\|^2\,dt$ | Continuous smooth throttling | Homotopy starting point, power-limited |
| Time-optimal | $J=t_f-t_0$ | Full thrust throughout | Missions with strict transfer time limits |

where $\mathbf{u}=T_{\max}\,u\,\boldsymbol{\alpha}/m$ is the thrust acceleration, and $u\in[0,1]$ is the throttle ratio.

## Mathematical Description

### Dynamics and Performance Index

Consider a variable-mass spacecraft in a central gravitational field:

$$
\dot{\mathbf{r}}=\mathbf{v},\quad \dot{\mathbf{v}}=\mathbf{g}(\mathbf{r})+\frac{T_{\max}}{m}\,u\,\boldsymbol{\alpha},\quad \dot{m}=-\frac{T_{\max}}{c}\,u.
$$

For fuel-optimal control, take the Mayer form $J=-m(t_f)$, equivalent to the Lagrange form $J=(T_{\max}/c)\int u\,dt$. The Hamiltonian is

$$
H=\boldsymbol{\lambda}_r^{\mathrm{T}}\mathbf{v}+\boldsymbol{\lambda}_v^{\mathrm{T}}\mathbf{g}+u\,T_{\max}\!\left(\frac{\boldsymbol{\lambda}_v^{\mathrm{T}}\boldsymbol{\alpha}}{m}-\frac{\lambda_m}{c}\right).
$$

### Optimal Control Law: Primer Vector and Switching Function

Define the [primer vector](/en/glossary/dynamics/foundations/primer-vector/) $\mathbf{p}\equiv-\boldsymbol{\lambda}_v$ and the dimensionless switching function

$$
\rho(t)=1-\frac{c\,\|\mathbf{p}\|}{m}-\lambda_m,
$$

Minimizing $H$ gives the optimal thrust direction $\boldsymbol{\alpha}^{*}=\mathbf{p}/\|\mathbf{p}\|$, and the optimal throttle is\cite{caillauMinimumFuelControl2012,ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}:

$$
u^{*}=\begin{cases}0,&\rho>0\\1,&\rho<0\\\text{indeterminate},&\rho=0\end{cases}
$$

$\rho=0$ corresponds to a singular arc: first-order extremum conditions are insufficient to determine $u$, and the Legendre-Clebsch second-order condition must be used. Singular arcs rarely occur in standard fuel-optimal problems; most solutions exhibit a Bang-off-Bang structure, alternating between MT arcs ($u=1$) and NT arcs ($u=0$) with no intermediate-thrust segment in between, see Lawden 1963\cite{lawdenOptimalTrajectoriesSpace1963}. See [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/) for details.

### Energy-optimal and Homotopy Starting Point

The switching function corresponding to the energy-optimal performance index is $\rho_E=1-2\varepsilon c\|\mathbf{p}\|/m-\lambda_m$ ($\varepsilon$ is the homotopy parameter); the throttle is continuous and smooth, with a wide convergence domain. Bertrand and Epenoy (2002) introduced a cost function with $\varepsilon$

$$
J_\varepsilon=\int_{t_0}^{t_f}\!\bigl[u-\varepsilon\,u(1-u)\bigr]dt,
$$

constructing a homotopy path from $\varepsilon=1$ (energy-optimal, smooth) to $\varepsilon\to 0$ (fuel-optimal, Bang-off-Bang)\cite{bertrandNewSmoothingTechniques2002a}. Subproblems along this path are solved sequentially using the previous solution as the initial guess, a key bridge toward engineering solvability for indirect methods; see [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/).

### Special Features of Time-optimal Control

The time-optimal index does not explicitly contain $u$. From $H\equiv 0$ (free terminal time condition) and the dependence of the Hamiltonian on $u$, it follows that the throttle always takes $u^{*}=1$ (full thrust throughout), and the thrust direction is given by $\boldsymbol{\alpha}^{*}=\mathbf{p}/\|\mathbf{p}\|$. This form means that the time-optimal problem has no switching, making the indirect method relatively easy to solve, and it is often used as the starting point of thrust-magnitude homotopy\cite{Caillau2012}.

## Fuel-time Trade-off

Actual missions are usually constrained by transfer duration. Define the time ratio $c_{t_f}=t_f/t_f^{\min}$. Then the fuel-optimal residual mass increases with $c_{t_f}$, but saturates once $c_{t_f}\gtrsim 2$\cite{caillauMinimumFuelControl2012}, see Figure 4 of that paper: the fuel savings obtained from extra flight time have diminishing marginal returns. In design, one often picks a point on this Pareto front: geology missions take $c_{t_f}\approx 1.5$ favoring time, while cargo missions take $c_{t_f}\approx 2$--3 favoring fuel.

## Application Notes

### Powered Descent

Lunar or planetary powered descent is a typical scenario of fuel-optimal control: the terminal state constraint is given by $(\mathbf{r}(t_f),\mathbf{v}(t_f))$, and the performance index is $J=m(t_f)$. The optimal thrust derived from the extremum principle usually takes a continuous-braking or Bang-off-Bang form\cite{You2022}. Åström, Di Benedetto, et al. proved that no nontrivial singular arc exists in the standard soft-landing problem\cite{You2022}, so the Bang-off-Bang assumption can be safely used numerically.

### Cislunar Low-thrust Transfer

Cislunar low-thrust transfer is the main application arena of fuel-optimal control:

- LEO to $L_1$/$L_2$ Halo transfer: Zhang et al. (2025) used erf-smoothed homotopy to solve an $L_1$ Halo to $L_2$ Halo transfer, with fuel consumption only 0.34% of the initial mass\cite{zhangSmoothingTechniqueIndirect2025}.
- CR3BP planar minimum-fuel: Caillau et al. (2012) used $L^2$--$L^1$ homotopy and logarithmic-barrier homotopy to solve a 0.3 N-class transfer from GEO to $L_1$/lunar circular orbit, demonstrating the necessity of conjugate-point tests.
- Multi-stage configuration: long transfers are often divided into thrust-coast-thrust segments, each with an independently formulated BVP and then connected by matching conditions (see [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)).

### Orbit Stationkeeping

Long-term stationkeeping of libration-point orbits such as NRHO and Halo is a periodically triggered small fuel-optimal problem: whenever orbital deviation exceeds a threshold, a fixed-duration minimum-$\Delta V$ correction is solved, and the control law exhibits Bang-off-Bang characteristics\cite{zhangContinuousthrustStationkeepingCislunar2022}.

## Connection with Energy-fuel Homotopy

Directly solving Bang-off-Bang fuel-optimal problems is almost impossible (discontinuous control, unknown number of switches); the mainstream approach is to use energy-fuel homotopy to gradually deform the continuous smooth energy-optimal solution into the fuel-optimal solution. Three classes of smoothing functions are commonly used in the literature:

- Polynomial smoothing, of the form $u(1-u)$: simplest to implement, but poor low-thrust accuracy.

- Logarithmic barrier, of the form $-u\log u-(1-u)\log(1-u)$: forces $0<u<1$, making the Hamiltonian differentiable everywhere\cite{taheriEnhancedSmoothingTechnique2016}.

- Sigmoid class, including $\tanh$, algebraic, and error-function erf forms: directly approximates $\mathrm{sign}(\rho)$, with the erf form converging fastest.

Engineering rule of thumb: when $\varepsilon\sim 10^{-5}$, the throttle profile is almost indistinguishable from a true Bang-off-Bang profile. See [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/).

## Related Concepts

- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/): the adjoint quantity that determines the optimal thrust direction and impulse times
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/): the typical structure of fuel-optimal control
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/): the core numerical means for solving fuel-optimal Bang-off-Bang solutions
- [Pontryagin Minimum Principle (PMP)](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/): the foundational theorem for deriving optimal control laws
- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/): the source of the switching function
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/): the methodological framework for solving fuel-optimal problems
- [Electric Propulsion](/en/glossary/fundamentals/ep/): the main physical carrier of fuel-optimal control
- [Tsiolkovsky Rocket Equation](/en/glossary/fundamentals/tsiolkovsky-rocket-equation/): the relationship between the mass variation equation and terminal mass
