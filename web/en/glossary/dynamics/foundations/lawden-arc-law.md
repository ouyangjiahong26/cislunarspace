---
title: "Lawden's Arc Law"
description: "Lawden's 1963 rule that classifies continuous-thrust optimal trajectories into three arc types according to the sign of the switching function: maximum-thrust arc, null-thrust arc, and intermediate-thrust arc (singular arc). Covers criteria and physical meaning of the three arc types, the correspondence between the Bang-coast-Bang structure and TCT sequences, the Legendre-Clebsch second-order condition for singular arcs, and the impulsive limit under high thrust."
keywords: Lawden arc, Lawden Arc Law, maximum-thrust arc, Maximum-Thrust Arc, null-thrust arc, Null-Thrust Arc, intermediate-thrust arc, Intermediate Thrust Arc, singular arc, Singular Arc, MT arc, NT arc, IT arc, Bang-coast-Bang, TCT sequence
aliases:
  - Lawden Arc
  - Lawden's Three Arcs
  - Lawden Arc Law
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-10-23
wechatShare:
  title: "Lawden's Arc Law"
  desc: "The three arc types of optimal thrust trajectories: maximum-thrust arc, null-thrust arc, and intermediate-thrust arc, and their meaning in mission profiles."
  image: /logo.png
og:
  title: "Lawden's Arc Law Explained | Term Definition"
  description: "Lawden's 1963 rule that classifies continuous-thrust optimal trajectories into three arc types according to the sign of the switching function: maximum-thrust arc, null-thrust arc, and intermediate-thrust arc (singular arc). Covers criteria and physical meaning of the three arc types, the correspondence between the Bang-coast-Bang structure and TCT sequences, the Legendre-Clebsch second-order condition for singular arcs, and the impulsive limit under high thrust."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: "Lawden's Arc Law Explained | Term Definition"
  description: "Lawden's 1963 rule that classifies continuous-thrust optimal trajectories into three arc types according to the sign of the switching function: maximum-thrust arc, null-thrust arc, and intermediate-thrust arc (singular arc), together with the physical meaning of the three arc types and the impulsive limit."
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/lawden-arc-law/
related:
  - ref: dynamics/optimal-control/bang-bang-control
    relation: related
  - ref: dynamics/foundations/primer-vector
    relation: related
  - ref: dynamics/foundations/subarc
    relation: related
---

# Lawden's Arc Law

## Definition

Lawden's 1963 book *Optimal Trajectories for Space Navigation* classified continuous-thrust optimal trajectories into three arc types according to their thrust magnitude characteristics, with the criterion given by the sign of the switching function $S = \partial H/\partial F$\cite{lawdenOptimalTrajectoriesSpace1963}. This classification remains a foundational term in thrust optimization theory to this day.

- Maximum-thrust arc (MT): $S < 0$, and the engine operates at $F = F_{\max}$.

- Null-thrust arc (NT): $S > 0$, thrust is zero, and the spacecraft coasts along a ballistic trajectory.

- Intermediate-thrust arc (IT): $S \equiv 0$, the thrust magnitude cannot be determined by first-order necessary conditions and requires the Legendre-Clebsch second-order condition. In optimal control theory this is called a singular arc.

The process by which the switching function pushes the thrust magnitude toward a constraint boundary belongs to [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/); this entry discusses only the classification and meaning of the arc types.

## Origin of the Criterion

The switching function comes from Pontryagin's extremum principle\cite{pontryaginMathematicalTheoryOptimal2018}: the Hamiltonian of the fuel-optimal problem depends linearly on the thrust magnitude $F \in [0, F_{\max}]$, so minimizing the Hamiltonian can only push $F$ to an endpoint of the interval. After substituting the optimal thrust direction, the coefficient of the linear term is the switching function

$$
S = \frac{\partial H}{\partial F} = -\frac{\|\boldsymbol{\lambda}_v\|}{m} - \frac{\lambda_m}{g_0 I_{sp}}
$$

where $\boldsymbol{\lambda}_v$ is the velocity costate, $\lambda_m$ is the mass costate, $m$ is the spacecraft mass, and $g_0 I_{sp}$ is the effective exhaust velocity.

In terms of the nondimensional thrust ratio $u = F/F_{\max} \in [0,1]$, the switching function is often written as\cite{ZhuZhengFanKongJianXiaoTuiLiGuiDaoZuiYouBangBangKongZhiDeLiangLeiYanTuoJieFaZongShu2017}:

$$
\rho = 1 - \frac{g_0 I_{sp} \|\boldsymbol{\lambda}_v\|}{m} - \lambda_m
$$

