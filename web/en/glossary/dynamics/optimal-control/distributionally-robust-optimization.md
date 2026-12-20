---
title: Distributionally Robust Optimization
description: 'An optimization paradigm that, when the probability distribution of random parameters cannot be known exactly and can only be restricted to a distributional uncertainty set, seeks the optimum of an expected objective or expected constraints over the worst-case distribution in the uncertainty set. The entry covers three types of uncertainty sets (moment information, φ divergence, and Wasserstein distance), their convex duals and tractable reformulations, out-of-sample performance guarantees, and differences from stochastic programming, robust optimization, and chance constraints, as well as applications in stochastic model predictive control for spacecraft rendezvous and docking.'
keywords: distributionally robust optimization, DRO, distributional uncertainty set, moment uncertainty set, Wasserstein distance, φ divergence, worst-case expectation, chance constraint, stochastic model predictive control, spacecraft rendezvous and docking
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: Distributionally Robust Optimization
  desc: 'Worst-case expectation optimization when distributional information is incomplete, covering uncertainty set types, tractable reformulations, and spacecraft rendezvous and docking applications.'
  image: /logo.png
og:
  title: Distributionally Robust Optimization Explained | Term Definition
  description: 'An optimization paradigm that seeks the optimum over the worst-case distribution expectation on a distributional uncertainty set, covering moment information, φ divergence, and Wasserstein uncertainty sets, tractable reformulations, and spacecraft stochastic model predictive control applications.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Distributionally Robust Optimization Explained | Term Definition
  description: 'Distributional uncertainty sets, moment information, and Wasserstein reformulations, as well as distributionally robust optimization in stochastic model predictive control for spacecraft rendezvous and docking.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/distributionally-robust-optimization/
aliases:
  - distributionally robust optimization
  - distributionally robust optimisation
  - DRO
  - 分布鲁棒优化
related:
  - ref: dynamics/optimal-control/chance-constraint
    relation: related
  - ref: dynamics/optimal-control/constrained-nonlinear-optimization
    relation: related
  - ref: dynamics/libration-point-orbits/lbmpc
    relation: related
---

# Distributionally Robust Optimization

## Definition

Distributionally robust optimization (DRO) is an optimization paradigm that, when the probability distribution of random parameters is not known exactly and can only be restricted to a distributional uncertainty set, optimizes over the worst-case distribution in the uncertainty set. Let the decision variable be $\boldsymbol{x}$, the probability distribution $\mathbb{P}$ of the random vector $\boldsymbol{\xi}$ belong to the distributional uncertainty set $\mathcal{P}$, and the objective function be $f$; the worst-case expectation form is written as

$$
\min_{\boldsymbol{x}\in\mathcal{X}}\ \sup_{\mathbb{P}\in\mathcal{P}}\ \mathbb{E}_{\mathbb{P}}\left[f(\boldsymbol{x},\boldsymbol{\xi})\right],
$$

Problems with expectation constraints write the constraints as $\mathbb{E}_{\mathbb{P}}[g(\boldsymbol{x},\boldsymbol{\xi})]\le 0$ for all $\mathbb{P}\in\mathcal{P}$, or can limit only the violation probability, becoming distributionally robust chance constraints. The distributional uncertainty set $\mathcal{P}$ is constructed from known distributional information, such as the mean and covariance, a divergence radius around a nominal distribution, a Wasserstein distance to the empirical distribution, or the support of the uncertain parameters.

When $\mathcal{P}$ contains only the true distribution as its single element, the problem degenerates to stochastic programming with a known distribution. When $\mathcal{P}$ takes all probability distributions on the support, the worst-case expected objective equals the value at the worst realization, and the problem degenerates to robust optimization. Distributionally robust optimization occupies a position between the two, trading limited or partial distributional information for lower conservatism than classical robust optimization while avoiding the misspecification risk of treating the nominal distribution as the true one\cite{benTalRobustSolutionsOptimization2013,delageDistributionallyRobustOptimization2010}. For the general form, dual structure, and computational properties of distributionally robust stochastic programming, see Shapiro's systematic discussion\cite{shapiroDistributionallyRobustStochastic2017}.

## Distributional Uncertainty Sets

The distributional uncertainty set determines the meaning and tractability of a distributionally robust problem. By construction, three common types exist.

