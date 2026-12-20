---
title: Restricted Three-Body Problem
description: 'The special case of the classical three-body problem in which the mass of the third body is negligible: the two primaries move as a two-body problem, and the third body is acted on by their gravity without reacting back on the primaries. Covers model assumptions, equations of motion, circular and elliptic variants, conserved quantities and non-integrability, and the role of the problem in cislunar mission design.'
keywords: Restricted Three-Body Problem, restricted problem of three bodies, R3BP, third body, primary body, Circular Restricted Three-Body Problem, Elliptic Restricted Three-Body Problem, synodic frame, Jacobi integral
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: Restricted Three-Body Problem (R3BP) Explained
  desc: 'A three-body model with a negligible third-body mass: from model assumptions to circular and elliptic variants, from the Jacobi integral to cislunar mission design.'
  image: /logo.png
og:
  title: Restricted Three-Body Problem (R3BP) Explained | Cislunar Dynamics Basics
  description: A three-body model in which the two primaries move as a two-body problem and the third body has negligible mass. Covers model assumptions, equations of motion, circular and elliptic variants, conserved quantities, and engineering applications.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Restricted Three-Body Problem (R3BP) Explained | Cislunar Dynamics Basics
  description: A three-body model in which the two primaries move as a two-body problem and the third body has negligible mass. Covers model assumptions, equations of motion, circular and elliptic variants, conserved quantities, and engineering applications.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/r3bp/
aliases:
  - Restricted Three-Body Problem
  - Restricted problem of three bodies
  - R3BP
related:
  - ref: dynamics/libration-point-orbits/n-body-dynamics
    relation: broader
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: dynamics/libration-point-orbits/er3bp
    relation: related
  - ref: dynamics/libration-point-orbits/bcr4bp
    relation: related
---

# Restricted Three-Body Problem

## Definition

The restricted three-body problem (Restricted Three-Body Problem, R3BP) is the special case of the classical three-body problem in which the third-body mass tends to zero. The two primaries move under their mutual gravity as a two-body problem, while the third body is acted on by the gravity of the two primaries. Its mass is so small that it cannot produce an observable effect on the motion of the primaries, so the orbits of the primaries can be prescribed in advance and the motion of the third body reduces to passive motion in a given gravitational field\cite{szebehelyTheoryOrbitRestricted1967,koonDynamicalSystemsThreebody1999}. Classical literature often calls this model the restricted problem of three bodies; Szebehely's 1967 monograph is titled The Restricted Problem of Three Bodies.

"Restricted" refers to the restriction on the mass of the third body, not to a restriction on the region of space. The third body usually represents a spacecraft, asteroid, or planetesimal with negligible mass.

## Model Assumptions

The restricted three-body problem makes three simplifying assumptions beyond the general three-body problem:

- Mass hierarchy: the third-body mass $m_3$ is much smaller than the two primary masses $m_1$ and $m_2$, and the third body's gravitational reaction on the primaries is neglected.
- Two-body motion of the primaries: the two primaries are acted on only by their mutual gravity, and their relative orbit is a Keplerian conic. A circular orbit gives the circular restricted three-body problem, and an elliptic orbit gives the elliptic restricted three-body problem.
- Point-mass gravity: only Newtonian point-mass gravity is included; other forces such as nonspherical gravity, solar radiation pressure, and atmospheric drag are omitted for now.

The position of the third body is the only unknown of the system, and the motion has three degrees of freedom. The positions and velocities of the primaries are given by the solution of the two-body problem and serve as known functions of time in the equations of motion of the third body. This step transforms the originally coupled three-body system into the motion of a single particle in a prescribed gravitational field, allowing systematic analysis of structures such as libration points, periodic orbits, and invariant manifolds\cite{szebehelyTheoryOrbitRestricted1967}.

## Equations of Motion

In the inertial frame, let the positions of the two primaries be $\mathbf r_1(t)$ and $\mathbf r_2(t)$, and the position of the third body be $\mathbf r$. The equations of motion are

$$
\ddot{\mathbf r}
= -\mu_1 \frac{\mathbf r - \mathbf r_1(t)}{\lVert \mathbf r - \mathbf r_1(t) \rVert^3}
- \mu_2 \frac{\mathbf r - \mathbf r_2(t)}{\lVert \mathbf r - \mathbf r_2(t) \rVert^3},
$$

where $\mu_1$ and $\mu_2$ are the gravitational constants of the two primaries. The functions $\mathbf r_1(t)$ and $\mathbf r_2(t)$ are given by the two-body relative orbit of the primaries and do not contain the third-body mass. This is a set of three second-order ordinary differential equations with explicit time dependence on the right-hand side, and in general it has no analytical solution.

When the two primaries move in uniform circular motion, we transform to the synodic frame rotating synchronously with the line joining the primaries, and the equations take the autonomous form

