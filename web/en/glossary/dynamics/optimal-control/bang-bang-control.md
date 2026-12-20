---
title: Bang-bang Control
description: 'The optimal switching law for thrust magnitude in fuel-optimal control: thrust switches only between maximum and zero, and no intermediate thrust exists. Covers the linear Hamiltonian derivation from Pontryagin''s extremum principle, the switching function and thrust ratio criteria, the definition of singular arcs, energy-fuel homotopy solution, and engineering connections in cislunar low-thrust transfers.'
keywords: Bang-bang control, Bang-bang Control, optimal control, fuel-optimal, switching function, thrust on-off control, thrust magnitude, thrust ratio, energy-fuel homotopy, indirect method, singular arc
aliases:
  - Bang-bang Control
  - Bang-bang Control
  - Thrust On-Off Control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-23
wechatShare:
  title: Bang-bang Control
  desc: 'The core control law of fuel-optimal propulsion: why optimal thrust switches only between on and off.'
  image: /logo.png
og:
  title: Bang-bang Control Explained | Term Definition
  description: 'The optimal switching law for thrust magnitude in fuel-optimal control: thrust switches only between maximum and zero, and no intermediate thrust exists. Covers the linear Hamiltonian derivation from Pontryagin''s extremum principle, the switching function and thrust ratio criteria, the definition of singular arcs, energy-fuel homotopy solution, and engineering connections in cislunar low-thrust transfers.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Bang-bang Control Explained | Term Definition
  description: 'The optimal switching law for thrust magnitude in fuel-optimal control: thrust switches only between maximum and zero, and no intermediate thrust exists. Covers the linear Hamiltonian derivation from Pontryagin''s extremum principle, switching function criteria, energy-fuel homotopy solution, and engineering connections.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/bang-bang-control/
related:
  - ref: dynamics/foundations/lawden-arc-law
    relation: related
  - ref: dynamics/optimal-control/pontryagins-maximum-principle
    relation: broader
---

# Bang-bang Control

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Bang-bang control is the standard form of thrust magnitude in fuel-optimal control problems: the control variable switches only between the two extrema of the allowed range: thrust is either at its maximum value $F = F_{\max}$ (on) or zero $F = 0$ (off), and there is no sustained burning at an intermediate thrust value\cite{brysonAppliedOptimalControl1975}. The term bang-bang comes from the bang sound produced when a relay switch toggles.

This is a direct corollary of Pontryagin's Minimum Principle\cite{pontryaginMathematicalTheoryOptimal2018}. Under the fuel-minimization objective, the Hamiltonian depends linearly on the thrust magnitude $F$, and minimizing the Hamiltonian is equivalent to pushing the thrust magnitude to the boundary of the constraint: either maximum or minimum (zero). Intermediate values can occur only when the switching function is identically zero, which is a singular arc.

