---
title: PDF Transformation Rule
description: When a continuous one-to-one transformation between random vectors is known, the rule for transforming the probability density function of one variable into the probability density function of another variable through the Jacobian determinant.
keywords: PDF transformation rule, PDF Transformation Rule
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: PDF Transformation Rule
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: PDF Transformation Rule Explained | Term Definition
  description: When a continuous one-to-one transformation between random vectors is known, the rule for transforming the probability density function of one variable into the probability density function of another variable through the Jacobian determinant.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: PDF Transformation Rule Explained | Term Definition
  description: When a continuous one-to-one transformation between random vectors is known, the rule for transforming the probability density function of one variable into the probability density function of another variable through the Jacobian determinant.
  image: /logo.png
permalink: /en/glossary/fundamentals/pdf-transformation-rule/
---

# PDF Transformation Rule

## Definition

The PDF transformation rule states how to obtain the probability density function of one random vector from that of another when a continuous, differentiable, one-to-one transformation exists between them: the new density equals the original density evaluated at the inverse transformation times the absolute value of the Jacobian determinant of the inverse. It is the basis for probabilistic orbit analysis problems such as the uncertain Lambert problem \cite{hallHigherorderSensitivityMatrix2020}.

## Physical Mechanism and Engineering Value

The rule expresses conservation of probability mass: the probability that a random point falls in an infinitesimal volume element equals the probability that it falls in the image of that element, and the ratio of the two volumes is the absolute value of the Jacobian determinant, so the density must be scaled by that ratio to keep the total probability equal to one. In the linear Gaussian case the rule reduces to the congruence transformation of the covariance matrix. For a nonlinear transformation the Jacobian varies from point to point, the density is amplified where the determinant shrinks, and it becomes singular at folds where the determinant approaches zero. In cislunar orbit analysis the transformation maps the error distribution of the initial state or of the initial velocity direction onto the distribution of the arrival state, perilune parameters, or orbital elements: the uncertain Lambert problem maps initial position errors through the Lambert solver to the arrival end, and higher-order sensitivity matrices supply the Jacobian of the mapping and its nonlinear corrections \cite{hallHigherorderSensitivityMatrix2020}. Reachability set and collision probability computations rely on the same rule \cite{schumacherUncertainLambertProblem2015}. The rule requires an invertible differentiable transformation, multivalued maps must be handled branch by branch, and regions where the Jacobian is nearly singular must be identified so that linearized covariance propagation is not misused.

## Related Concepts

- [Control Regularization](/en/glossary/fundamentals/control-regularization/)
- Cholesky Factorization
- [SPICE (Spacecraft Planet Instrument C-matrix Events)](/en/glossary/other/spice/)
- Parabolic Orbit
- [Uncertainty Propagation](/en/glossary/fundamentals/uncertainty-propagation/)
- [Jacobian Matrix](/en/glossary/fundamentals/jacobian-matrix/)
- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
- [Adaptive Polynomial Chaos Expansion](/en/glossary/dynamics/libration-point-orbits/apce/)
