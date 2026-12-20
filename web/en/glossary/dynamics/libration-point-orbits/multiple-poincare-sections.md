---
title: Multiple Poincaré Sections
description: A purely numerical method that cuts a two-dimensional invariant torus into multiple segments with several sections, represents the one-dimensional invariant closed curve on each section by a truncated Fourier series, solves all segments simultaneously through inter-segment maps and Newton iterations, and extends a single orbit to a whole family by homotopy continuation. Covers the motivation of instability over long integrations, the section-selection strategies of four parallel sections per half-period for Lissajous families and vertical sections for quasi-halo families, the Sun-Earth L2 case study and computational-cost comparison, and the restriction to two-dimensional invariant tori.
keywords: Multiple Poincaré Sections, Multiple Poincaré Sections, multiple-section method, multiple sections, invariant torus, invariant closed curve, truncated Fourier series, homotopy continuation, quasi-periodic orbit, quasi-halo, Lissajous, cislunar space
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Multiple Poincaré Sections
  desc: Cut an invariant torus with multiple sections, solve each closed-curve segment, and extend the family simultaneously.
  image: /logo.png
og:
  title: Multiple Poincaré Sections Explained | Term Definition
  description: Cut a two-dimensional invariant torus into multiple segments with several sections, represent the invariant closed curve on each segment by a truncated Fourier series, and solve them simultaneously through inter-segment maps and Newton iterations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multiple Poincaré Sections Explained | Term Definition
  description: Cut a two-dimensional invariant torus into multiple segments with several sections, represent the invariant closed curve on each segment by a truncated Fourier series, and solve them simultaneously through inter-segment maps and Newton iterations.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/
aliases:
  - Multiple Poincaré Sections
  - Multiple Poincaré Sections Method
  - 多截面法
  - multiple sections
related:
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-map
    relation: related
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: fundamentals/lindstedt-poincare-method
    relation: related
  - ref: dynamics/numerical-methods/continuation
    relation: related
  - ref: orbits/lissajous-orbit
    relation: related
  - ref: orbits/quasi-halo-orbit
    relation: related
---

# Multiple Poincaré Sections

## Definition

Multiple Poincaré Sections is a purely numerical method for finding families of quasi-periodic orbits of the [circular restricted three-body problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/). Instead of integrating one orbit for a full period at once, it cuts a two-dimensional invariant torus into segments with several sections, represents the trace of the torus on each section as a one-dimensional invariant closed curve parameterized by a truncated Fourier series, constrains one closed curve to the next through the maps between adjacent sections, solves the Fourier coefficients of all sections simultaneously in one Newton iteration, and then extends from a single orbit to the whole family by homotopy continuation\cite{kolemenMultiplePoincareSections2012}.

The method turns the problem of finding a torus into the problem of finding a set of closed curves. Each closed curve is the intersection of the torus with one section, and only a complete set of closed curves forms the full two-dimensional torus.

## Difficulty of the Single-Section Method

A single section can also find an invariant torus. Choose a section nearly perpendicular to the velocity direction of the reference periodic orbit, write the trace of the torus on that section as a closed curve, integrate from sampled points on the curve to the next crossing of the same section, require the landing points to remain on the curve, and iteratively correct the Fourier coefficients.

The difficulty is the integration arc length. The single-section method must integrate a full period of the reference periodic orbit to return to the section; the arc is long, nonlinear errors accumulate quickly, and initial guesses near chaotic regions easily diverge. A single closed curve is also only one slice of the torus, and finding it does not directly give neighboring slices, so continuation must be handled separately.

The multiple-section method cuts the long arc into several short ones. Each section is responsible for solving only one closed curve, and integration proceeds only to the next section, so errors do not have time to amplify and the convergence domain expands accordingly. The price is that the number of unknowns increases with the number of sections, and the inter-segment maps and angle parameters must be handled separately\cite{kolemenMultiplePoincareSections2012}.

## Computational Procedure

1. Section selection and partitioning. Choose several sections according to the geometry of the quasi-periodic family so that the torus intersects each section transversely and the torus is cut into segments joined head to tail.

