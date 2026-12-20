---
title: Homotopy Method
description: A core numerical means in low-thrust trajectory optimization to gradually deform a smooth energy-optimal solution into a bang-bang fuel-optimal solution, or to lower a high-thrust solution to a target low thrust, by constructing a homotopy function H(y,κ)=κF(y)+(1-κ)G(y) connecting an "easy problem" and a "target problem" and tracking the zero path as κ goes from 0 to 1 to solve a hard two-point boundary value problem.
keywords: homotopy method, Homotopy Method, homotopy continuation, smoothing technique, smoothing homotopy, α homotopy, p homotopy, power homotopy, sigmoid homotopy, thrust homotopy, L2-L1 homotopy, energy-fuel optimal, indirect method, two-point boundary value problem
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-28
wechatShare:
  title: Homotopy Method
  desc: The core numerical method in low-thrust trajectory optimization for gradually deforming an energy-optimal solution into a fuel-optimal solution.
  image: /logo.png
og:
  title: Homotopy Method Explained | Term Definition
  description: A core numerical means in low-thrust trajectory optimization to gradually deform a smooth energy-optimal solution into a bang-bang fuel-optimal solution, or to lower a high-thrust solution to a target low thrust, by constructing a homotopy function H(y,κ)=κF(y)+(1-κ)G(y) connecting an "easy problem" and a "target problem" and tracking the zero path as κ goes from 0 to 1 to solve a hard two-point boundary value problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Homotopy Method Explained | Term Definition
  description: A core numerical means in low-thrust trajectory optimization to gradually deform a smooth energy-optimal solution into a bang-bang fuel-optimal solution, or to lower a high-thrust solution to a target low thrust, by constructing a homotopy function H(y,κ)=κF(y)+(1-κ)G(y) connecting an "easy problem" and a "target problem" and tracking the zero path as κ goes from 0 to 1 to solve a hard two-point boundary value problem.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/homotopy-method/
---

# Homotopy Method

## Definition

The homotopy method (also called homotopy continuation) is a class of numerical methods for solving nonlinear systems of equations $\mathbf{F}(\mathbf{y})=\mathbf{0}$. Its idea is to construct a homotopy function $\mathbf{H}(\mathbf{y},\kappa)$ with parameter $\kappa\in[0,1]$ such that

$$\mathbf{H}(\mathbf{y},0)=\mathbf{G}(\mathbf{y})\ \text{(easy initial problem)},\qquad \mathbf{H}(\mathbf{y},1)=\mathbf{F}(\mathbf{y})\ \text{(target problem)},$$

then start from the known solution at $\kappa=0$, track the zero curve of $\mathbf{H}(\mathbf{y},\kappa)=\mathbf{0}$ to $\kappa=1$, and obtain the solution of $\mathbf{F}(\mathbf{y})=\mathbf{0}$\cite{watsonNumericalLinearAlgebra1986}; see also Allgower and Georg 1990\cite{allgowerNumericalContinuationMethods1990}.

Relationship with [numerical continuation](/en/glossary/dynamics/numerical-methods/continuation/): the homotopy method is a subclass of continuation methods; it concretizes the parameter $\lambda$ as the homotopy parameter $\kappa$, and concretizes the parameterized equation as an artificially constructed homotopy function $\mathbf{H}$. Continuation geometrically tracks the solution curve of an existing equation. Homotopy first artificially embeds a family of equations and then tracks it. The two share the same path-tracking algorithms (predictor-corrector, pseudo-arclength), but their starting points differ: continuation advances from a single known solution to the family to which that solution belongs. Homotopy starts from an artificially constructed simple problem with a known solution to attack a difficult problem that originally has no usable initial guess\cite{guanyutong2026}.

In orbital mechanics, the difficult problem is usually a two-point boundary value problem (TPBVP) derived by the [indirect method](/en/glossary/dynamics/optimal-control/indirect-methods/): the convergence domain of the initial costate is extremely small, and the fuel-optimal control has a discontinuous bang-bang structure, so direct shooting almost never converges. The homotopy method gradually deforms a smooth, easily convergent sister problem (such as the energy-optimal problem) into the target problem, replacing one large jump with hundreds of small steps; it is the key bridge from theoretical optimality to engineering solvability for indirect methods\cite{bertrandNewSmoothingTechniques2002a,gergaudHomotopyMethodMinimum2006,haberkornLowThrustMinimumfuel2004,taheriEnhancedSmoothingTechnique2016}.

