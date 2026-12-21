---
title: Zero-Velocity Surface (ZVS)
description: The equipotential surface Ω = C/2 in the circular restricted three-body problem determined by the Jacobi constant, dividing configuration space into accessible and forbidden regions. Its planar section is called the zero-velocity curve (ZVC) or Hill curve. As C takes the critical values C₁…C₅, openings appear successively at the five libration points, thereby defining the energy channels between Earth, the Moon, and deep space.
keywords: zero-velocity surface, Zero-Velocity Surface, ZVS, zero-velocity curve, Zero-Velocity Curve, ZVC, Hill curve, Jacobi constant, CR3BP, forbidden region, libration point, cislunar space
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: Zero-Velocity Surface (ZVS)
  desc: The equipotential surface Ω = C/2. As C drops to each Cᵢ, openings appear successively at L₁/L₂/L₃, defining cislunar and deep-space transfer channels.
  image: /logo.png
og:
  title: Zero-Velocity Surface (ZVS) Explained | Jacobi Constant and Accessible Regions
  description: The equipotential surface Ω = C/2 in the circular restricted three-body problem determined by the Jacobi constant, dividing configuration space into accessible and forbidden regions. As C takes the critical values C₁…C₅, openings appear successively at the five libration points.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Zero-Velocity Surface (ZVS) Explained | Jacobi Constant and Accessible Regions
  description: The equipotential surface Ω = C/2 in the circular restricted three-body problem determined by the Jacobi constant, dividing configuration space into accessible and forbidden regions.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/
aliases:
  - Zero-Velocity Surface
  - 零速度面
---

# Zero-Velocity Surface (ZVS)

## Definition

Starting from the [Jacobi integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) $v^2 = 2\Omega - C$ and setting $v=0$ gives the level surface in configuration space
$$\Omega(x,y,z) = C/2.$$
It is the level surface of the [effective potential](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) $\Omega$, called the zero-velocity surface (ZVS) or Hill surface. Its intersection with the $xy$ plane of the synodic frame is called the zero-velocity curve (ZVC) or Hill curve\cite{szebehelyTheoryOrbitRestricted1967,valladoFundamentalsAstrodynamicsApplications2022}.

Zero velocity means: if the spacecraft lies on this surface, its velocity in the synodic frame is exactly zero, having just converted all its rotating-frame kinetic energy into potential energy. This is the boundary of what the spacecraft can reach at this value of C.

![Schematic of zero-velocity curves: when C equals 3.18 the neck at L₁ has just opened; when C equals 3.00 only two forbidden islands at L₄ and L₅ remain](../../figures/dynamics/zero-velocity-surface/zero-velocity-curves.svg)

Caption: Zero-velocity curves (ZVC) in the $xy$ plane of the Earth-Moon system. In the left panel, when C = 3.18 the L₁ neck has just opened: the Earth region and the Moon region are connected while the exterior remains closed. In the right panel, when C = 3.00, L₁, L₂, and L₃ have all opened, leaving only two small forbidden islands at L₄ and L₅. Source: drawn for this site.

## Physical Meaning: Accessible and Forbidden Regions

From $v^2 = 2\Omega - C$:

- Where $2\Omega > C$, $v^2 > 0$: accessible (real velocity).

- Where $2\Omega < C$, $v^2 < 0$: forbidden (forbidden region, velocity is imaginary).

- Where $2\Omega = C$, $v = 0$: the ZVS itself.

A spacecraft cannot enter the forbidden region through CR3BP dynamics alone. Crossing it requires applying $\Delta v$ to lower C below the corresponding threshold. In other words, a given C defines the activity fence of the spacecraft in configuration space, which is the most direct qualitative conclusion of the restricted three-body problem.

## Topological Evolution with $C$

As C decreases from large to small, the ZVS opens successively at the five [libration points](/en/glossary/dynamics/libration-point-orbits/libration-point/), and the accessible-region topology goes through five stages. For the Earth-Moon system, $C_1=3.18834$, $C_2=3.17216$, $C_3=3.01215$, $C_4=C_5=2.98800$\cite{parker2014low}:

