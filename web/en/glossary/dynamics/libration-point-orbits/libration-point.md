---
title: Libration Point / Lagrange Point
description: Detailed explanation of the definition of libration points (Lagrange points), the positions and classification of the five libration points, the dynamical characteristics of collinear and triangular libration points, and their applications in cislunar space missions
keywords: libration point, Lagrange point, Lagrange Point, Libration Point, collinear libration point, triangular libration point, L1, L2, L3, L4, L5, cislunar space
author: 天疆说
date: 2026-04-29
lastUpdated: 2026-12-15
wechatShare:
  title: Libration Point / Lagrange Point
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Libration Points Explained | The Five Dynamical Equilibrium Points in Cislunar Space
  description: Detailed explanation of the definition of libration points (Lagrange points), the positions and classification of the five libration points, the dynamical characteristics of collinear and triangular libration points, and their applications in cislunar space missions
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Libration Points Explained | The Five Dynamical Equilibrium Points in Cislunar Space
  description: Detailed explanation of the definition of libration points (Lagrange points), the positions and classification of the five libration points, the dynamical characteristics of collinear and triangular libration points, and their applications in cislunar space missions
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/libration-point/
---

# Libration Point / Lagrange Point

## Definition

A libration point (also called a Lagrange point) is the position corresponding to one of the five particular solutions of the circular restricted three-body problem (CR3BP). In the rotating barycentric frame, both velocity and acceleration are zero at a libration point, meaning that the gravitational and centrifugal forces acting on a spacecraft balance there\cite{szebehelyTheoryOrbitRestricted1967}. In the inertial frame, the angular velocity of a libration point about the barycenter equals the angular velocity of the two bodies about the barycenter.

![Schematic of the five libration points of the Earth-Moon system: L₁, L₂, and L₃ on the Earth-Moon line, and L₄ and L₅ forming an equilateral triangle](../../figures/dynamics/libration-point/five-libration-points.svg)

Caption: The five libration points in the rotating barycentric frame. L₁, L₂, and L₃ lie on the line joining the two primary bodies, while L₄ and L₅ form equilateral triangles with the Earth and the Moon, respectively. Source: drawn by this site.

## Five Libration Points

The five libration points in order of increasing energy level are L₁, L₂, L₃, L₄, and L₅:

| Libration Point | Type | Positional Characteristic |
| :--- | :--- | :--- |
| L₁ | Collinear libration point | On the line joining the two primary bodies, between them |
| L₂ | Collinear libration point | On the line joining the two primary bodies, outside the smaller body |
| L₃ | Collinear libration point | On the line joining the two primary bodies, outside the larger body |
| L₄ | Triangular libration point | Forms an equilateral triangle with the two primary bodies, ahead along the orbit |
| L₅ | Triangular libration point | Forms an equilateral triangle with the two primary bodies, behind along the orbit |

In the Earth-Moon system, L₁ and L₂ are relatively close to the Moon and are the most commonly used libration points in cislunar missions. The near-rectilinear halo orbit (NRHO) near L₂ has been selected as the mission orbit of the Lunar Gateway (Gateway).

## Calculation of Collinear Libration Points

The positions of the collinear libration points can be solved numerically via Euler's equation. Let $\gamma_j (j=1,2,3)$ be the distance from a collinear libration point to its nearest body; then $\gamma_j$ satisfies a quintic polynomial equation that can be solved by Newton iteration.

Triangular libration points form equilateral triangles with the two primary bodies, and their position coordinates are:
$$x = \frac{1}{2} - \mu, \quad y = \pm \frac{\sqrt{3}}{2}$$

where the positive sign corresponds to L₄ and the negative sign corresponds to L₅.

## Core Elements

### Mathematical Definition

Libration points are the five particular solution positions in the CR3BP where both velocity and acceleration are zero. The positions of the collinear libration points $L_1, L_2, L_3$ are solved by Newton iteration on Euler's quintic equation, while the triangular libration points $L_4, L_5$ form equilateral triangles with the two primary bodies.

### Key Properties

Collinear libration points have an unstable saddle × center × center dynamical structure, while triangular libration points are linearly stable when the mass ratio satisfies certain conditions. In the Earth-Moon system, $L_1$ and $L_2$ are relatively close to the Moon and are the most commonly used libration points in missions.

### Numerical Methods

The distance $\gamma_j$ from a collinear libration point to its nearest body satisfies a quintic polynomial equation, which is solved numerically by Newton iteration.

## Application Value

Orbits near libration points (such as halo orbits, Lissajous orbits, and Lyapunov orbits) have important application value in cislunar missions, including deep-space exploration relay stations, gravitational observatories, solar observatories, and space situational awareness\cite{ChenYuJieMianXiangDiYueKongJianTaiShiGanZhiDeDROGuiDaoSheJiYuKongZhiYanJiu2024,klonowskiCislunarSpaceSituational2025}.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- Halo orbit