The classification rule that divides a thrust trajectory into three arc types according to the sign of the switching function (maximum-thrust arc, zero-thrust arc, and intermediate-thrust arc) is the content of [Lawden's Arc Law](/glossary/dynamics/foundations/lawden-arc-law/). This entry discusses only the switching law of the thrust magnitude itself; see that entry for arc classification and its physical meaning.

## Mathematical Derivation

### Hamiltonian form of the fuel-optimal problem

Consider a low-thrust spacecraft in a single central gravitational field. The equations of motion are\cite{ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}:

$$
\dot{\mathbf{r}} = \mathbf{v},\qquad
\dot{\mathbf{v}} = -\frac{\mu}{r^3}\mathbf{r} + \frac{F}{m}\boldsymbol{\alpha},\qquad
\dot{m} = -\frac{F}{g_0 I_{sp}}
$$

where $\boldsymbol{\alpha}$ is the thrust direction unit vector ($\|\boldsymbol{\alpha}\|=1$), and $F \in [0, F_{\max}]$ is the thrust magnitude. The Mayer-form performance index for fuel minimization is $J = \min[-m(t_f)]$.

Introduce the costate variables ${\lambda}_r, {\lambda}_v, \lambda_m$ to construct the Hamiltonian:

$$
H = {\lambda}_r^{\mathrm{T}}\dot{\mathbf{r}} + {\lambda}_v^{\mathrm{T}}\dot{\mathbf{v}} + \lambda_m \dot{m}
$$

Substitute the equations of motion and separate the control-related terms:

$$
H = {\lambda}_r^{\mathrm{T}}\mathbf{v} - \frac{\mu}{r^3}{\lambda}_v^{\mathrm{T}}\mathbf{r} + F\left(\frac{\boldsymbol{\lambda}_v^{\mathrm{T}}\boldsymbol{\alpha}}{m} - \frac{\lambda_m}{g_0 I_{sp}}\right)
$$

The third term depends linearly on $F$, which directly gives rise to the bang-bang structure.

### Optimal thrust direction: primer vector

Define the primer vector $\mathbf{p}(t) \equiv -\boldsymbol{\lambda}_v(t)$, see Lawden 1963, Chapter 3\cite{prussingEquationOptimalPowerlimited1993}. Minimizing the Hamiltonian is equivalent to making the thrust direction $\boldsymbol{\alpha}$ opposite to $\boldsymbol{\lambda}_v$:

$$
\boldsymbol{\alpha}^* = -\frac{\boldsymbol{\lambda}_v}{\|\boldsymbol{\lambda}_v\|} = \frac{\mathbf{p}}{\|\mathbf{p}\|}
$$

That is, the optimal thrust direction is aligned with the primer vector\cite{prussingPrimerVectorTheory2010}.

### Switching function and bang-bang condition

Define the switching function $S$:

$$
S = \frac{\partial H}{\partial F} = -\frac{\|\boldsymbol{\lambda}_v\|}{m} - \frac{\lambda_m}{g_0 I_{sp}}
$$

According to Pontryagin's minimum principle, $H$ is linear in $F$, and $F$ takes the endpoint of the interval that makes $F \cdot S$ smaller:

$$
F^* = \begin{cases}
0, & S > 0 \\[4pt]
F_{\max}, & S < 0 \\[4pt]
\text{to be determined}, & S = 0
\end{cases}
$$

For the naming of the arcs corresponding to the three cases and the basis of their classification, see [Lawden's Arc Law](/glossary/dynamics/foundations/lawden-arc-law/). The sign of $S(t)$ changes during flight, forming an on-off-on-off alternating bang-bang structure. The key point is that the switching times (the times when $S(t)=0$) and the number of switches are unknown in advance and must be determined as part of the optimization problem.

Under nondimensionalization, the thrust ratio can be defined as $u = F/F_{\max} \in [0,1]$, and the switching function can be equivalently expressed as\cite{ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}:

$$
\rho = 1 - \frac{g_0 I_{sp} \|\boldsymbol{\lambda}_v\|}{m} - \lambda_m
$$

The bang-bang condition becomes: $\rho > 0 \Rightarrow u^*=0$, $\rho < 0 \Rightarrow u^*=1$.

### Definition of singular arcs

When $S(t) \equiv 0$ holds identically on a finite time interval, first-order necessary conditions are insufficient to determine $F$. In this case the Legendre-Clebsch condition must be used to determine whether the path is a minimizing one. Numerical experience shows that in general low-thrust two-body problems, singular arcs that are identically zero rarely occur. However, they can occur in certain specific problems (such as power-limited low-thrust trajectories); for related analysis see Thorne 1996, Chapter 4\cite{prussingEquationOptimalPowerlimited1993,thorneOptimalContinuousthrustOrbit1996}.

## Energy-Fuel Homotopy: Numerical Solution of Bang-bang Control

The main difficulty in solving bang-bang control directly is that the right-hand side of the differential equations is discontinuous ($F$ jumps at switchings), and the switching times and switching sequence are unknown in advance. Continuation methods (homotopy methods) are currently the mainstream approach to solving this problem.

Core idea\cite{ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}: starting from the easily solvable energy-optimal problem (in which the thrust magnitude varies continuously with time), the continuous control is deformed into bang-bang control by gradually adjusting the homotopy parameter $\varepsilon$ in the performance index.

Construct the performance index with homotopy parameter $\varepsilon \in [0,1]$:

$$
J = \min \left\{ \frac{F_{\max}}{g_0 I_{sp}} \int_{t_0}^{t_f} [u - \varepsilon u(1-u)]\, dt \right\}
$$

- When $\varepsilon = 1$, the problem is energy-optimal ($\int u^2 dt$), the control law is continuously differentiable, and the convergence domain is wide.

- When $\varepsilon = 0$, the problem is fuel-optimal ($\int u dt$), and the control law degenerates to bang-bang.

During the homotopy process, the optimal thrust ratio has a closed-form solution:

$$
u^* = \begin{cases}
0, & \rho > \varepsilon \\[4pt]
\dfrac{\varepsilon - \rho}{2\varepsilon}, & -\varepsilon \leqslant \rho \leqslant \varepsilon \\[4pt]
1, & \rho < -\varepsilon
\end{cases}
$$

Within the boundary layer $|\rho| \leqslant \varepsilon$, the control law is continuous and differentiable. As $\varepsilon \to 0$, the boundary layer shrinks and the continuous solution approaches the bang-bang solution. The homotopy parameter sequence usually uses $\varepsilon_d = 10^{-(d/N)}$, with $N$ taken as 15--60.

Two types of continuation methods\cite{ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}:

1. Energy-fuel homotopy: start from the energy-optimal solution and gradually reduce $\varepsilon$ to zero. It has good convergence, but does not handle constant-thrust constraints.
2. Switching-sequence continuation: start from a two-impulse transfer solution, gradually minimize the thrust trajectory through thrust magnitude continuation, and then automatically adjust the switching sequence through changes in the eigenvalue of the switching function. It guarantees that every intermediate solution satisfies the bang-bang necessary conditions.

## Engineering Connections in Cislunar Space

Under the cislunar CR3BP+LT model, bang-bang control is closely related to the following concepts:

- CR3BP+LT trajectory optimization: considering low thrust in the restricted three-body framework, the indirect method (a two-point boundary value problem via costate variables) naturally yields a bang-bang thrust profile. Fahey\cite{faheyDesignStrategiesLow2024}, in the Howell group's work, used sigmoid-function smoothing to approximate bang-bang jumps as an intermediate step in the minimum-fuel problem.

- TCT sequence: Thrust-Coast-Thrust in Earth-Moon transfers corresponds to the alternation of three thrust arcs; for arc criteria and naming see [Lawden's Arc Law](/glossary/dynamics/foundations/lawden-arc-law/).

- Continuous-thrust station-keeping (Station-Keeping): in long-term station-keeping of libration-point orbits such as NRHO and Halo, the optimal control law also exhibits bang-bang characteristics, applying thrust only when the orbit deviation exceeds a threshold\cite{zhangContinuousthrustStationkeepingCislunar2022}.

## Related Concepts

- [Lawden's Arc Law](/glossary/dynamics/foundations/lawden-arc-law/): three types of thrust arcs classified by the sign of the switching function and their physical meaning

- [Electric Propulsion](/glossary/fundamentals/ep/): the physical carrier of bang-bang control, the propulsion basis of low-thrust systems

- [Tangential Thrust Control](/glossary/dynamics/relative-guidance-control/tangential-thrust-control/): optimal and simplified strategies for thrust direction

- [Pontryagin's Minimum Principle](/glossary/dynamics/optimal-control/pontryagins-maximum-principle/): the mathematical basis for deriving bang-bang control

- [Costate Variables](/en/glossary/dynamics/optimal-control/co-state-variables/): the direct physical source of the primer vector

- [Primer Vector](/glossary/dynamics/foundations/primer-vector/): the tool proposed by Lawden for determining the optimal thrust direction

- [Homotopy Method](/glossary/dynamics/numerical-methods/homotopy-method/): the core technique for numerically solving bang-bang control

- [Subarc](/glossary/dynamics/foundations/subarc/): a continuous time interval during which the thrust magnitude takes one extremum, the unit by which the three arc types are partitioned

- [Fuel-Optimal Control](/glossary/dynamics/optimal-control/fuel-optimal/): the performance-index framework to which the bang-bang structure belongs

- [Two-Impulse Rendezvous](/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/): maneuver methods under the impulsive propulsion model; two impulses are the source of initial guesses for the impulsive limit of bang-bang control
