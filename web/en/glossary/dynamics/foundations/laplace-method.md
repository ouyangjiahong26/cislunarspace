---
title: Laplace Method
description: 'A method that fits the first and second time derivatives of the line-of-sight direction from angle observations at multiple epochs, substitutes them into the equations of relative motion to eliminate velocity, obtains an eighth-degree equation for the range from the station to the target, and determines the initial orbit after finding its roots.'
keywords: Laplace Method, Laplace method, Laplace's Method, Laplace IOD, initial orbit determination, angles-only orbit determination, eighth-degree equation, perturbed Laplace method, cislunar space
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Laplace Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Laplace Method Explained | Term Definition
  description: 'A method that fits the first and second time derivatives of the line-of-sight direction from angle observations at multiple epochs, substitutes them into the equations of relative motion to eliminate velocity, obtains an eighth-degree equation for the range from the station to the target, and determines the initial orbit after finding its roots.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Laplace Method Explained | Term Definition
  description: 'A method that fits the first and second time derivatives of the line-of-sight direction from angle observations at multiple epochs, substitutes them into the equations of relative motion to eliminate velocity, obtains an eighth-degree equation for the range from the station to the target, and determines the initial orbit after finding its roots.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/laplace-method/
aliases:
  - Laplace Method
  - Laplace's Method
  - Laplace method
  - Laplace IOD
related:
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: dynamics/foundations/double-pseudo-range-method
    relation: related
  - ref: navigation/multiple-solutions-phenomenon
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
---

# Laplace Method

## Definition

The Laplace method is a method for determining the initial orbit of a space target using angle observations only, and is one of the two classic technical routes for initial orbit determination alongside Gauss's method. It performs polynomial fitting to the line-of-sight direction of the same target over an observation arc to obtain the first and second time derivatives of the line-of-sight direction, then substitutes the station position vector, the line-of-sight direction, and its derivatives into the equations of relative motion; after eliminating velocity, it obtains a univariate equation for the range from the station to the target. Expanded, this equation is an eighth-degree polynomial; solving for its positive real roots and substituting each back one by one yields candidate initial positions and velocities \cite{escobalMethodsOrbitDetermination1965,valladoFundamentalsAstrodynamicsApplications2022}. In cislunar missions, it usually serves as the source of initial values for precise orbit determination.

## Observation Model and Solution Steps

Let the station position vector in the inertial frame be $\boldsymbol{R}$, the unit line-of-sight vector from the station to the target be $\hat{\boldsymbol\rho}$, and the range from the station to the target be $\rho$; then the target position is

$$
\boldsymbol{r} = \boldsymbol{R} + \rho \hat{\boldsymbol\rho}
$$

Differentiating with respect to time gives the velocity and acceleration

$$
\dot{\boldsymbol{r}} = \dot{\boldsymbol{R}} + \dot\rho \hat{\boldsymbol\rho} + \rho \dot{\hat{\boldsymbol\rho}}, \qquad
\ddot{\boldsymbol{r}} = \ddot{\boldsymbol{R}} + \ddot\rho \hat{\boldsymbol\rho} + 2\dot\rho \dot{\hat{\boldsymbol\rho}} + \rho \ddot{\hat{\boldsymbol\rho}}
$$

Observations provide only the time variation of $\hat{\boldsymbol\rho}$; $\rho$ and $\dot\rho$ cannot be measured directly. The solution proceeds in three steps. First, fit a polynomial to $\hat{\boldsymbol\rho}(t)$ using angle data from multiple epochs, and take the first and second derivatives $\dot{\hat{\boldsymbol\rho}}$ and $\ddot{\hat{\boldsymbol\rho}}$ at the reference epoch. Second, substitute the acceleration expression into the two-body dynamical equation $\ddot{\boldsymbol{r}} = -\mu \boldsymbol{r}/r^3$, use $\hat{\boldsymbol\rho}\cdot\dot{\hat{\boldsymbol\rho}} = 0$ to write the component parallel to the line-of-sight direction separately, and combine it with the perpendicular component to eliminate $\dot\rho$ and $\ddot\rho$. Third, obtain a scalar equation containing only $\rho$, expand it into an eighth-degree polynomial whose coefficients depend on $\boldsymbol{R}$, $\dot{\boldsymbol{R}}$, $\ddot{\boldsymbol{R}}$, $\hat{\boldsymbol\rho}$, $\dot{\hat{\boldsymbol\rho}}$, $\ddot{\hat{\boldsymbol\rho}}$ and the gravitational constant $\mu$. After finding the positive real roots, solve for $\dot\rho$ from the perpendicular component and substitute back into the position and velocity expressions to obtain the initial orbit \cite{valladoFundamentalsAstrodynamicsApplications2022}. The station acceleration is given by the station motion model: ground stations must account for Earth rotation, and space-based stations for their own orbital dynamics.