## Construction of Homotopy Functions

### General Form

The most commonly used form is a convex combination; see also Pan Xun and Pan Binfeng 2019:

$$\mathbf{H}(\mathbf{y},\kappa)=\kappa\,\mathbf{F}(\mathbf{y})+(1-\kappa)\,\mathbf{G}(\mathbf{y}),$$

where $\mathbf{G}$ is the initial problem (at $\kappa=0$), and $\mathbf{F}$ is the target problem (at $\kappa=1$). The choice of $\mathbf{G}$ determines the name of the homotopy:

| Construction | $\mathbf{G}(\mathbf{y})$ | Solution at $\kappa=0$ | Applicability |
| :--- | :--- | :--- | :--- |
| Newton homotopy | $\mathbf{F}(\mathbf{y})-\mathbf{F}(\mathbf{y}_0)$ | Near the known guess $\mathbf{y}_0$ | Simplest to construct, but requires $\mathbf{y}_0$ to be already close to the true solution |
| Fixed-point homotopy | $\mathbf{y}-\mathbf{y}_0$ | $\mathbf{y}=\mathbf{y}_0$ | Independent of the concrete form of $\mathbf{F}$, universal. Less stringent requirements on $\mathbf{y}_0$ |
| Scale-invariant affine homotopy | Affine combination, insensitive to the scale of $\mathbf{y}$ | None | More robust when variable dimensions differ greatly |
| Cost homotopy | Convex combination of performance indices | Energy-optimal solution | Mainstream practice for low-thrust fuel-optimal problems (see below) |

Newton and fixed-point homotopies are used when a rough guess already exists and an exact solution is sought. Cost homotopy and the thrust homotopy below are used to jump from one physically easy solution to another physically difficult solution; they are the two most important types in orbit optimization.

### From Energy-Optimal to Fuel-Optimal (Cost Homotopy)

In spacecraft low-thrust optimal control, the energy-optimal ($L^2$-norm) performance index

$$J_E=\int_{t_0}^{t_f}\|\mathbf{u}(t)\|^2\,dt$$

has a continuous, smooth control law and a wide convergence domain. The fuel-optimal ($L^1$-norm)

$$J_F=\int_{t_0}^{t_f}\|\mathbf{u}(t)\|\,dt$$

corresponds to discontinuous bang-bang / bang-off-bang control, and direct solution by [shooting methods](/en/glossary/dynamics/numerical-methods/differential-correction/) almost never converges. Bertrand and Epenoy 2002 introduced a smoothed performance index

$$J_\varepsilon=\int_{t_0}^{t_f}\bigl[\|\mathbf{u}\|-\varepsilon\,F(\|\mathbf{u}\|)\bigr]\,dt,$$

where $F$ is a continuous perturbation function (such as $F(w)=w(1-w)$, logarithmic barrier terms, sigmoid forms, etc.), and $\varepsilon\in[0,1]$ is the homotopy parameter. At $\varepsilon=1$, $J_\varepsilon$ degenerates to the energy-optimal (smooth) problem; as $\varepsilon\to 0$, it approaches the fuel-optimal (bang-bang) problem. The solution strategy: take a decreasing sequence $\varepsilon_1>\varepsilon_2>\cdots>\varepsilon_n\to 0$, and at each step use the costate from the previous step as the initial guess to solve the subproblem.

### Choice of Smoothing Functions

Above, $J_\varepsilon$ denotes the whole performance index; below, $L$ denotes the integrand cost within it, and $\|\mathbf u\|$ is abbreviated as $u$. The fuel-optimal cost $L=u$ corresponds to bang-bang control, and direct shooting is difficult to converge. Smoothing approaches commonly used in the literature fall into three families: α homotopy, p homotopy, and sigmoid homotopy. Below, the constant-mass approximation is used, the mass costate is set to zero, and the switching function retains only the velocity costate term, $S=\|\boldsymbol\lambda_v\|-1$. Let $\rho_v=\|\boldsymbol\lambda_v\|$, then $S=\rho_v-1$. All three families map $S$ to a continuous control quantity; they differ in the shape of the mapping function and in how it is steepened\cite{parrishLowThrustTrajectory2018}. A further class, logarithmic barrier homotopy, is not among the three families and is listed separately below.