2. Fourier representation of the closed curves. The invariant closed curve $\gamma_i(\theta)$ on section $i$ is expanded as a truncated Fourier series, where $\theta$ is the angle parameter on the curve:

    $$\gamma_i(\theta)=\frac{\mathbf{a}_{i,0}}{\sqrt{2}}+\sum_{n=1}^{n_{\max}}\left[\mathbf{a}_{i,n}\cos(n\theta)+\mathbf{b}_{i,n}\sin(n\theta)\right]$$

    Here $\mathbf{a}$ and $\mathbf{b}$ are six-dimensional coefficient vectors corresponding to the three position components and the three velocity components; the example takes $n_{\max}=20$.

3. Inter-segment maps and residuals. Integrate sampled points on section $i$ to section $i+1$ to obtain the map $\mathbf{X}_0\mapsto\varphi(\tau,\mathbf{X}_0)$, where $\mathbf{X}_\tau=\varphi(\tau,\mathbf{X}_0)$ is the concatenated vector of the landing states and $\tau$ is the crossing time from the departure section to the next section. Torus invariance requires that the mapped point still lies on the same closed curve of section $i+1$. The deviations of all landing points from their corresponding closed curves are written as

    $$\mathbf{F}(\mathbf{Q})=\mathbf{X}_\tau-A_{\theta_\tau}\mathbf{Q}$$

    $\mathbf{Q}$ is the concatenated vector of Fourier coefficients of all sections, $A_{\theta_\tau}$ is the discrete Fourier matrix, and $\theta_\tau$ is the angle of the landing point projected onto the closed curve.

4. Simultaneous Newton iteration. Perform Newton iteration targeting $\mathbf{F}(\mathbf{Q})=\mathbf{0}$; the Jacobian matrix is assembled from the variational integration of each inter-segment map. The coefficients of all sections are corrected simultaneously, and convergence is second-order when the initial guess is sufficiently close.

5. Family extension by homotopy continuation. Starting from one orbit, use the Fourier coefficients of the already computed orbit for polynomial extrapolation to predict the coefficients at the next continuation point, then return to step 4. The step size is adjusted adaptively according to whether the previous step converged: enlarge on convergence and retreat and shrink on failure. In this way the family is extended from a single orbit to the whole family.

## Section Selection Strategies

Section selection determines whether the method converges; the criterion is transversality, consistent with the section-selection principle of the [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/) entry. The Lissajous and quasi-halo families have different geometries, so their section constructions differ.

Lissajous families use parallel sections. The CR3BP is mirror-symmetric about the $z=0$ plane, so sections can be restricted to one side of the plane. For a half-period, take four sections parallel to $z=0$: two at $z=0$ and two at $z=z_{\mathrm{fixed}}$, with one section for upward crossing and one for downward crossing at each level. The full period is formed by joining two mirrored half-periods. The four sections of the first half-period are, in order, $z=0$ upward, $z=z_{\mathrm{fixed}}$ upward, $z=z_{\mathrm{fixed}}$ downward, and $z=0$ downward; the mirrored second half-period is $z=0$ downward, $z=-z_{\mathrm{fixed}}$ downward, $z=-z_{\mathrm{fixed}}$ upward, and $z=0$ upward. The joining point and the start-end closure each share one crossing, leaving six independent sections. The paper counts the closure check returning to the starting section at $t=T$ as a seventh section, so the full period is counted as seven sections. $z_{\mathrm{fixed}}$ is taken as half of the maximum $z$-direction displacement so that the trajectory is transverse to the sections everywhere. The sections of this family are mutually parallel, and the angle parameter is the polar angle within the section, $\theta=\tan^{-1}[(y-y_h)/(x-x_h)]$, where $(x_h,y_h)$ is the intersection of the reference periodic orbit with the section.

Quasi-halo families use vertical sections. The torus twists in space, so parallel sections cannot be transverse everywhere; instead, planes perpendicular to the velocity direction of the halo orbit are used:

$$0=[\mathbf{x}_h(t_i)-\mathbf{x}_{qh}(\tau_i)]\cdot\dot{\mathbf{x}}_h(t_i)$$

