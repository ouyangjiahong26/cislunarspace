---
title: Chance Constraint
description: A class of probabilistic constraints in stochastic optimization and control, in which a constraint containing random variables holds with probability no less than a given confidence level, equivalently allowing a violation probability no greater than the risk parameter ε. This entry covers the probabilistic forms of individual and joint chance constraints, solution approaches such as analytical reformulation and distributionally robust reformulation, and the use of chance-constrained model predictive control in spacecraft rendezvous and docking and collision avoidance.
keywords: chance constraint, probabilistic constraint, chance-constrained model predictive control, stochastic model predictive control, distributionally robust optimization, trajectory optimization, spacecraft rendezvous and docking
author: 天疆说
date: 2026-12-15
lastUpdated: 2026-12-15
wechatShare:
  title: Chance Constraint
  desc: 'Constraints containing random variables hold with a given probability: probabilistic form, individual and joint constraints, main solution approaches, and spacecraft rendezvous and docking applications.'
  image: /logo.png
og:
  title: Chance Constraint Explained | Term Definition
  description: A constraint form that allows small-probability violations under uncertainty, covering the probabilistic form, analytical and distributionally robust reformulations, and the use of chance-constrained model predictive control in spacecraft rendezvous and docking.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Chance Constraint Explained | Term Definition
  description: Constraints containing random variables hold with a given probability, covering the probabilistic form, main solution approaches, and chance-constrained model predictive control in spacecraft rendezvous and docking.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/chance-constraint/
aliases:
  - chance constraint
  - chance constraints
  - chance-constrained
  - 机会约束
  - 概率约束
related:
  - ref: dynamics/optimal-control/trajectory-constraints
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: dynamics/libration-point-orbits/lbmpc
    relation: related
  - ref: dynamics/foundations/penalty-coefficient
    relation: related
---

# Chance Constraint

> Author: 天疆说
>
> Website: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

A chance constraint is a class of probabilistic constraints on uncertain quantities in stochastic optimization and stochastic control. A constraint containing random variables is not required to hold for every realization; instead, it is required to hold with probability no less than a given confidence level. Let the decision variable be $\boldsymbol{x}$, the random vector be $\boldsymbol{\xi}$, the constraint function be $g$, and the risk parameter $\varepsilon\in(0,1)$ denote the allowed violation probability; then the chance constraint is written as

$$
\Pr\{g(\boldsymbol{x},\boldsymbol{\xi})\le 0\}\ge 1-\varepsilon.
$$

Charnes and Cooper proposed chance-constrained programming in 1959 \cite{charnesChanceConstrainedProgramming1959}. When $\varepsilon=0$, the chance constraint no longer allows violations and degenerates into a hard constraint that holds with probability 1; a robust constraint is its stronger realization-wise version. The lower the confidence level $1-\varepsilon$, the larger the allowed violation probability, and the corresponding feasible region is relaxed.

## Individual and Joint Chance Constraints

According to how the probability events are organized, chance constraints fall into two categories. An individual chance constraint specifies a confidence level for each inequality separately:

$$
\Pr\{g_i(\boldsymbol{x},\boldsymbol{\xi})\le 0\}\ge 1-\varepsilon_i,\qquad i=1,\dots,m.
$$

A joint chance constraint requires the same set of constraints to hold simultaneously with probability at least $1-\varepsilon$:

$$
\Pr\{g_i(\boldsymbol{x},\boldsymbol{\xi})\le 0,\ i=1,\dots,m\}\ge 1-\varepsilon.
$$

When the constraints are correlated, the two are generally not equivalent. Applying individual chance constraints with the same confidence level one by one only limits the violation probability of each constraint individually; it does not guarantee that the joint violation probability does not exceed the risk parameter of a single constraint, and the union bound only gives an upper bound equal to the sum of the risk parameters. A joint chance constraint directly constrains the probability that all constraints hold simultaneously; it is stronger and also harder to solve. In receding-horizon optimization problems such as model predictive control, the constraints at each instant within the same horizon can be written either as individual chance constraints at each time step or as a joint chance constraint over the whole horizon; which one is chosen affects the conservatism of the solution and the online computational cost \cite{farinaStochasticLinearModelPredictive2016}.

## Differences from Adjacent Concepts

The difference from robust constraints lies in how uncertainty is handled. A robust constraint requires $g(\boldsymbol{x},\boldsymbol{\xi})\le 0$ to hold for all realizations in the uncertainty set, whereas a chance constraint only requires it to hold with probability $1-\varepsilon$, explicitly quantifying risk as an acceptable violation probability. When disturbances are unbounded or distributional information is scarce, robust constraints readily become overly conservative or even infeasible, while chance constraints trade the relaxation of small-probability events for feasibility and performance.

The difference from expected constraints and penalty-based soft constraints lies in the nature of the constraint. An expected constraint only restricts $\mathbb{E}[g(\boldsymbol{x},\boldsymbol{\xi})]\le 0$; the constraint is satisfied on average and provides no upper bound on the violation probability. The penalty function method multiplies the constraint violation by a weight and adds it to the objective function, see [Penalty Coefficient](/glossary/dynamics/foundations/penalty-coefficient/), which likewise offers no probabilistic guarantee. Chance constraints directly constrain event probabilities, and together with robust constraints and expected constraints they constitute three different risk characterizations in uncertain optimization.

Compared with [Trajectory Constraints](/glossary/dynamics/optimal-control/trajectory-constraints/) in trajectory optimization, chance constraints bring the statistical information of stochastic disturbances into the constraint itself; solving them usually requires analytical reformulation, sampling approximation, or distributionally robust equivalent transformation. A collision probability threshold is also formally a probabilistic constraint, but it is an engineering criterion for the probability of a specific event, whereas a chance constraint is a general term for a class of constraints in optimization problems; the two are related but not identical. For the use of collision probability in avoidance maneuvers, see [Collision Avoidance Maneuver (CAM)](/glossary/navigation/collision-avoidance-maneuver/).

