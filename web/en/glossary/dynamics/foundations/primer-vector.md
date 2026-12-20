---
title: Primer Vector
description: The optimal thrust vector p(t)=-λ_v(t) introduced by Lawden in 1963, a unified expression of the first-order necessary conditions for optimal transfers with both continuous and impulsive thrust. Under continuous thrust it determines the optimal thrust direction and throttle switching; under impulsive transfers it specifies impulse times, directions, and whether additional impulses are needed. Covers the primer vector equation, the impulsive necessary conditions given by Lion and Handelsman in 1968, the costate-control transformation, thrust-magnitude switching, and cislunar application notes.
keywords: primer vector, Primer Vector, ignition vector, Lawden, costate velocity, switching function, optimal thrust direction, impulsive transfer optimality, Lion-Handelsman, Jezewski-Rozendaal, indirect methods
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Primer Vector
  desc: 'Lawden''s optimal thrust criterion: the negative of the velocity costate, determining the optimal thrust direction and impulse times.'
  image: /logo.png
og:
  title: Primer Vector Explained | Optimal Control and Impulsive Transfers
  description: The optimal thrust vector p(t)=-λ_v(t) introduced by Lawden in 1963, a unified expression of the first-order necessary conditions for optimal transfers with both continuous and impulsive thrust. Covers the primer vector equation, impulsive necessary conditions, the Lion-Handelsman gradient method, and cislunar application notes.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Primer Vector Explained | Optimal Control and Impulsive Transfers
  description: The optimal thrust vector p(t)=-λ_v(t) introduced by Lawden in 1963, a unified expression of the first-order necessary conditions for optimal transfers with both continuous and impulsive thrust. Covers the primer vector equation, impulsive necessary conditions, the Lion-Handelsman gradient method, and cislunar application notes.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/primer-vector/
---

# Primer Vector

## Definition

The primer vector is a term introduced by Lawden in 1963 in his foundational work *Optimal Trajectories for Space Navigation*. It is defined as the negative of the velocity costate variable:

$$
\mathbf{p}(t)\equiv-\boldsymbol{\lambda}_v(t).
$$

It is the core adjoint quantity of the [Pontryagin minimum principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/) in optimal control problems for spacecraft with thrust: in the continuous-thrust case it determines the optimal thrust direction and throttle timing; in the impulsive-thrust case it determines the time and direction of impulse application and whether additional impulses are needed. The term itself comes from Lawden's experience serving in the artillery during World War II: the propellant in an artillery cartridge is ignited by a primer charge, and $p=1$ is the ignition signal; this account comes from a private letter from Lawden to Prussing in 1990\cite{prussingPrimerVectorTheory2010}.

The Chinese translation is not uniform: renderings corresponding to "pioneer vector", "ignition vector", and "initial vector" all appear in the literature. This article adopts the pioneer-vector rendering, because it contains no firearm metaphor while retaining the leading-indicator role of $\mathbf{p}(t)$ in the optimal control law.

## Derivation: From the Minimum Principle to the Primer Vector

Consider a variable-mass spacecraft in a central gravitational field. The state equations are

$$
\dot{\mathbf{r}}=\mathbf{v},\quad \dot{\mathbf{v}}=\mathbf{g}(\mathbf{r})+\frac{T_{\max}}{m}\,u\,\boldsymbol{\alpha},\quad \dot{m}=-\frac{T_{\max}}{c}\,u,
$$

where $\boldsymbol{\alpha}$ is the thrust direction unit vector ($\|\boldsymbol{\alpha}\|=1$), $u\in[0,1]$ is the throttle ratio, and $c=I_{sp}g_0$ is the exhaust velocity. The Hamiltonian is

$$
H=\boldsymbol{\lambda}_r^{\mathrm{T}}\mathbf{v}+\boldsymbol{\lambda}_v^{\mathrm{T}}\mathbf{g}(\mathbf{r})+u\,T_{\max}\!\left(\frac{\boldsymbol{\lambda}_v^{\mathrm{T}}\boldsymbol{\alpha}}{m}-\frac{\lambda_m}{c}\right).
$$

Minimizing $H$ with respect to $\boldsymbol{\alpha}$ (that is, the opposite of maximizing $\boldsymbol{\lambda}_v^{\mathrm{T}}\boldsymbol{\alpha}$ with respect to $-\boldsymbol{\alpha}$) gives the optimal thrust direction

