---
title: Control Parametrization and Throttle Factor
description: 'Control parametrization expresses an infinite-dimensional continuous thrust control signal with finitely many parameters (polynomial/Fourier coefficients, B-spline control points, spherical (T,α,β) variables, etc.), thereby converting the optimal control problem into nonlinear programming. This entry systematically introduces the basic idea of control parametrization, the continuity order and knot multiplicity rules of B-spline basis functions, the application of spherical control variables in CR3BP low-thrust optimization (HDDP) and the Cartesian switch when coordinates degenerate, the different values of the throttle factor as a dimensionless thrust magnitude variable in energy/fuel/time-optimal control (constant 1, determined by the switching function, bang-bang), and throttle functions for multimode propulsion.'
keywords: control parametrization, B-spline, spherical control variables, throttle factor, throttle function, polynomial basis, Fourier basis, thrust magnitude, low-thrust control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Control Parametrization and Throttle Factor
  desc: 'Parametrization methods such as polynomials, B-splines, spherical (T,α,β) variables, and throttle factors turn continuous thrust control into finite-dimensional NLP.'
  image: /logo.png
og:
  title: Control Parametrization and Throttle Factor Explained | Term Definition
  description: 'Control parametrization expresses continuous thrust control with finitely many parameters (polynomials, B-splines, spherical variables, throttle factors), converting the optimal control problem into nonlinear programming. This entry covers B-spline basis functions, the application of spherical control variables in the CR3BP, the values of the throttle factor in different optimality problems, and multimode throttle functions.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Control Parametrization and Throttle Factor Explained | Term Definition
  description: 'Control parametrization expresses continuous thrust control with finitely many parameters (polynomials, B-splines, spherical variables, throttle factors), converting the optimal control problem into nonlinear programming. This entry covers B-spline basis functions, the application of spherical control variables in the CR3BP, the values of the throttle factor in different optimality problems, and multimode throttle functions.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/control-parametrization/
---

# Control Parametrization and Throttle Factor

## Definition

Control parametrization is a method of expressing an infinite-dimensional continuous thrust control $\boldsymbol{u}(t)$ with finitely many parameters. Let $\boldsymbol{u}(t) = \sum_{i} c_i\,\phi_i(t)$, where $\{\phi_i\}$ is a chosen basis function family and $\{c_i\}$ are the coefficients to be optimized; the optimal control problem is then converted into a nonlinear program (NLP) in $\{c_i\}$. Commonly used basis function families include polynomials, Fourier series, and B-splines\cite{deboorPracticalGuideSplines1978}. The throttle factor / throttle function is a scalar/functional parameterization specific to low-thrust engines, describing how thrust magnitude varies with time\cite{colagrossiGuidanceNavigationControl2021}.

## Polynomial and Fourier Bases

The simplest parameterization. The polynomial basis $\phi_i(t) = t^i$ is suitable for smooth control, but becomes numerically ill-conditioned at high order. Switching to Chebyshev or Legendre polynomials improves the condition number. The Fourier basis $\phi_i(t)=\cos(i\omega t), \sin(i\omega t)$ is suitable for periodic control (such as libration-point orbit maintenance). The disadvantage of both bases is global support: changing one coefficient affects the entire control profile, making local abrupt changes (such as thrust switches) difficult to express.

## B-spline Parametrization

B-splines express control signals with piecewise polynomials and finitely supported basis functions and are the most commonly used parameterization form in trajectory optimization. Let the control signal be expressed as

$$
\boldsymbol{u}(t) = \sum_{i} \boldsymbol{P}_i\,B_{i,q}(t),
$$

where $\boldsymbol{P}_i$ are control points (optimization variables) and $B_{i,q}(t)$ are B-spline basis functions of order $q$ (degree $q-1$). Key properties:

- Local support. Each $B_{i,q}$ is nonzero only over $q$ knot intervals, so adjusting one control point affects only a local region; this is superior to global bases and especially suitable for transfers with thrust switches.
- Continuity order. When interior knots are not repeated, a B-spline of order $q$ guarantees $C^{q-1}$ continuity. Repeated knots lower the continuity order there, which can be used to express thrust discontinuities (such as on-off switching in multimode propulsion).
- Convex hull property. The B-spline curve lies within the convex hull of its control points, making thrust magnitude constraints easy to impose.

Sanchez et al. used B-splines for trajectory optimization and attitude control in 2020, and they can be combined with [direct collocation](/en/glossary/dynamics/numerical-methods/differential-correction/) or [HDDP](/en/glossary/dynamics/optimal-control/hddp/).

## Spherical Control Variables

