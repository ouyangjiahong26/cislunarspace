---
title: Patch Point
description: 'Segment junction points in multiple shooting trajectories: state continuity between adjacent sub-arcs is constrained here, and their number and placement directly determine convergence speed and accuracy. Covers fixed-time and variable-time patching, adaptive selection strategies, the role of intersection points in manifold patching between different systems (Sun-Earth/Earth-Moon), and engineering trade-offs when transitioning from CR3BP to ephemeris models.'
keywords: patch point, multiple shooting, differential correction, trajectory patching, two-level differential correction, adaptive selection, cislunar space
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Patch Point Explained
  desc: Geometric and algorithmic junction points of multiple-shooting trajectory segments, determining convergence speed and accuracy.
  image: /logo.png
og:
  title: Patch Point Explained | Key Concept of Multiple Shooting
  description: 'Segment junction points in multiple shooting trajectories: state continuity between adjacent sub-arcs is constrained here, and their number and placement directly determine convergence speed and accuracy. Covers fixed-time and variable-time patching, adaptive selection strategies, and the role of manifold patching between different systems.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Patch Point Explained | Key Concept of Multiple Shooting
  description: 'Segment junction points in multiple shooting trajectories: their number and placement directly determine convergence speed and accuracy.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/patch-point/
---

# Patch Point

## Definition

A patch point (also called a splicing point or connection point) is the junction node at which a long-arc trajectory is divided into several sub-arcs in [multiple shooting](/en/glossary/dynamics/numerical-methods/differential-correction/) and [two-level differential correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/). At each point the adjacent sub-arcs must satisfy position and velocity continuity constraints; these constraints form the equality constraints in the free-variable/constraint-equation system of differential correction, and their Jacobian matrix corresponds to the components of the segment's [state transition matrix](/en/glossary/fundamentals/stm/), see §3.4 \cite{muralidharanStretchingDirectionsCislunar2021}.

Conceptually, patch points are the geometric embodiment of dividing and conquering in multiple shooting: a complete trajectory from initial state to terminal state would otherwise require single shooting solved in one shot, where the STM accumulates error over long arcs and sensitive regions and the convergence domain is extremely narrow. With patch points, each sub-arc's STM works only over its own short segment, keeping conditions well-conditioned and widening tolerance for initial guesses, at the cost of solving a $6n$-dimensional free-variable vector simultaneously (6 states per point × $n$ points).

## Role in Two-Level Differential Correction

The two-level correction algorithm of Howell and Pernicka is named for its patch points \cite{howell1987numerical}; "two-level" refers to the nested two-layer iteration that handles position continuity and then velocity continuity at patch points. The first level fixes the positions of the patch points and corrects each segment's initial velocity and arrival time to eliminate position discontinuities between each segment's terminal point and the next patch point. The second level adjusts patch point positions and segment flight times to eliminate velocity discontinuities. See [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/) for the full workflow and convergence thresholds.

Quasi-periodic orbits (Lissajous trajectories) are not strictly closed, but as long as the number of patch points is sufficient and the continuity conditions are satisfied, trajectories of arbitrary length can be constructed. After 1987, Howell and Pernicka extended the patch-point strategy to ephemeris models in 1990 and 1993, and it remains a core tool for transitioning CR3BP solutions to high-fidelity ephemeris models.

## Fixed-Time vs. Variable-Time Patching

- Fixed-time multiple shooting: each segment's flight time is fixed; the free variables contain only the 6-dimensional state at each patch point, and the constraints are continuity conditions between adjacent patch points. The equation system is concise but requires an a priori time allocation.

- Variable-time multiple shooting: each segment's flight time is also added as an extra free variable. The free-variable dimension increases to $7n-1$ ($n$ points × 6 states + $n-1$ segment times), and partial derivatives with respect to time (terminal velocity term $\dot{\mathbf{x}}$) are added to the Jacobian. The larger solution space makes convergence more robust, see §3.4.2, while also allowing specific constraints (such as Jacobi constant conservation) to be added to the system.

## Engineering Trade-offs in the Number and Placement of Patch Points

More patch points is not always better. Chen Yuju's study of DRO transfer trajectories shows that 4 patch points achieve the best balance between computational efficiency and accuracy \cite{chenCalculatingQuasiperiodicDistant2024}. Too few and the arcs within segments become too long and the STM ill-conditioned; too many and the Jacobian dimension explodes, sharply increasing computational cost per iteration.

The traditional approach places points at equal intervals (by time or arc length) along the trajectory. However, DROs/NRHOs of different amplitudes have vastly different local sensitivities across segments, so equal spacing is unsuitable for most orbits. Adaptive strategies use finite-difference sensitivity analysis or [differential evolution](/en/glossary/dynamics/foundations/de/) to find the optimal patch point locations for each orbit: denser points in highly sensitive regions (perilune, crossing points) and fewer in quiet regions. When generating the virtual reference trajectory of the roughly 1-year Gateway NRHO, Muralidharan uses about 40–50 patch points (corresponding to 40–50 revolutions), averaging one point per revolution, with looser spacing near apolune (where motion is gentler) and denser spacing near perilune.

## Role of Connection Points in Patching Different Systems

Two different three-body systems (such as Sun-Earth CR3BP + Earth-Moon CR3BP) are independent due to differences in their gravitational sphere structures and cannot be directly coupled in one framework. The key idea of weak stability boundary (WSB) transfers is to find connection points on a common Poincaré section: the intersection of the projections of the Sun-Earth and Earth-Moon manifolds on that section. The state at that intersection serves as the geometric patch point between the two systems; each side integrates in its own rotating frame, and the velocity jump in the overlap region is eliminated by differential correction, achieving low-energy connection between the two systems, see Koon et al. 2000 \cite{koonHeteroclinicConnectionsPeriodic2000}.

In this context patch points are not only algorithmic nodes but also carry geometric meaning: they are the interface locations where the dynamical model is switched. Connection points between Earth-Moon and Sun-Earth systems are usually chosen near Earth-Moon $L_2$, where both systems allow the spacecraft to pass locally through the section without thrust.

## Related Concepts

- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)

- [Differential Evolution (DE)](/en/glossary/dynamics/foundations/de/)

- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