$$
\boldsymbol{\alpha}^{*}=\frac{\mathbf{p}(t)}{\|\mathbf{p}(t)\|},\qquad \mathbf{p}(t)\equiv-\boldsymbol{\lambda}_v(t),
$$

that is, the optimal thrust direction is aligned with the primer vector. Substituting into the Hamiltonian, the control-related term reduces to

$$
H_c=u\,T_{\max}\!\left(-\frac{\|\mathbf{p}\|}{m}-\frac{\lambda_m}{c}\right)=u\,\Phi(t),
$$

where $\Phi(t)$ is the switching function. By the minimum principle, $u^{*}=0$ when $\Phi>0$ (engine off) and $u^{*}=1$ when $\Phi<0$ (full thrust), which is the origin of [Bang-bang control](/en/glossary/dynamics/optimal-control/bang-bang-control/)\cite{brysonAppliedOptimalControl1975}.

## Primer Vector Equation

Combining the costate equations $\dot{\boldsymbol{\lambda}}_v=-\partial H/\partial\mathbf{v}=-\boldsymbol{\lambda}_r$ and $\dot{\boldsymbol{\lambda}}_r=-\partial H/\partial\mathbf{r}=-G(\mathbf{r})\boldsymbol{\lambda}_v$ (where $G(\mathbf{r})=\partial\mathbf{g}/\partial\mathbf{r}$ is the $3\times 3$ gravity gradient matrix) yields

$$
\ddot{\mathbf{p}}=G(\mathbf{r})\,\mathbf{p}.
$$

This is the second-order linear differential equation governing the evolution of the primer vector along the trajectory, see Lawden 1963 Ch. 3. It is isomorphic to the state variational equations: its state transition matrix is the transition matrix of the orbit variational equations, so it can be numerically propagated together using the [state transition matrix method](/en/glossary/dynamics/optimal-control/co-state-variables/). In the two-body problem $G(\mathbf{r})=\mu(3\hat{\mathbf{r}}\hat{\mathbf{r}}^{\mathrm{T}}-I)/r^3$, and the primer vector equation has an analytical basis\cite{prussingEquationOptimalPowerlimited1993}.

## Necessary Conditions for the Continuous-Thrust Case

In the constant specific impulse (CSI) optimal control problem, the primer vector satisfies the following conditions\cite{conwaySpacecraftTrajectoryOptimization2010}, see Ch. 2 and Lawden 1963:

1. $\mathbf{p}(t)$ and $\dot{\mathbf{p}}(t)$ are continuous everywhere.
2. The optimal thrust direction is $\boldsymbol{\alpha}^{*}=\mathbf{p}/\|\mathbf{p}\|$.
3. The sign of the switching function $\Phi=-T_{\max}(\|\mathbf{p}\|/m+\lambda_m/c)$ determines throttle switching.
4. At switching instants $\Phi=0$, that is, $\|\mathbf{p}\|=-m\lambda_m/c$.