## Solution Approaches

### Analytical Reformulation

In the linear Gaussian case an analytical deterministic equivalent exists. Suppose the random vector $\boldsymbol{\xi}$ follows a Gaussian distribution with mean $\boldsymbol{\mu}$ and covariance $\boldsymbol{\Sigma}$, and the constraint is written in affine form $\boldsymbol{a}^{\mathsf{T}}\boldsymbol{\xi}+\boldsymbol{b}\le 0$, where $\boldsymbol{a}$ and $\boldsymbol{b}$ depend on the decision variables. The left-hand side is a Gaussian random variable, and the probability requirement is equivalent to

$$
\boldsymbol{a}^{\mathsf{T}}\boldsymbol{\mu}+\boldsymbol{b}+\Phi^{-1}(1-\varepsilon)\sqrt{\boldsymbol{a}^{\mathsf{T}}\boldsymbol{\Sigma}\boldsymbol{a}}\le 0,
$$

where $\Phi^{-1}$ is the inverse cumulative distribution function of the standard normal distribution. When $\varepsilon<0.5$, this expression reduces to a second-order cone constraint that can be handled by convex optimization. For nonlinear constraints or non-Gaussian distributions, no such equivalent form exists; probability values are generally estimated by numerical integration or sampling, and the feasible region may also be nonconvex \cite{farinaStochasticLinearModelPredictive2016}.

### Scenario and Particle Approximations

When the distribution is known but cannot be analytically reformulated, sampling is used to approximate the chance constraint. The scenario method draws $N$ independent samples from the distribution and requires the constraint to hold at every sample, replacing the probabilistic constraint with finitely many deterministic sample constraints. The particle method discretizes the probability distribution into a set of weighted particles, propagates the particles over the prediction horizon, and counts the fraction that satisfy the constraint. Approximation accuracy improves as the number of samples or particles increases, the computational cost is proportional to the number of samples, and estimating the probability of tail events requires more samples. Blackmore et al. applied particle approximation to stochastic predictive control with chance constraints \cite{blackmoreProbabilisticParticleControl2010}, and a review of stochastic linear model predictive control systematically summarizes methods for handling chance constraints \cite{farinaStochasticLinearModelPredictive2016}.

### Distributionally Robust Reformulation

When the distribution is not fully known, the chance constraint is written as a worst-case requirement over a set of distributions:

$$
\inf_{\mathbb{P}\in\mathcal{P}}\mathbb{P}\{g(\boldsymbol{x},\boldsymbol{\xi})\le 0\}\ge 1-\varepsilon,
$$

where $\mathcal{P}$ is constructed from the known distributional information. If only the mean and covariance are known, Calafiore and El Ghaoui proved that distributionally robust chance constraints with linear constraints can be transformed into a convex second-order cone form \cite{calafioreDistributionallyRobustChance2006}. Distributionally robust chance constraints do not rely on the exact distribution, at the cost of generally being more conservative than reformulations based on the exact distribution.

## Applications in Spacecraft Control and Trajectory Optimization

Spacecraft rendezvous and docking and orbit transfer must handle measurement errors and external disturbances under thrust constraints, line-of-sight constraints, and obstacle avoidance conditions. Chance-constrained model predictive control is a common form of handling probabilistic constraints in stochastic model predictive control (SMPC); it writes constraints over the prediction horizon in probabilistic form and solves them in a receding-horizon manner at each sampling instant, allowing a small number of violations with a given risk.

Li and Zhang studied stochastic model predictive control for three-dimensional spacecraft rendezvous and docking, considering unbounded external disturbances and assuming only that the mean and variance information of the disturbances is known. The rendezvous phase considers obstacle avoidance, the docking phase considers line-of-sight cone, attitude control bandwidth, and thrust direction constraints, and distributionally robust optimization is used to convert the stochastic model predictive control problem into a convex optimization problem; numerical examples show that its performance is superior to existing model predictive control and robust model predictive control strategies \cite{liStochasticModelPredictive2021}.

Rendezvous near near-rectilinear halo orbits also uses such methods; Sanchez et al. applied chance-constrained model predictive control to spacecraft rendezvous on near-rectilinear halo orbits \cite{sanchezChanceconstrainedModelPredictive2020}. Such problems follow the receding-horizon optimization framework of [Lyapunov-Based Model Predictive Control](/glossary/dynamics/libration-point-orbits/lbmpc/), but the constraints are changed from deterministic hard constraints to chance constraints, so solving requires additional treatment of probability evaluation or equivalent reformulation.

In collision avoidance and trajectory optimization, collision probability constraints, obstacle-avoidance path constraints, and terminal rendezvous accuracy can all be written as chance constraints; nonconvex probabilistic constraints are commonly solved iteratively by convexification methods such as [Successive Convex Programming](/glossary/dynamics/optimal-control/scp/). In engineering practice, there are also approaches that convert probabilistic constraints into miss-distance or keep-out-zone constraints, see [Collision Avoidance Maneuver (CAM)](/glossary/navigation/collision-avoidance-maneuver/).

## Related Concepts

- [Trajectory Constraints](/glossary/dynamics/optimal-control/trajectory-constraints/)
- [Collision Avoidance Maneuver (CAM)](/glossary/navigation/collision-avoidance-maneuver/)
- [Lyapunov-Based Model Predictive Control](/glossary/dynamics/libration-point-orbits/lbmpc/)
- [Penalty Coefficient](/glossary/dynamics/foundations/penalty-coefficient/)