Ten crossings are taken at equal time intervals along the orbit, $t_i=iT/9$, $i=0,1,\dots,9$, where $T$ is the halo orbit period. $t_0$ and $t_9$ fall at the same phase of the halo orbit, so their two sections are the same plane and the first and last crossings share one closed curve; the nine distinct planes cut the torus into nine segments. The angle parameter is $\tan^{-1}(\dot z/\dot y)$.

When the transversality condition is not satisfied, integrated points may fail to return to the same section and the simultaneous system fails directly. Refining the sampling cannot rescue manifolds tangent to a section, as with other section methods.

## Case Study and Computational Cost

In the CR3BP at Sun-Earth L2 with $\mu=3.0404\times10^{-6}$, the entire Lissajous and quasi-halo families were computed with this method in three minutes on a single 2.15 GHz Intel Pentium core. Initial guesses were taken from the linear approximation of the corresponding periodic orbits, with perturbation magnitude $\kappa$ of order $10^{-6}$\cite{kolemenMultiplePoincareSections2012}.

Compare two semi-analytic routes. The Lindstedt-Poincaré construction expands the solution as a power series in amplitude with a finite convergence radius, and changing to another orbit family requires rewriting the expansion code, so the implementation cost is high\cite{gomezQuasihaloOrbitsAssociated1998,kolemenMultiplePoincareSections2012}. The refined Fourier analysis of Gómez and Mondelo can compute whole families, but it is so slow that it must run on parallel computer clusters\cite{kolemenMultiplePoincareSections2012}. The multiple-section method requires no code rewrite for each family and also uses little memory.

The method can also prescribe the period, size, and energy of a quasi-periodic orbit, which shooting-type methods can hardly do. For formation-flying missions, a controllable period means that spacecraft can maintain their relative configuration with the same period.

## From CR3BP to the Ephemeris Model

The CR3BP solution must be transformed to the inertial frame used by the ephemeris model. First move the coordinate origin from the Sun-Earth barycenter to the Earth-Moon barycenter to avoid amplifying small errors by the Sun-Earth distance, then transform position and velocity according to the rotation relation between the synodic frame and the inertial frame. Using the transformed orbit as the initial guess, solve for the natural orbit under the DE-406 ephemeris by collocation, with the Simpson formula as the discretization scheme and Newton's method for the collocation equations.

Kolemen et al. compared the method with multiple shooting; the results and elapsed times were similar. Multiple shooting has known convergence problems on harder cases such as the Earth-Moon system, collocation may be more robust, and a rigorous comparison is left as future work\cite{kolemenMultiplePoincareSections2012}.

## Limitations

- It handles only two-dimensional invariant tori, namely tori in the four-dimensional center manifold of libration points. Section representations of tori of dimension three or higher require another method; see the discussion of higher-dimensional maps and glyph representations in the [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/) entry\cite{haapalaRepresentationsHigherdimensionalPoincare2014}.

- It requires a periodic orbit as a basis, with initial guesses from its linear approximation. When the perturbation is too large, Newton iteration fails to converge, and the first orbit of the family must be supplied by another method.

- Angle parameterization requires that each point on a closed curve corresponds to a unique parameter. When the trace shape is complex, the $\tan^{-1}$ parameter fails and must be replaced by a parameter such as arc-length ratio.

- The Fourier truncation order sets the accuracy ceiling. The more irregular the trace, the higher the order needed for the same accuracy, and the number of unknowns grows as the product of section count and order.

- The method gives solutions on the torus but does not directly give stability indices. Stability and invariant manifolds still require separate linearization on the closed curves and inter-segment maps.

## Related Concepts

- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Poincaré Map / Poincaré Return Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)

- [Invariant Torus & Quasi-Periodic Tori](/en/glossary/fundamentals/invariant-torus/)

- [Lindstedt-Poincaré Method](/en/glossary/fundamentals/lindstedt-poincare-method/)

- [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/)

- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)

- [Quasi-Halo Orbit](/en/glossary/orbits/quasi-halo-orbit/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
