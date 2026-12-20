---
title: Planar Circular Restricted Three-Body Problem (PCR3BP)
description: The planar special case of CR3BP, where the spacecraft always moves in the orbital plane of the two primaries, reducing the system to two degrees of freedom and a four-dimensional phase space. Covers the planar equations of motion, the Jacobi constant and zero-velocity curves, planar Lyapunov orbits and invariant manifolds, phase-space structure on Poincaré sections, and applications in low-energy lunar transfers.
keywords: planar circular restricted three-body problem, PCR3BP, Planar CR3BP, Planar Circular Restricted Three-Body Problem, zero-velocity curve, planar Lyapunov orbit, Poincaré section, tube dynamics, low-energy transfer
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-15
wechatShare:
  title: Planar Circular Restricted Three-Body Problem (PCR3BP)
  desc: 'CR3BP reduced from six degrees of freedom to four: phase-space structure and low-energy transfers under the planar restriction.'
  image: /logo.png
og:
  title: Planar Circular Restricted Three-Body Problem (PCR3BP) Explained | Term Definition
  description: In CR3BP the z=0 plane is invariant, reducing the system to two degrees of freedom. Covers planar equations of motion, zero-velocity curves, planar Lyapunov orbits, invariant manifolds, and Poincaré sections, plus PCR3BP applications in low-energy lunar transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Planar Circular Restricted Three-Body Problem (PCR3BP) Explained | Term Definition
  description: The planar special case of CR3BP, with two degrees of freedom and a four-dimensional phase space, using Poincaré sections to observe invariant curves and chaotic seas.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/pcr3bp/
aliases:
  - Planar Circular Restricted Three-Body Problem
  - Planar Circular Restricted Three-Body Problem (PCR3BP)
  - Planar CR3BP
  - PCR3BP
  - PCRTBP
  - 平面圆型限制性三体问题
related:
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: broader
  - ref: dynamics/libration-point-orbits/poincare-map
    relation: related
  - ref: dynamics/libration-point-orbits/zero-velocity-surface
    relation: related
  - ref: dynamics/libration-point-orbits/low-energy-transfer
    relation: related
---

# Planar Circular Restricted Three-Body Problem (PCR3BP)

## Definition

The planar circular restricted three-body problem (PCR3BP) is the planar special case of the [circular restricted three-body problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/): the two primaries move in circles about their common barycenter, the spacecraft mass is negligible, and it always moves in the orbital plane of the two primaries. Taking the $xOy$ plane of the synodic frame to coincide with the orbital plane, the constraint is written $z = \dot z = 0$ \cite{szebehelyTheoryOrbitRestricted1967}.

This constraint is self-consistent. The out-of-plane equation of CR3BP, $\ddot z = \Omega_z$, gives $\ddot z = 0$ when $z = \dot z = 0$, so the plane is an invariant set in phase space: an orbit with zero initial out-of-plane position and velocity never leaves the plane.

The equations of motion reduce to two second-order equations:

$$
\ddot x - 2\dot y = \Omega_x, \qquad \ddot y + 2\dot x = \Omega_y,
$$

with the effective potential

$$
\Omega(x,y) = \frac{1}{2}(x^2 + y^2) + \frac{1-\mu}{r_1} + \frac{\mu}{r_2},
$$

where $r_1 = \sqrt{(x+\mu)^2 + y^2}$ and $r_2 = \sqrt{(x-1+\mu)^2 + y^2}$ are the distances from the spacecraft to the two primaries. Units, the mass parameter $\mu$, and coordinate-origin conventions are the same as in CR3BP, see [Circular Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/).

## Phase Space and Conserved Quantities

The degrees of freedom of PCR3BP drop from three in CR3BP to two; the state variables are $(x, y, \dot x, \dot y)$, and the phase-space dimension is four. The Jacobi constant

$$
C = 2\Omega(x,y) - (\dot x^2 + \dot y^2)
$$