### Moment Information Uncertainty Set

Only the mean and covariance of the random vector are known, sometimes also the support; all probability distributions satisfying these moment conditions form the uncertainty set. Delage and Ye study models where the mean, covariance, and support are simultaneously restricted, showing that distributionally robust problems with worst-case expectations and risk measures can be transformed into convex semidefinite programs or efficiently solvable convex problems\cite{delageDistributionallyRobustOptimization2010}. Calafiore and El Ghaoui study linearly constrained chance constraints with only mean and covariance known, proving that their worst-case form is equivalent to a second-order cone program\cite{calafioreDistributionallyRobustChance2006}. Moment information is the easiest to estimate from historical data, but all higher-order distributional information is missing; the uncertainty set is usually wide, and the resulting policy is conservative.

### φ Divergence Uncertainty Set

Centered at the nominal distribution $\mathbb{P}_0$, the φ divergence $D_\varphi(\mathbb{P}\Vert\mathbb{P}_0)\le\rho$ defines the allowed distributional deviation; Kullback-Leibler divergence and χ² divergence are common choices. The radius $\rho$ controls the degree of trust in the nominal distribution: when $\rho=0$ it degenerates to stochastic programming over the nominal distribution, and as $\rho$ increases conservatism increases. Ben-Tal et al. prove that for uncertain probabilities described by φ divergence, the robust counterpart problem can be written as a finite-dimensional convex program, and for some divergences further reduced to a second-order cone or semidefinite program; the resulting upper bound is a conservative feasible solution\cite{benTalRobustSolutionsOptimization2013}. Wiesemann et al. unify constructions such as moment information and divergences into distributional uncertainty sets under generalized moment constraints, giving a framework for transforming distributionally robust problems into cone programs under convex objectives\cite{wiesemannDistributionallyRobustConvex2014}.

### Wasserstein Uncertainty Set

Centered at the empirical distribution $\hat{\mathbb{P}}_N$, the uncertainty set is defined by the optimal-transport Wasserstein distance $\mathcal{W}_p(\mathbb{P},\hat{\mathbb{P}}_N)\le\rho$. The radius $\rho$ directly corresponds to the degree to which the true distribution deviates from the empirical distribution and can shrink with the sample count $N$. Mohajerin Esfahani and Kuhn prove that Wasserstein distributionally robust optimization has finite-sample out-of-sample performance guarantees and give tractable reformulations such as linear programs and second-order cone programs\cite{mohajerinEsfahaniDataDrivenDistributionallyRobust2018}. Gao and Kleywegt further analyze strong duality, tractability conditions, and statistical properties of Wasserstein distributionally robust problems under general loss functions\cite{gaoDistributionallyRobustStochastic2023}. Compared with moment-information and divergence uncertainty sets, the Wasserstein uncertainty set does not require choosing a parametric distribution family in advance and is constructed directly from data, so it is widely used in data-driven scenarios.

## Differences from Adjacent Concepts

The difference from stochastic programming lies in the distributional assumption. Stochastic programming assumes a known distribution and commonly uses sample average approximation (SAA) to replace the expectation by a sample mean. Distributionally robust optimization replaces the expectation by the worst-case expectation over the uncertainty set; sample average approximation can be viewed as a special case with a single-point uncertainty set. Bertsimas et al. incorporate robust sample average approximation into a unified framework, explaining the connection between the two classes of methods in out-of-sample performance\cite{bertsimasRobustSampleAverage2018}. The conservatism of a distributionally robust problem is controlled by the width of the uncertainty set; an overly wide uncertainty set makes the objective value high and the control conservative.

The difference from robust optimization lies in whether probabilistic information is used. Classical robust optimization requires constraints to hold for every realization in the uncertainty set, and the objective usually takes the worst realization value, without using distributions or probabilities. Distributionally robust optimization takes the worst case at the probability-distribution level; when moment information or a nominal distribution is known, it gives a tighter characterization than taking the worst case realization by realization. When taking the worst case over all distributions on the support, the two agree for linear expected objectives; this limiting relation is the boundary distinguishing the two classes of methods.