$$
\ddot{x} - 2\dot{y} = \frac{\partial \Omega}{\partial x}, \qquad
\ddot{y} + 2\dot{x} = \frac{\partial \Omega}{\partial y}, \qquad
\ddot{z} = \frac{\partial \Omega}{\partial z},
$$

where the effective potential function is

$$
\Omega(x,y,z) = \frac{1}{2}(x^2 + y^2) + \frac{1-\mu}{r_1} + \frac{\mu}{r_2},
$$

$r_1$ and $r_2$ are the distances from the third body to the two primaries, and $\mu$ is the ratio of the smaller primary mass to the total mass. The extra Coriolis terms on the left-hand side come from the rotation of the coordinate frame, and the centrifugal term on the right-hand side is included in $\Omega$. The full derivation, nondimensionalization, and libration-point analysis are given in the [Circular Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/). For the pulsating synodic-frame form when the primaries move on elliptic orbits, see the [Elliptic Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/er3bp/).

## Classification and Related Models

Common variants of the restricted three-body problem and nearby models derived from it are as follows:

| Model | Relative orbit of the primaries | Main features | Main use |
| :--- | :--- | :--- | :--- |
| Circular Restricted Three-Body Problem (CR3BP) | Circular | Autonomous in the synodic frame, has a Jacobi integral | Libration-point orbit family design and low-energy transfers |
| Elliptic Restricted Three-Body Problem (ER3BP) | Elliptic | Time-dependent, non-autonomous, no Jacobi integral | Analysis of primary eccentricity effects |
| Planar Restricted Three-Body Problem (PR3BP) | Circular or elliptic | Motion confined to the orbital plane of the primaries | Poincaré sections and periodic orbit families |
| Hill Problem | Circular, with mass parameter tending to 0 | Autonomous, has a Jacobi-like integral | Local dynamics near Earth or the Moon |
| Bicircular Restricted Four-Body Problem (BCR4BP) | Circular, with one additional body in circular motion | Non-autonomous | Gravitational perturbation from a fourth body such as the Sun |

The Hill problem is the limit of the CR3BP as the mass parameter tends to 0, while the BCR4BP introduces a fourth body into the CR3BP framework. Both retain the assumption of a negligible third-body mass but go beyond the standard setting of the circular restricted three-body problem. The "restricted" in terms such as restricted region is not the same concept as the mass restriction here.

## Conserved Quantities and Integrability

The general three-body problem does not have enough analytic first integrals, and its motion is chaotic in phase space; the restricted three-body problem does not change this essential nature. Taking the third-body mass to zero only cuts off the third body's reaction on the primaries and does not remove the non-integrability of the third body's orbit.

The circular restricted three-body problem has a single integral of motion, the Jacobi constant

$$
C = 2\Omega - v^2,
$$

where $v$ is the speed in the synodic frame. The Jacobi constant is equivalent to the energy in the rotating frame. Its existence separates the accessible and inaccessible regions in three-dimensional configuration space and determines the energy hierarchy of the zero-velocity surfaces and libration points. In the spatial case the system has three degrees of freedom, and the six-dimensional phase space reduces to five dimensions on a fixed energy surface. In the planar case the system has two degrees of freedom, and the four-dimensional phase space reduces to three dimensions on a fixed energy surface; taking a Poincaré section reduces it further to two dimensions, making invariant curves and the chaotic sea observable.

In the elliptic restricted three-body problem, the distance between the primaries varies periodically with time, the equations are non-autonomous, and the Jacobi constant is no longer conserved. The mechanical energy of the third body then fluctuates with the periodic variation of the primary separation, and stability analysis usually relies on the monodromy matrix and Floquet multipliers\cite{szebehelyTheoryOrbitRestricted1967,gomezDynamicsMissionDesign2001f}.

## Engineering Significance

A spacecraft in cislunar space is several orders of magnitude less massive than Earth and the Moon, so its reaction on the two primaries is completely negligible; the restricted three-body problem is therefore the natural starting point for mission design. The CR3BP provides phase-space structures such as libration points, Halo orbits, near-rectilinear Halo orbits, distant retrograde orbits, and invariant manifolds, and it is the conceptual design model for low-energy transfers and orbit-maintenance schemes. In the high-fidelity stage, an ephemeris-based n-body model with nonconservative perturbations is used for correction.

Newton 1959 used this model framework to study periodic orbits of planetesimals passing close to two gravitating bodies\cite{newtonPeriodicOrbitsPlanetoid1959}. The value of the model lies in capturing the main topological features of the three-body gravitational field with a low-dimensional system that can be constructed analytically and continued numerically, rather than in producing the final trajectory of a real mission.

## Related Concepts

- [n-Body Dynamics](/en/glossary/dynamics/libration-point-orbits/n-body-dynamics/)
- [Circular Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Elliptic Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- [Bicircular Restricted Four-Body Problem](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