is still the only integral of motion. Given $C$, the energy surface is three-dimensional; taking a two-dimensional Poincaré section further reduces the continuous flow to a two-dimensional map, directly revealing invariant curves, island chains, and chaotic seas \cite{henripoincareMethodesNouvellesMecanique1892}. This dimensional reduction is the main analytical advantage of PCR3BP over three-dimensional CR3BP.

The zero-velocity surface degenerates to a zero-velocity curve in the planar case: setting $\dot x = \dot y = 0$ gives $2\Omega(x,y) = C$. The Hill regions enclosed by this curve give the reachable and unreachable configuration ranges for a given energy, opening stage by stage as $C$ decreases below the critical values at $L_1$, $L_2$, and $L_3$, see [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/).

## Libration Points and Periodic Orbits

All five libration points lie in the orbital plane. Under planar linearization the collinear points $L_1$, $L_2$, and $L_3$ are combinations of a saddle and a center, and are unstable for every $0 < \mu < 1/2$. The triangular points $L_4$ and $L_5$ are linearly stable when $\mu < \mu_R \approx 0.03852$ (the Routh critical value). The Earth-Moon system has $\mu \approx 0.01215$, satisfying this condition \cite{szebehelyTheoryOrbitRestricted1967}.

Planar periodic orbits near collinear points are called planar Lyapunov orbits. Using planar Lyapunov orbits as seeds, continuation generates three-dimensional families such as halo orbits, so planar solutions in PCR3BP often serve as initial guesses for three-dimensional design. The stable and unstable manifolds of planar Lyapunov orbits form tubular structures on the energy surface (tube dynamics), dividing orbits near the $L_1$ and $L_2$ necks into transit tubes and capture tubes \cite{conleyLowEnergyTransit1968}. On a two-dimensional Poincaré section these tubes appear as invariant-manifold branches of the map connected to the fixed point of the periodic orbit.

For the Earth-Moon system specifically, the planar Lyapunov orbits of $L_1$ and $L_2$ and their manifolds form the skeleton of low-energy transfers. Koon et al. decompose the Earth-Moon low-energy transfer into four segments — Earth escape, $L_1$ transfer, $L_1$-to-$L_2$ transit, and lunar capture — obtaining low-thrust transfer trajectories in PCR3BP by manifold patching \cite{koonHeteroclinicConnectionsPeriodic2000,koonLowEnergyTransfer2001}.

## Differences from Adjacent Models

PCR3BP imposes two restrictions simultaneously: the primaries move in circles (circular assumption) and the spacecraft moves in the orbital plane (planar assumption). The following models each relax one of them:

| Model | Primary orbits | Spacecraft motion | Degrees of freedom |
| :--- | :--- | :--- | ---: |
| CR3BP | Circular | Three-dimensional | 3 |
| ER3BP | Elliptical | Three-dimensional | 3 |
| PCR3BP | Circular | Planar | 2 |

The planar assumption is independent of the primary eccentricity; both CR3BP and ER3BP have their respective planar versions. In Earth-Moon missions, out-of-plane motions such as halo orbits and near-rectilinear halo orbits must be described by three-dimensional models; PCR3BP results are usually used only for conceptual design and initial guesses before refinement in full-dimensional and ephemeris models.

## Engineering Significance

The value of PCR3BP lies in retaining the core topology of the three-body gravitational field at the lowest dimension: libration points, zero-velocity curves, periodic orbits, and invariant manifolds can all be fully represented in the plane and observed directly on Poincaré sections. A common orbit-design workflow constructs planar transfer and capture schemes in PCR3BP first, confirms energy and topological feasibility, then continues to three-dimensional CR3BP and finally refines with an n-body ephemeris model. Initial designs for low-energy lunar transfers, weak stability boundary transfers, and resonance transitions are all built on this model \cite{koonLowEnergyTransfer2001}.

## Related Concepts

- [Circular Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Elliptic Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- [Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/r3bp/)
- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)
- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- [Low-Energy Transfer](/en/glossary/dynamics/libration-point-orbits/low-energy-transfer/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