The difference from chance constraints lies in the constrained object. A chance constraint limits the probability that a constraint containing random variables is violated, see [Chance Constraint](/en/glossary/dynamics/optimal-control/chance-constraint/). A distributionally robust chance constraint requires that the violation probability, after taking the worst case over the distributional uncertainty set, still not exceed the risk parameter, thus combining the probabilistic characterization of chance constraints with the uncertainty-set idea of distributionally robust optimization. Both use the same toolkit of moment information, divergence, and Wasserstein uncertainty sets, but chance constraints constrain event probability while distributionally robust optimization constrains expected objectives or expected constraints.

## Solution and Computation

The inner layer of distributionally robust optimization takes a supremum over probability distributions, and direct discretization faces an infinite-dimensional problem. Tractability depends on the structure of the uncertainty set and the convexity of the objective. Moment-information uncertainty sets with linear constraints can be transformed into convex programs\cite{calafioreDistributionallyRobustChance2006,delageDistributionallyRobustOptimization2010}. φ divergence uncertainty sets can be written as finite-dimensional convex problems via duality for many divergences\cite{benTalRobustSolutionsOptimization2013,wiesemannDistributionallyRobustConvex2014}. Wasserstein uncertainty sets can be transformed into finite-dimensional convex programs when the loss function satisfies appropriate conditions and provide out-of-sample probability guarantees\cite{mohajerinEsfahaniDataDrivenDistributionallyRobust2018,gaoDistributionallyRobustStochastic2023}. For general nonlinear objectives, nonconvex constraints, or general uncertainty sets, the inner worst-case distribution problem may have no closed-form solution and the overall problem may be nonconvex; in this case dual relaxation, sequential convexification, or sampling approximation is needed, and one cannot assume exact equivalence to a convex problem in all cases\cite{shapiroDistributionallyRobustStochastic2017}.

The computational cost is mainly determined by the uncertainty set structure and the dimension of the decision variables. Moment-information models introduce matrix variables and semidefinite constraints, and the problem size grows with the dimension of the decision variables, so this cost must be considered when using them in trajectory optimization\cite{delageDistributionallyRobustOptimization2010}. The dual problem sizes of divergence and Wasserstein models are proportional to the sample count, so the computational load increases when there are many samples. The radius can be chosen by confidence-level constraints or in a data-driven way to balance worst-case performance and nominal performance\cite{mohajerinEsfahaniDataDrivenDistributionallyRobust2018}.

## Applications in Spacecraft Control and Trajectory Optimization

Spacecraft rendezvous and docking and orbit transfers are affected by measurement errors, external disturbances, and model errors, and the true disturbance distribution often cannot be known exactly. When only the mean and variance of disturbances are assumed known, both expected objectives and chance constraints in stochastic model predictive control can be characterized in distributionally robust form and then transformed into convex optimization problems for online solution. Li and Zhang study stochastic model predictive control for three-dimensional spacecraft rendezvous and docking, considering unbounded external disturbances with only mean and variance information assumed known; the rendezvous phase handles obstacle avoidance, the docking phase handles the line-of-sight cone, attitude control bandwidth, and thrust direction constraints, and distributionally robust optimization is used to transform the problem into a convex optimization problem. Numerical examples show that its performance is superior to existing model predictive control and robust model predictive control strategies\cite{liStochasticModelPredictive2021}.

In more general trajectory optimization, distributionally robust methods are used to handle distributional uncertainty in state estimation errors, thrust execution deviations, and unmodeled accelerations. The uncertainty set width determines the conservatism of the trajectory; critical missions need to trade off fuel consumption, transfer time, and worst-case satisfaction probability. The distributionally robust reformulation in chance-constrained model predictive control shares the uncertainty-set toolkit with the expectation form here, differing in whether constraints are event probabilities or expectations; see the distributionally robust reformulation section of [Chance Constraint](/en/glossary/dynamics/optimal-control/chance-constraint/).

In cislunar literature, DRO more often refers to Distant Retrograde Orbit. The DRO in this entry is the abbreviation of Distributionally Robust Optimization; distinguish them by context when reading, and for the orbital meaning see [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/).

## Related Concepts

- [Chance Constraint](/en/glossary/dynamics/optimal-control/chance-constraint/)
- [Constrained Nonlinear Optimization](/en/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- [Lyapunov-Based Model Predictive Control](/en/glossary/dynamics/libration-point-orbits/lbmpc/)