| Energy Range | ZVS Morphology | Accessibility |
|---|---|---|
| $C > C_1$ | Three mutually disconnected closed surfaces | Locked separately near Earth, near the Moon, and outside. The three cannot reach one another |
| $C_2 < C < C_1$ | Opening at $L_1$ | Earth region and Moon region connected; exterior still closed |
| $C_3 < C < C_2$ | Both $L_1$ and $L_2$ open | Earth-Moon region connected to deep space outside $L_2$ |
| $C_4 < C < C_3$ | $L_1$, $L_2$, and $L_3$ all open | Only two small forbidden islands remain at $L_4$ and $L_5$ |
| $C \le C_4=C_5$ | ZVS disappears | All space accessible |

The openings at $C_1$, $C_2$, $C_3$, and $C_4$ correspond to the saddle-point structure of $\Omega$ at those libration points, which is the geometric reason why the saddle points of $\Omega$ become energy thresholds.

## Necks and Transfer Channels

The openings at $L_1$, $L_2$, and $L_3$ are vividly called necks or energy channels:

- $L_1$ neck: connects the vicinity of Earth with the vicinity of the Moon; it is the geometric throat for low-energy cislunar transfers (such as [Halo](/en/glossary/orbits/halo-orbit/) orbit insertion and manifold-assembled cislunar transfers).

- $L_2$ neck: connects the interior of the Earth-Moon system with deep space beyond the Moon; it is the departure port for lunar far-side communication relays (such as NRHO) and for manifold assembly from the Earth-Moon system to the Sun-Earth system.

- $L_3$ neck: connects the Earth-Moon system with the space on the far side of Earth; it is rarely used in engineering.

Dynamics near a neck are dominated by the unstable/stable [invariant manifolds](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/) of that libration point: whether the invariant manifolds of two periodic orbits at the same C can intersect in phase space determines whether a zero-cost transfer exists between them.

## Sections and Visualization

- $xy$ section (most common): the Hill curve, giving the accessible outline within the orbital plane of the primaries. For the Earth-Moon system, the curve at $C=3.18$ just touches at $L_1$, and at $C=3.0$ only two small islands at $L_{4,5}$ remain.

- $xz$ section: reveals that out-of-plane motion is likewise constrained: the forbidden layer is thin near the primaries and thickens farther away\cite{lundbergSurfacesZeroVelocity1985}.

- Three-dimensional representation: plotting $\Omega$ as the surface $z=\Omega(x,y)$ gives infinite peaks at the primaries, the lowest depressions at $L_{4,5}$, and saddle-like passes at $L_{1,2,3}$; this is the content of Deprit's classic schematic.

## Applications

- Transfer feasibility assessment: compare the C of the initial and final orbit segments; if they lie in different topological regimes, $\Delta v$ is needed to move C across the corresponding $C_i$. This is the zero-th screening step in early mission design.

- Minimum energy budget: the minimum $\Delta v$ needed to lower C from a near-Earth parking orbit below $C_1$ can be lower-bounded from $\Delta C = -2\,\mathbf v\cdot\Delta\mathbf v$ (see [Jacobi integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)).

- Manifold assembly: invariant manifolds of periodic orbits evolve at fixed C; the size of the ZVS neck determines how far the manifolds can extend and whether they can connect to the next manifold segment\cite{koonDynamicalSystemsThreebody1999}.

- Forbidden-region avoidance: in some missions (such as a lunar pulsar navigation constellation), deliberately keeping C above $C_1$ locks the spacecraft near Earth or the Moon and prevents drift into the libration-point neighborhood.

## Easily Confused Points

- The ZVS is not the graph of $\Omega$: the ZVS is the specific level surface $\Omega=C/2$, whereas the graph of $\Omega$ itself (such as Deprit's three-dimensional representation) is a different object; the latter is only a visualization tool that helps imagine the shape of $\Omega$.

- The ZVS changes with C and is not a fixed surface: each spacecraft has its own C and therefore its own ZVS. When different orbit families are plotted on the same Hill-curve diagram, they correspond to different values of C.

- It cannot be crossed at constant C: the trajectory of a spacecraft (in configuration space) does not cross its own ZVS; crossing requires changing C via $\Delta v$\cite{oshimaHiddenBarrierSurface2024}.

## Related Concepts

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
