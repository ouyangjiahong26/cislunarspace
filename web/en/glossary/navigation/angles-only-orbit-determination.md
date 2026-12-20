---
title: Angles-Only Orbit Determination
description: A method for determining the orbital parameters of a space object using only line-of-sight direction observations from optical sensors (azimuth and elevation, or right ascension and declination). A single observation epoch constrains only two dimensions along the line of sight; slant range and range rate cannot be measured directly, and the line-of-sight depth direction is weakly observable. Orbit determination relies on multi-station geometry, orbital dynamics constraints, and a sufficiently long observation arc.
keywords: angles-only orbit determination, Angles-Only Orbit Determination, angles-only OD, initial orbit determination, admissible region, weak observability, cislunar space situational awareness, angles-only tracking, angles-only orbit tracking
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-12-20
wechatShare:
  title: Angles-Only Orbit Determination
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Angles-Only Orbit Determination Explained | Term Definition
  description: A method for determining the orbital parameters of a space object using only line-of-sight directions from optical observations, with slant range not directly measurable and the line-of-sight depth weakly observable.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Angles-Only Orbit Determination Explained | Term Definition
  description: A method for determining the orbital parameters of a space object using only line-of-sight directions from optical observations, with slant range not directly measurable and the line-of-sight depth weakly observable.
  image: /logo.png
permalink: /en/glossary/navigation/angles-only-orbit-determination/
aliases:
  - Angles-Only Orbit Determination
  - angles-only OD
  - angles-only IOD
  - angles-only initial orbit determination
  - angles-only tracking
  - angles-only orbit tracking
  - angles-only measurement
  - 纯角度跟踪
  - 仅测角跟踪
  - 纯角度轨道确定
  - 仅测角定轨
related:
  - ref: navigation/very-short-arc
    relation: related
  - ref: navigation/multiple-solutions-phenomenon
    relation: related
  - ref: navigation/oc-residual
    relation: related
  - ref: observation/space-threat-assessment
    relation: related
  - ref: dynamics/foundations/laplace-method
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
  - ref: navigation/variable-range-pointing-vector
    relation: related
  - ref: navigation/strong-tracking-filter
    relation: related
---

# Angles-Only Orbit Determination

## Definition

Angles-Only Orbit Determination refers to the method of determining the orbital parameters of a space object using only line-of-sight direction observations measured by optical sensors, without range or range-rate data. Optical observations directly give the line-of-sight direction from the observing station to the target, which can be expressed as azimuth and elevation or as right ascension and declination. A single observation epoch constrains only the two components of the line-of-sight direction; slant range and range rate cannot be measured directly, and the line-of-sight depth direction is weakly observable. Orbit determination therefore relies on multi-station observation geometry, orbital dynamics constraints, and a sufficiently long observation arc \cite{baduraMultihypothesisApproachAnglesonly2026}. In cislunar space, targets are distant, observation opportunities are sparse, and multibody dynamics are strongly nonlinear, making angles-only orbit determination more difficult than in the low Earth orbit case. Note the distinction from autonomous orbit determination, which describes a spacecraft's autonomy from ground tracking and control, with observation means not limited to angles.

## Observation Model and Weak Observability

Let the position of the observing station in the inertial frame be $\boldsymbol{r}_s$ and the target position be $\boldsymbol{r}$; the line-of-sight vector is $\boldsymbol{\rho} = \boldsymbol{r} - \boldsymbol{r}_s$. The azimuth and elevation are given by the components of the line-of-sight vector:

$$\alpha = \arctan \frac{\rho_y}{\rho_x}, \qquad \beta = \arctan \frac{\rho_z}{\sqrt{\rho_x^2 + \rho_y^2}}.$$

The observation equation is written as $\boldsymbol{y}_k = \boldsymbol{h}(\boldsymbol{x}_k) + \boldsymbol{v}_k$, where $\boldsymbol{v}_k$ is zero-mean Gaussian white noise and its covariance matrix is determined by the angle measurement accuracy. The sensitivity of angular observations to position extends only in the two directions perpendicular to the line of sight; the partial derivative along the line-of-sight direction is close to zero, the normal equations are severely ill-conditioned, and slant range estimation is highly sensitive to noise and model errors \cite{chen2026constellationOptimization}. The shorter the arc, the smaller the angular change and the more pronounced the loss of information; even with angular-rate observations appended, the equivalent constraints cover only the line-of-sight direction and its derivatives. Multi-station observation, dynamics constraints, and accumulation over long arcs are the main ways to recover observability.

## Solution Approach

In the initial orbit determination stage, the classical Gauss method and the [Laplace method](/en/glossary/dynamics/foundations/laplace-method/) rely on three direction observations spanning a sufficiently long arc. Under short-arc conditions, the Admissible Region method first prunes the slant range and range rate plane using physical conditions such as the target being on a bound orbit, then searches for initial values within the region by minimizing observation residuals \cite{qiuDroInitialOrbit2025}. When an observation batch has multiple local minima or non-unique solutions, the multihypothesis approach first diagnoses whether existing algorithms can converge, then selects a solution strategy based on solution uniqueness, appending observations when necessary to remove ambiguity \cite{baduraMultihypothesisApproachAnglesonly2026}. In the statistical orbit determination stage, the extended Kalman filter and unscented Kalman filter update the state with angular observations; weak observability manifests as slow convergence, large covariance, and sensitivity to initial values.

## Application Value

Angles-only orbit determination is the entry link of space object surveillance and cataloging, and a key capability for cislunar space situational awareness. For non-cooperative targets, the target does not actively cooperate with ranging, so optical angle measurement is the primary source of information. For space-based observation constellations, angle-measuring payloads are lighter and more power-efficient than ranging payloads; multiple satellites in different orbit families form observation baselines, and the geometric configuration determines the achievable orbit determination accuracy. Constellation design studies often take angles-only orbit determination error as a core performance metric, for example propagating covariance with the state transition matrix, defining robust orbit determination accuracy over a set of threat scenarios, and using it to optimize a multi-target constellation \cite{chen2026constellationOptimization}.

## Related Concepts

- [Very Short Arc](/en/glossary/navigation/very-short-arc/)
- [Multiple Solutions Phenomenon](/en/glossary/navigation/multiple-solutions-phenomenon/)
- [OC Residual](/en/glossary/navigation/oc-residual/)
- [Space Threat Assessment](/en/glossary/observation/space-threat-assessment/)
- [Sextant](/en/glossary/navigation/sextant/)
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)
- [Variable Range Pointing Vector](/en/glossary/navigation/variable-range-pointing-vector/)
- [Strong Tracking Filter](/en/glossary/navigation/strong-tracking-filter/)