- α homotopy: take a convex combination of $L^1$ and $L^2$ as the cost, $L=\alpha u+(1-\alpha)u^2$, where $u=\|\mathbf u\|$, $\alpha\in[0,1]$. $\alpha=0$ corresponds to energy-optimal, $\alpha=1$ corresponds to fuel-optimal. The optimal control law is $u_\alpha^*=\operatorname{clip}\left((\rho_v-\alpha)/[2(1-\alpha)],0,1\right)$, where $\rho_v$ is the magnitude of the velocity costate. The control law takes 0 when $\rho_v\le\alpha$ and 1 when $\rho_v\ge 2-\alpha$; for finite $\alpha$, exact off segments and full-thrust segments are obtained. As $\alpha$ approaches 1, the transition slope $1/[2(1-\alpha)]$ diverges, the dead zone and saturation zone shrink toward $\rho_v=1$, and the limit is bang-bang. Polynomial smoothing and L2-L1 homotopy both belong to this family: polynomial smoothing takes $F(w)=w(1-w)$, with cost $L=u-\varepsilon u(1-u)=(1-\varepsilon)u+\varepsilon u^2$, consistent with the above expression at $\alpha=1-\varepsilon$\cite{bertrandNewSmoothingTechniques2002a,caillauMinimumFuelControl2012}. The control law has derivative discontinuities at $\rho_v=\alpha$ and $\rho_v=2-\alpha$; when the number of switches increases at low thrust, accuracy degrades, and second-order optimality conditions are also hard to verify.

- p homotopy: write the cost as a power of the thrust magnitude, $L=u^p$, $p\in(1,2]$. Start from the energy-optimal solution at $p=2$, and gradually lower $p$ to 1. The optimal control law is $u_p^*=\operatorname{clip}\left((\rho_v/p)^{1/(p-1)},0,1\right)$. At $p=2$ it degenerates to the energy-optimal $u=\rho_v/2$. As $p$ approaches 1, the exponent $1/(p-1)$ diverges, $\mathrm du_p^*/\mathrm d\rho_v$ increases with $p\to1$, the limit is bang-bang, and the homotopy step must be very small. For finite $p$, the control is zero only at $\rho_v=0$, with no segmented dead zone. Its advantage is that the objective function at $p=2$ can be directly used for direct optimization, providing reliable initial costates for the indirect method\cite{parrishLowThrustTrajectory2018}. The control law has a derivative discontinuity only at the saturation boundary $\rho_v=p$ due to clipping; the minimum-control side is smooth.

- sigmoid homotopy: add an entropy-type regularization term to the fuel cost, $L=u+\varepsilon[u\ln u+(1-u)\ln(1-u)]$. The optimal control law is $u_\varepsilon^*=\sigma\left((\rho_v-1)/\varepsilon\right)$, where $\sigma$ is the logistic function. The smaller $\varepsilon$, the narrower the transition band; as $\varepsilon\to 0$ it tends to a step, with bang-bang as the limit. For any $\varepsilon>0$, the control law is smooth everywhere and the control always lies in $(0,1)$; for finite $\varepsilon$ there are no exact off segments or full-thrust segments, requiring event detection or post-processing to refine switching times. Extended logarithmic smoothing rewrites logarithmic smoothing onto the switching function, producing the same control law $\sigma(S/\varepsilon)$; combined with the state transition matrix method, a high-precision Jacobian can be obtained. Parametric sigmoids such as $\tanh$, algebraic functions, and the error function erf also belong to this family; among them, the error function converges faster than $\tanh$ and algebraic forms in the L1 to L2 halo transfer example\cite{zhangSmoothingTechniqueIndirect2025}. The starting point of sigmoid homotopy is not the energy-optimal problem but the smoothed fuel problem with finite $\varepsilon$; Parrish takes $\varepsilon=1$ and gradually lowers it to $10^{-4}$, using the energy-optimal solution only as an initial guess\cite{parrishLowThrustTrajectory2018}.

- Logarithmic barrier homotopy: not belonging to the above three families. It adds $-\varepsilon\ln(u(1-u))$ to the cost, forcing $0<u<1$ and making Hamiltonian maximization differentiable everywhere, used to alleviate the accuracy degradation of α homotopy at low thrust\cite{caillauMinimumFuelControl2012}.