$\rho > 0$ corresponds to $u^* = 0$ (null-thrust arc), $\rho < 0$ corresponds to $u^* = 1$ (maximum-thrust arc), and $\rho \equiv 0$ corresponds to an intermediate-thrust arc.

## Physical Meaning of the Three Arc Types

Lawden's classification into three arc types is more than a mathematical formulation: each type corresponds to a specific behavior in a mission profile.

1. Maximum-thrust arc (MT): the engine operates at full throttle. It appears in arcs where orbital energy or angular momentum must be changed rapidly, such as the thrust arcs of an Earth-escape spiral and the deceleration arc of a lunar capture spiral. At these locations, the energy change per unit thrust is most efficient.

2. Null-thrust arc (NT): the engine is off and the spacecraft coasts. It appears when the spacecraft traverses large regions of cislunar space, and in arcs where the switching function indicates that applying no thrust is currently better. The coast arc lets the gravitational field evolve the orbit naturally, saving propellant.

3. Intermediate-thrust arc (IT, that is, a singular arc): appears in special cases where a second-order condition determines an intermediate thrust value. It is rarely encountered in practice and usually implies that some symmetry or simplifying assumption of the optimization problem is at work. Most practical solutions assume that no singular arc exists in order to avoid numerical complexity.

## Bang-coast-Bang and TCT Sequences

In an actual optimal trajectory, MT and NT alternate, forming a Bang-coast-Bang structure. The coast segment in the middle is the null-thrust arc. A typical TCT (Thrust-Coast-Thrust) sequence corresponds exactly to the three arcs MT-NT-MT.

For optimal control problems with multiple stitched arcs (solving jointly for the number of arcs, the switching times, and the thrust direction of each arc), see [Multi-Arc Optimal Control](/en/glossary/dynamics/optimal-control/multi-arc-optimal-control/). For the composition of a single arc, see [Subarc](/en/glossary/dynamics/foundations/subarc/).

## Second-Order Conditions for Singular Arcs and Numerical Treatment

When $S(t) \equiv 0$ holds over a finite time interval, first-order necessary conditions are insufficient to determine $F$, and the Legendre-Clebsch condition is needed to determine whether the arc is a minimizing path. Numerical experience shows that singular arcs that are identically zero rarely occur in general low-thrust two-body problems, but they can occur in a class of problems such as power-limited low-thrust trajectories; for related analysis see Thorne 1996, Chapter 4\cite{prussingEquationOptimalPowerlimited1993,thorneOptimalContinuousthrustOrbit1996}.

In engineering solutions one usually assumes that no singular arc exists, then uses the homotopy method of [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/) to gradually deform the energy-optimal solution into the fuel-optimal solution, with the switching times determined by the roots of the switching function.

## Impulsive Limit

Under the high-thrust approximation, MT arcs shrink into instantaneous impulses while NT arcs stretch into ballistic segments. Lawden 1963 used this to write the first-order necessary conditions for impulse optimality, namely that the primer vector remains continuous during the transfer, has magnitude no greater than 1, and is aligned with the velocity increment at impulse points. The organized form is given in the [Lawden's Necessary Conditions](/en/glossary/dynamics/foundations/lawdens-necessary-conditions/) entry. These three conditions and the arc law share the same primer-vector tool but judge different objects: the arc law determines the arc type of continuous thrust, while the necessary conditions determine whether an impulsive solution is optimal.

This yields a commonly used numerical path: first solve an impulsive transfer (such as [Two-Impulse Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)), then use the impulsive solution as an initial guess and continue it to finite thrust, thereby bypassing the sensitivity of Bang-bang profiles to costate initial values.

## Related Concepts

- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/): a switching law in which thrust magnitude switches only between its maximum value and zero, the source of the criterion for the arc law

- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/): the optimal thrust direction criterion tool proposed by Lawden, shared by arc classification and impulsive necessary conditions

- [Subarc](/en/glossary/dynamics/foundations/subarc/): a continuous time interval during which the control quantity takes a fixed extreme value, the building block of an arc

- [Multi-Arc Optimal Control](/en/glossary/dynamics/optimal-control/multi-arc-optimal-control/): an optimization problem in which arc types and switching times are solved jointly

- [Lawden's Necessary Conditions](/en/glossary/dynamics/foundations/lawdens-necessary-conditions/): four necessary conditions for fuel optimality of impulsive transfers

- [Fuel-Optimal Control](/en/glossary/dynamics/optimal-control/fuel-optimal/): the performance-index framework to which the arc law belongs

- [Two-Impulse Rendezvous](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/): maneuver methods under the impulsive propulsion model, also the source of initial guesses for continuous-thrust continuation