## Eighth-Degree Equation and Multiple Solutions

The eighth-degree equation generally has multiple positive real roots, each corresponding to an orbit passing through the line-of-sight direction at the reference epoch; the number of roots depends on the observation geometry and the fitting order of the line-of-sight derivatives. Root selection relies on physical constraints, such as the target being on a bound orbit, the perigee altitude being in a reasonable range, and the energy and velocity being consistent with the mission background, followed by selecting the best among candidate solutions using the residuals of subsequent observations \cite{liuMultipleSolutionsInitial2025}. Under the two-body assumption, three optical observations usually give three solutions. After switching to circular restricted three-body problem dynamics in cislunar space, Liu et al.'s analysis of typical cislunar orbits shows that there can be up to four solutions, with the number varying with orbit type and observation conditions \cite{liuMultipleSolutionsInitial2025}.

## Perturbed Laplace Method in Cislunar Space

Cislunar targets are far away, observation arcs are short, and third-body gravity cannot be ignored, so the Laplace method derived under the two-body assumption has relatively large errors. Liu et al. ported the derivation directly to the circular restricted three-body problem, still reducing initial orbit determination to finding roots of a polynomial equation in pseudo-range; the resulting polynomial is more complex than in the two-body case and is called the perturbed Laplace method. That paper analyzed the number of polynomial solutions, compared the fitting polynomial orders used to obtain the first and second derivatives of the line-of-sight direction, recommended an eighth-order fitting polynomial when the observation arc is longer than 4 hours and lower orders for shorter arcs, and gave the influence of observation error on the solutions \cite{liuMultipleSolutionsInitial2025}. Ground stations and space-based optical stations can be deployed jointly to improve the observation geometry and extend the effective arc.

## Differences from Neighboring Methods

Gauss's method also uses angle observations only. It assumes the range from the target to the station, solves the geometric relation between two arcs from three line-of-sight directions, and repeatedly corrects the range until the orbit matches the observations, extrapolating in between using f and g series \cite{valladoFundamentalsAstrodynamicsApplications2022}. The Laplace method does not assume the range; instead it incorporates all observations into the derivatives of the line-of-sight direction and eliminates range directly using the dynamical equations, so it can readily use more than three observations, at the cost that angular noise is amplified by second-order differentiation, making it more sensitive to observation accuracy and fitting order.

The double pseudo-range method assumes pseudo-ranges at the first and last observation epochs, solves the intermediate arc using Lambert's problem, and iteratively corrects the pseudo-ranges by minimizing observation residuals \cite{HouXiYunDiYueKongJianMuBiaoDeShuangWeiJuFaDingChuGuiYanJiu2025}. Gooding's three-line-of-sight scheme reduces initial orbit determination to repeatedly solving Lambert's problem, and three line-of-sight directions suffice for convergence \cite{goodingNewProcedureSolution1997}. These methods all rely only on angle data and are ill-conditioned under short arcs: when the arc is extremely short, the line-of-sight direction changes little, the second derivative is close to the noise level, and the solutions of the eighth-degree equation are unstable \cite{qiuDroInitialOrbit2025}. A review of space object cataloging lists the improved Laplace method, the improved Gauss method, and pure angles-only methods as the three technical routes for initial orbit determination \cite{YangLeiKongJianMuBiaoBianMuDingGuiLiLunYuJiShuJinZhan2023}.

## Applications and Limitations

- Space object surveillance and cataloging: ground-based optical surveys have only short-arc angle data for newly detected targets; the Laplace method can quickly provide initial values for subsequent association and cataloging.
- Cislunar space situational awareness: for targets such as DROs, the perturbed Laplace method provides candidate initial orbits, and multiple solutions need to be disambiguated using subsequent observations or physical constraints.
- Usage limitations: at least three observations are required; in practice more observation points are used to fit derivatives. Angular noise is amplified by second-order differentiation, and ill-conditioning and multiple solutions under short arcs are the main risks. Results are usually used only as initial values, and are then handed to batch least squares or filtering for precise orbit determination.

## Related Concepts

- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)
- [Double Pseudo-Range Method](/en/glossary/dynamics/foundations/double-pseudo-range-method/)
- [Multiple Solutions Phenomenon](/en/glossary/navigation/multiple-solutions-phenomenon/)
- [Very Short Arc](/en/glossary/navigation/very-short-arc/)
- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
