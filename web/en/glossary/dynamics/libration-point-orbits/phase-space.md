---
title: Phase Space & Phase Space Conduit
description: 'The $2n$-dimensional space spanned by position and velocity (momentum) coordinates, the geometric foundation of dynamical systems theory. In CR3BP, phase space is six-dimensional, and its structure is formed by flux barriers such as manifolds, periodic orbits, invariant tori, and zero-velocity surfaces. A phase space conduit is a low-dimensional "transport tube" connecting different energy regions, arising from the geometric gaps between invariant manifolds and zero-velocity surfaces, and is the dynamical origin of weakly stable boundary transfers.'
keywords: phase space, Phase Space, phase space conduit, Phase Space Conduit, dynamical systems, CR3BP, invariant manifold, zero-velocity surface, transport tube, weakly stable boundary
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-02
wechatShare:
  title: Phase Space & Phase Space Conduit
  desc: 'Geometric foundations of dynamical systems: from six-dimensional CR3BP phase space to transport tubes connecting energy regions.'
  image: /logo.png
og:
  title: Phase Space & Phase Space Conduit Explained | Term Definition
  description: The $2n$-dimensional space spanned by position and velocity coordinates, the geometric foundation of dynamical systems theory. In CR3BP, phase space is six-dimensional, and a phase space conduit is a transport-tube structure connecting different energy regions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Phase Space & Phase Space Conduit Explained | Term Definition
  description: 'CR3BP phase space geometry: from six-dimensional space to low-dimensional transport-tube conduits.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/phase-space/
---

# Phase Space & Phase Space Conduit

## Phase Space

Phase space is the abstract space formed by the set of all possible values of a dynamical system's state. For a system with $n$ degrees of freedom, phase space is $2n$-dimensional: $n$ position coordinates plus $n$ momentum (or velocity) coordinates. It is the natural geometric framework for analyzing the evolution of the system; the state at any instant corresponds to a point in phase space, and evolution over time corresponds to a trajectory in phase space\cite{szebehelyTheoryOrbitRestricted1967,wigginsIntroductionAppliedNonlinear2003}.

In CR3BP (the circular restricted three-body problem), the third body (the spacecraft) has 3 position coordinates $(x, y, z)$ and 3 velocity coordinates $(\dot{x}, \dot{y}, \dot{z})$ in the synodic frame, so phase space is six-dimensional. However, because the Jacobi constant $C_J$ is a conserved quantity (in CR3BP), the actual dynamics are constrained to a five-dimensional energy manifold. The zero-velocity surface divides this five-dimensional manifold into forbidden regions (where the squared velocity corresponding to $C_J$ is negative) and allowed regions, forming the outermost flux barrier of phase space. After further reducing dimensionality via a Poincaré section, the phase space of the planar circular restricted three-body problem (PCRTBP) reduces to a discrete map on a two-dimensional section; see Koon et al. 2011\cite{rossDynamicalSystemsThreebody2022}.

### Structural Elements of Phase Space

In the phase space of CR3BP, the following structures determine the global properties of spacecraft orbit evolution:

- Equilibrium points (libration points): positions in phase space where velocity is zero. There are five in the CR3BP synodic frame ($L_1$–$L_5$); they are stationary solutions and hubs of most dynamical structures.

- Periodic orbits: closed curves (one-dimensional loops) in phase space, including Lyapunov orbits, Halo orbits, DROs, etc. Each periodic orbit has a specific energy level ( $C_J$ value).

- Invariant tori (quasi-periodic orbits): two-dimensional torus structures, represented by Lissajous orbits, driven by two incommensurable frequencies.

- Invariant manifolds: stable/unstable manifolds associated with periodic orbits and tori, forming low-dimensional transport highways in phase space; see Koon et al. 2011.

- Zero-velocity surface: the surface formed by positions where velocity is zero for a given $C_J$; it is a natural boundary that the spacecraft cannot cross.

## Phase Space Conduit

A phase space conduit (also called a transport tube) is a low-dimensional structure in phase space connecting different regions with close energy levels. A spacecraft can traverse forbidden regions along it at very low (even zero) propellant cost\cite{belloInvariantManifoldsLagrangian2010}; see Koon et al. 2011.

Its geometric essence is: at a given energy level, at the boundary of a region where the zero-velocity surface is not yet fully closed, invariant manifolds (especially the stable/unstable manifold tubes of $L_1$ or $L_2$) pass through the seemingly closed forbidden region, forming a narrow phase space conduit. If a spacecraft lies exactly on the conduit's manifold (or enters via a small impulse), it can achieve a natural low-energy transfer between the two regions. This is the core dynamical principle of the weakly stable boundary (WSB) transfer method based on invariant manifolds; see Koon et al. 2011.

In cislunar space:

- The manifold tubes of the Earth–Moon $L_1$ and $L_2$ form phase space conduits connecting the Earth neighborhood and the Moon neighborhood.

- The overlap region between the Sun–Earth $L_1$/$L_2$ and Earth–Moon $L_1$/$L_2$ manifolds forms a phase space conduit for cross-system (Sun–Earth to Earth–Moon) transfers\cite{howellTransfersEarthMoon2006}.

- The opening and closing of the lunar $L_1$ and $L_2$ conduits depends on the Jacobi constant: the higher the energy (the smaller $C_J$), the wider the conduit. Below a critical value, the conduit closes completely.

## Related Concepts

- [Hodograph](/en/glossary/fundamentals/hodograph/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