The main differences among the three families are shown in the table below.

| Item | α homotopy | p homotopy | sigmoid homotopy |
| :--- | :--- | :--- | :--- |
| Homotopy parameter | $\alpha$ from 0 to 1 | $p$ from 2 to 1 | $\varepsilon$ from large to small |
| Control law | $\operatorname{clip}\left(\frac{\rho_v-\alpha}{2(1-\alpha)},0,1\right)$ | $\operatorname{clip}\left(\left(\frac{\rho_v}{p}\right)^{1/(p-1)},0,1\right)$ | $\sigma\left(\frac{\rho_v-1}{\varepsilon}\right)$ |
| Off segments | Dead zone $\rho_v\le\alpha$ gives exact $u=0$ | Only $\rho_v=0$ is zero, no segmented dead zone | Always interior, no exact 0 or 1 |
| Steepening mechanism | Slope $1/[2(1-\alpha)]$ increases | Exponent $1/(p-1)$ increases | Transition width decreases with $\varepsilon$ |
| Smoothness | Derivative discontinuous at minimum and maximum control | Derivative discontinuous at maximum control | Smooth everywhere |
| Number of intermediate parameters | No comparison data | About 20 intermediate parameters for two-body dynamics | About 3 intermediate parameters for two-body dynamics |

According to the comparison of Parrish 2018, smoothness from high to low is sigmoid, p, α. To reach an equally sharp bang-bang solution, under two-body dynamics p homotopy requires about 20 intermediate parameters and sigmoid homotopy about 3; sigmoid allows larger homotopy steps. Under three-body dynamics both require more intermediate parameters\cite{parrishLowThrustTrajectory2018}.

An engineering empirical criterion is: for a given $\varepsilon$, the closeness of the optimal control to bang-bang improves as $\varepsilon$ decreases. Empirically, at $\varepsilon\sim 10^{-5}$, the thrust profile is almost indistinguishable from true bang-bang\cite{zhangSmoothingTechniqueIndirect2025}.

### Thrust Magnitude Homotopy (thrust continuation / thrust homotopy)

Another class of homotopy treats the thrust upper bound $T_{\max}$ as the homotopy parameter: start from a larger, easily convergent $T_L$ and gradually lower it to the target $T_{\max}$\cite{Caillau2012}. The actual thrust magnitude in the dynamical equations is written as

$$T(\kappa)=T_{\max}+\kappa\,(T_L-T_{\max}),\qquad \kappa\in[0,1],$$

$\kappa=0$ corresponds to the target low thrust (hard), and $\kappa=1$ corresponds to high thrust (easy). This idea is also used to pull back the target point of a perturbed Lambert problem, gradually pulling the target point from the position of the two-body Lambert solution back to the true multi-body position, adjusting the deviation proportionally at each step (homotopy iteration method).

### Continuation Chain from LP to $T_{\min}$ to CEV

Electric propulsion missions commonly use a three-stage homotopy chain to avoid specifying any user guess\cite{yoonMinimumfuelLowthrustTrajectories2023}:

1. Limited-power problem (LP): assume constant power and arbitrarily small thrust (no switching); it can be solved with zero initial values.
2. Minimum-thrust problem ($T_{\min}$): starting from the LP solution, continue to find the minimum thrust value feasible at a given angular distance, used to verify the existence of a CEV problem solution.
3. Constant exhaust velocity finite-thrust problem (CEV): starting from the $T_{\min}$ solution, continue to the given $T_{\mathrm{cev}}\geq T_{\min}$, obtaining a realistic bang-off-bang fuel-optimal solution with switches.

Each stage embeds the boundary value problem into a one-parameter family via Newton homotopy and advances step by step. This workflow is the hallmark of the Petukhov school's cislunar low-thrust orbit optimization.

### Endpoint Homotopy

Reduce the required thrust by adjusting the phase of the transfer departure point on the parking orbit: drag the departure point backward along the orbit motion, increasing the number of transfer revolutions and thereby spreading the required velocity increment. This is a classic means in electric-propulsion Earth–Moon transfer design for gradually reducing thrust, equivalent to thrust magnitude homotopy in increasing transfer duration.

## Path-Tracking Algorithms