On this basis Lawden divides trajectories into three arc types: maximum-thrust arcs (MT), no-thrust arcs (NT), and intermediate-thrust arcs (IT, i.e. [singular arcs](/en/glossary/dynamics/foundations/lawden-arc-law/))\cite{lawdenOptimalTrajectoriesSpace1963}. For the criteria and physical meaning of the three arc types, see [Lawden's Arc Law](/en/glossary/dynamics/foundations/lawden-arc-law/).

## Impulsive-Thrust Case: Lawden-Lion-Handelsman Necessary Conditions

In the high-thrust approximation, MT arcs shrink to instantaneous impulses. Lawden first wrote the first-order necessary conditions for impulsive optimality in 1963, and Lion and Handelsman put them into an engineering-usable form in 1968:

1. $\mathbf{p}(t)$ and $\dot{\mathbf{p}}(t)$ are continuous everywhere.
2. $\|\mathbf{p}(t)\|\le 1$ holds at all times, and impulses can only be applied when $\|\mathbf{p}\|=1$.
3. At an impulse instant, $\mathbf{p}$ is a unit vector, and its direction is the optimal impulse direction.
4. At intermediate impulses (neither initial nor terminal), $\dot{\mathbf{p}}=\dot{\mathbf{p}}^{\mathrm{T}}\mathbf{p}/\|\mathbf{p}\|=0$.

For linear systems the above conditions are also sufficient and give an upper bound on the optimal number of impulses\cite{lionPrimerVectorFixedtime1968}.

### Lion-Handelsman Gradient Method: From a Non-optimal to an Optimal Solution

In practice, given a set of boundary conditions and a transfer time, one often first obtains a non-optimal $N$-impulse solution (such as a two-impulse Lambert solution). In 1968 Lion and Handelsman derived the gradients of the performance index with respect to three correction operations:

- Terminal coast: advance or delay the application time of the first/last impulse, with gradient $\partial J/\partial t_i=\pm\|\dot{\mathbf{p}}(t_i)\|$.
- Midcourse impulse: add a new impulse on a subarc where $\|\mathbf{p}\|>1$, with gradient $\partial J/\partial\Delta\mathbf{v}=(\|\mathbf{p}\|-1)\,\hat{\mathbf{p}}$.
- Impulse position iteration: adjust the impulse time through the nonzero value of $\dot{\mathbf{p}}$ at the impulse point.

In 1968 Jezewski and Rozendaal embedded these gradients in a nonlinear programming framework (multiple shooting; see [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/)), obtaining an $N$-impulse iterative algorithm that automatically determines when to add an impulse and when to enable coasting; it remains a standard tool for checking and improving the optimality of impulsive transfers\cite{jezewskiEfficientMethodCalculating1968}.

## Relation to the Costate-Control Transformation

From $\mathbf{p}=-\boldsymbol{\lambda}_v$ and the throttling condition $u^{*}=\mathrm{sign}(-\Phi)$, it is clear that the optimal control can be expressed entirely by the primer vector and the mass costate $\lambda_m$. This observation is the starting point of the [costate-control transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/) and costate normalization: replacing the shooting variables with $(\mathbf{p},\lambda_m)$ instead of the full costate vector, or further constraining them to the unit sphere, can substantially reduce the search dimension of indirect methods\cite{taheriEnhancedSmoothingTechnique2016}; see [costate variables](/en/glossary/dynamics/optimal-control/co-state-variables/) for details.

## Application Notes

- Optimality check for impulsive transfers: if the $\|\mathbf{p}(t)\|$ time history of a two-impulse Lambert solution exceeds 1, it indicates that an impulse must be added or the coast arc adjusted. This is a commonly used criterion for automating cislunar three-impulse transfer design.
- Continuous-thrust direction command: when a simplified low-thrust guidance law with fixed direction fails, taking the thrust direction as $\mathbf{p}/\|\mathbf{p}\|$ yields the first-order optimal direction. The only remaining degree of freedom is throttle timing, greatly reducing the parameter dimension of indirect methods.
- Extension to multibody environments: in CR3BP, $G(\mathbf{r})$ is taken as the rotating Jacobian of the synodic frame, and the primer vector equation still holds, so primer-vector tools can be directly applied to impulse analysis and continuous-thrust direction initialization for cislunar $L_1$/$L_2$ transfers.
- Initial values for homotopy methods: the energy-optimal solution (continuous thrust) analytically gives an approximation of $\mathbf{p}(t)$, serving as the starting point for [homotopy methods](/en/glossary/dynamics/numerical-methods/homotopy-method/) to gradually transition to the fuel-optimal bang-bang solution.

## Related Concepts

- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/): the thrust on/off structure derived from the primer vector magnitude through the switching function
- [Lawden's Arc Law](/en/glossary/dynamics/foundations/lawden-arc-law/): the three arc types classified by the sign of the switching function, the geometric expression of the primer vector criterion
- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/): the costate origin of the primer vector
- [Pontryagin's Minimum Principle (PMP)](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/): the mathematical foundation for deriving the primer vector
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/): the mainstream numerical means for solving the boundary value problem of the primer vector equation
- [Fuel-optimal Control](/en/glossary/dynamics/optimal-control/fuel-optimal/): the main type of performance index in primer vector applications
- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/): the variable transformation replacing costates with $(\mathbf{p},\lambda_m)$
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/): NLP implementation of the Lion-Handelsman gradient (multiple shooting framework)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/): the dynamical background for cislunar primer vector applications