In CR3BP low-thrust optimization, HDDP\cite{azizHybridDifferentialDynamic2019} adopts spherical parameterization: the thrust is decomposed into magnitude $T$ and two direction angles $\alpha,\beta$

$$
\boldsymbol{u} = [T,\alpha,\beta]^T,
$$

The direction angles are defined in the radial-transverse-normal (RSW) frame, and conversion to the synodic frame is

$$
\begin{bmatrix}T_r\\T_s\\T_w\end{bmatrix} = \begin{bmatrix} T\sin\alpha\cos\beta\\T\cos\alpha\cos\beta\\T\sin\beta\end{bmatrix},\qquad \boldsymbol{T}_{syn} = [\hat{\boldsymbol{r}}_2\ \hat{\boldsymbol{s}}\ \hat{\boldsymbol{w}}]\boldsymbol{T}_{RSW}。
$$

Advantages: magnitude and direction are decoupled, the magnitude constraint $0\le T\le T_{\max}$ is simple, and trust-region scaling can be set independently for magnitude (normalized by $T_{\max}$) and angles (allowing larger steps).

Coordinate degeneracy handling: when the position vector $\boldsymbol{r}_2$ is collinear with the velocity vector, the RSW basis cannot be defined ($\hat{\boldsymbol{s}},\hat{\boldsymbol{w}}$ are indeterminate); in this case switch to Cartesian control $\boldsymbol{u}=[T_x,T_y,T_z]^T$.

## Throttle Factor and Throttle Function

The throttle factor is a dimensionless thrust magnitude variable $u\in[0,1]$ for low-thrust engines, where $u=0$ means off and $u=1$ means full thrust, decoupled from direction angles. Its optimal value is determined by the [switching function](/en/glossary/dynamics/optimal-control/bang-bang-control/) given by the [Pontryagin minimum principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/):

- Time-optimal control: throttle is constantly 1 (always full thrust).
- Fuel-optimal control: throttle takes bang-bang form, determined by the sign of the switching function as 0 or 1, equivalent to the limit of energy-optimal homotopy.
- Energy-optimal control: throttle takes continuous values, determined jointly by the costate variables and the homotopy parameter.

Du et al.\cite{duNovelCalculationMethod2024} and Tu et al.\cite{tuOptimalControlLowthrust2025} give throttle profile examples for CR3BP low-thrust orbit collision avoidance and Halo transfers\cite{duTwoTrajectoryConfigurations2023}.

The throttle function is the generalization of the throttle factor to multimode propulsion systems. Zhang Z et al.'s 2026 dual-mode electric propulsion system uses two throttle functions $\delta_{P1}(t),\delta_{P2}(t)\in\{0,1\}$ to determine the on-off state of each mode, and derives bang-bang solutions from the [Pontryagin minimum principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)\cite{zhangGaussianSmoothingTechnique2026}. Within the [indirect method](/en/glossary/dynamics/optimal-control/indirect-methods/) framework, the throttle function is an explicit expression of the optimal control rather than an externally imposed parameterization.

## Application Points

- Choose basis functions to match physics. Transfers with thrust switches use B-splines (local support) or discretized switching functions. Smooth continuous low thrust uses Fourier/Chebyshev.
- Spherical vs. Cartesian. Spherical variables are friendly to direction trust regions and natural for magnitude constraints, but must handle RSW degeneracy. Cartesian variables have no degeneracy issue, but the magnitude constraint is nonconvex ($\|\boldsymbol{T}\|\le T_{\max}$).
- Nature of throttle as an optimization variable. In indirect methods the throttle is given analytically by the switching function and is not an optimization variable. In direct methods the throttle is an independent optimization variable at each collocation point, subject to the path constraint $0\le u_k\le 1$.
- B-spline order selection. Low thrust usually takes order 3-5 ($C^2$-$C^4$). Too high an order introduces numerical ill-conditioning; too low cannot express the required thrust rate of change.
- Knot repetition expresses discontinuities. Repeating knots at multimode propulsion switches lowers the continuity order.

## Related Concepts

- [Differential Dynamic Programming (DDP/iLQR/HDDP)](/en/glossary/dynamics/optimal-control/hddp/)
- [Pontryagin Minimum Principle (PMP)](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Indirect Method](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Direct Collocation](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Switching Function](/en/glossary/dynamics/optimal-control/bang-bang-control/)
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)
- [Fuel-Optimal Control](/en/glossary/dynamics/optimal-control/fuel-optimal/)

## References

- Sanchez, P., et al., 2020, Application of B-spline control parametrization in trajectory optimization and attitude control, reference to be added