After constructing the homotopy function, one still needs to track the zero path of $\mathbf{H}(\mathbf{y},\kappa)=\mathbf{0}$. There are two types of approaches:

### Discrete Homotopy

Divide $\kappa$ from 0 to 1 into discrete nodes $0=\kappa_1<\kappa_2<\cdots<\kappa_m=1$, solve each subproblem in turn, using the previous step's solution as the next step's initial guess. Advantages: simple to implement. Disadvantage: fails to converge when adjacent nodes are too far apart. When the homotopy curve has turning points ($d\kappa/ds=0$), it fails directly.

### Continuous Homotopy

Track along the tangent direction of the homotopy curve with pseudo-arclength $\Delta s$ as the step size (i.e., the pseudo-arclength method in [numerical continuation](/en/glossary/dynamics/numerical-methods/continuation/)): compute the Jacobian at the current node $(\kappa_i,\mathbf{y}_i)$, predict the next step tangentially, then correct with Newton's method. Because the stepping direction is determined by the curve tangent, $\kappa$ can increase or decrease during tracking, so turning points can be bypassed. The thrust magnitude homotopy curve exhibits turning points multiple times near $\kappa\approx 0.85$ and produces multiple local optimal solutions; discrete homotopy cannot handle this at all and continuous homotopy must be used; see Pan Xun and Pan Binfeng 2019.

Predictor-corrector is the standard implementation of continuous homotopy: first predict one step tangentially with Euler's method, then correct to the zero path with Newton iteration.

## Role in Low-Thrust Trajectory Optimization

When the indirect method solves low-thrust optimal control problems, the shooting function of the state–costate coupled two-point boundary value problem is extremely sensitive to the initial costate, and the convergence radius is so small that a usable initial guess can hardly be given, especially when thrust is small (many revolutions, many switches) or when the control is bang-bang. The homotopy method overcomes this difficulty through two mechanisms:

1. Enlarging the convergence domain: each subproblem differs from the previous step only by $\Delta\kappa$, so the previous solution naturally falls within the Newton convergence domain of the current subproblem; advancing step by step is equivalent to amplifying the convergence radius by several orders of magnitude.
2. Handling discontinuous control: cost homotopy makes the control continuously differentiable for $\varepsilon>0$, so the state transition matrix method can be used normally for Jacobian computation. When $\varepsilon$ is sufficiently small, the control is already close to bang-bang, and discrete event detection is then used to refine the switching times.

Empirically, Haberkorn et al. 2004 used cost homotopy plus single shooting to solve an LEO–GEO 0.1 N-class minimum-fuel transfer (hundreds of revolutions, hundreds of switches). Pan Xun and Pan Binfeng 2019 used thrust magnitude homotopy plus pseudo-arclength tracking to solve a 1 N time-optimal transfer from GEO to $L_2$, and found 13 local optimal solutions near a turning point. Zhang et al. 2025 used erf smoothed homotopy to solve a minimum-fuel transfer from $L_1$ Halo to $L_2$ Halo, consuming only 0.34% of the spacecraft mass.

## Distinction from Numerical Continuation

In the literature, the three terms continuation, homotopy, and homotopy continuation are often mixed, but their engineering meanings differ:

| Dimension | Numerical continuation | Homotopy method |
| :--- | :--- | :--- |
| Starting point | One known solution in a family | The solution of an artificially constructed simple problem |
| Parameter | Physical parameter ($C$, amplitude, model fidelity) | Artificially embedded homotopy parameter $\kappa$ / $\varepsilon$ |
| Goal | Sweep out the solution branch under that parameter | Deform the simple problem's solution into the original problem's solution |
| Typical application | Periodic orbit family scanning, model transition | Fuel-optimal bang-bang control, low-thrust convergence |

Both share path-tracking algorithms (natural parameter, pseudo-arclength, predictor-corrector), but their purpose and construction differ: continuation is descriptive (what does this curve look like), while homotopy is a solution tool (I construct a curve to reach the target solution).

## Related Concepts

- [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/)

- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)

- [Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Co-state Normalization](/en/glossary/dynamics/optimal-control/co-state-variables/)

- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

## References

- Pan X, Pan B F. 2019. Low-thrust transfer orbit optimization of cislunar $L_2$ point based on homotopy method, bibliographic entry to be completed
