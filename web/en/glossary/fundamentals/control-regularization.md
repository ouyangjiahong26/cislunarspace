---
title: Control Regularization
description: Replaces discontinuous optimal control (such as bang-off-bang) with a smooth parameterized function, removing the discontinuities in the control and making the optimization problem differentiable and solvable. Another name for the smoothing technique.
keywords: control regularization, Control Regularization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Control Regularization
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Control Regularization Explained | Term Definition
  description: Replaces discontinuous optimal control (such as bang-off-bang) with a smooth parameterized function, removing the discontinuities in the control and making the optimization problem differentiable and solvable. Another name for the smoothing technique.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Control Regularization Explained | Term Definition
  description: Replaces discontinuous optimal control (such as bang-off-bang) with a smooth parameterized function, removing the discontinuities in the control and making the optimization problem differentiable and solvable. Another name for the smoothing technique.
  image: /logo.png
permalink: /en/glossary/fundamentals/control-regularization/
---

# Control Regularization

## Definition

Control regularization is a treatment in indirect low-thrust trajectory optimization: the piecewise-constant thrust dictated by the sign of the switching function (a bang-off-bang structure) is replaced by a smooth parameterized function of thrust magnitude and direction, so control, state, and costate stay continuously differentiable and the shooting residuals can be solved stably by Newton-type iteration. It is also called the smoothing technique \cite{zhangSmoothingTechniqueIndirect2025}.

## Physical Mechanism and Engineering Value

In an indirect method the control follows Pontryagin's principle: the thrust magnitude sits at its upper bound while the switching function is positive and drops to zero when it is negative, jumping at each switch. The jump leaves the derivatives of the residuals with respect to the initial costate undefined near the switch, the Jacobian becomes ill-conditioned, and single shooting rarely converges from a rough guess. Control regularization writes the thrust magnitude as a hyperbolic-tangent or exponential function of the switching function that nearly coincides with the bang-bang solution away from the switch and transitions with an adjustable width near it. A continuation sequence then narrows the width so that the solutions approach the true switching structure \cite{taheriEnhancedSmoothingTechnique2016}. The price is that solutions inside the transition band no longer strictly satisfy the principle, so convergence is traded against final accuracy. Cislunar low-thrust transfers have long arcs, many switches, and constraints from the Sun-Earth-Moon phasing and eclipse windows, and Gaussian-type smoothing has been applied to such multi-mode trajectory optimization \cite{zhangGaussianSmoothingTechnique2026}.

## Related Concepts

- Cholesky Factorization
- [SPICE (Spacecraft Planet Instrument C-matrix Events)](/en/glossary/other/spice/)
- Parabolic Orbit
- Exterior Planet
- [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Indirect Shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)
