---
title: Heteroclinic Orbit Transfer
description: 'Heteroclinic connections, homoclinic connections, and their combined cycles in the restricted three-body problem: definitions, Poincaré-section intersection methods, phasing strategies, and typical applications of the Interplanetary Superhighway in mission design.'
keywords: heteroclinic orbit, homoclinic orbit, Heteroclinic, Homoclinic, heteroclinic connection, homoclinic connection, phasing, Interplanetary Superhighway, low-energy transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Heteroclinic Orbit Transfer
  desc: 'Intersection of manifold tubes in the three-body problem, heteroclinic/homoclinic connections, and the Interplanetary Superhighway.'
  image: /logo.png
og:
  title: Heteroclinic Orbit Transfer Explained | Interplanetary Superhighway
  description: 'Heteroclinic connections, homoclinic connections, and their combined cycles in the restricted three-body problem: definitions, Poincaré-section intersection methods, phasing strategies, and typical applications of the Interplanetary Superhighway in mission design.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Heteroclinic Orbit Transfer Explained | Interplanetary Superhighway
  description: 'Heteroclinic connections, homoclinic connections, and their combined cycles in the restricted three-body problem: definitions, Poincaré-section intersection methods, phasing strategies, and typical applications of the Interplanetary Superhighway in mission design.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/
aliases:
  - Heteroclinic Orbit
  - Heteroclinic Connection
related:
  - ref: dynamics/libration-point-orbits/space-manifold-dynamics
    relation: related
---

# Heteroclinic Orbit Transfer

## Definition

In dynamical systems theory, a heteroclinic orbit is an orbit connecting two different invariant sets (equilibrium points or periodic orbits). If the starting and ending invariant sets are the same, it is called a homoclinic orbit. In the CR3BP, they often appear as geometric intersections of stable and unstable manifolds between periodic orbits of different libration points\cite{koonGenesisTrajectoryHeteroclinic1999,gomezInvariantmanifoldsSpatial3body2001}.

Let $\mathcal{A}$ and $\mathcal{B}$ be two periodic orbits, and denote by $\mathcal{H}_{\mathcal{AB}}$ the heteroclinic orbit from $\mathcal{A}$ to $\mathcal{B}$. Then

$$\lim_{t\to-\infty}\phi^t(x)\to\mathcal{A},\qquad \lim_{t\to+\infty}\phi^t(x)\to\mathcal{B}.$$

When both $\mathcal{H}_{\mathcal{AB}}$ and $\mathcal{H}_{\mathcal{BA}}$ exist, they form a heteroclinic cycle. A homoclinic orbit $\mathcal{H}_{\mathcal{AA}}$ is itself a cycle.

## Poincaré-Section Intersection

A heteroclinic connection corresponds to the transverse intersection of two manifold tubes. Directly finding the intersection of two 2D manifold tubes in 6D phase space is very difficult. Using the Jacobi integral reduces the space to 5D; taking a Poincaré section transverse to the flow then reduces the intersection of the manifold tube with the section to a 1D curve. Finding the intersection of two curves yields a candidate heteroclinic connection.

Specifically, to find a connection from an $L_2$ periodic orbit to an $L_1$ periodic orbit:

1. Compute the unstable manifold of the $L_2$ periodic orbit and forward-integrate it to the section.
2. Compute the stable manifold of the $L_1$ periodic orbit and backward-integrate it to the same section.
3. Find intersection points of the two curve families on the section.
4. Forward- and backward-integrate from each intersection to obtain an approximate heteroclinic orbit, then apply differential correction.

This method reduces a high-dimensional surface-to-surface intersection problem to a curve-to-curve intersection, and is the core of the [Space Manifold Dynamics](/en/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/) method\cite{renMechanismsNaturalTransport2011}.

## Homoclinic/Heteroclinic Phasing

Homoclinic or heteroclinic connections can also serve as indirect phasing strategies. The spacecraft leaves the target orbit and evolves along the unstable manifold, then returns along the stable manifold of another periodic orbit; by choosing different connection combinations it accumulates phase difference, with fuel consumption usually limited to a few impulses for entering and leaving the libration-point orbit. Homoclinic phasing is performed between the unstable and stable manifolds of the same orbit. Heteroclinic phasing is performed across two libration-point orbits\cite{GuoJianYuJiYuShuangJiBuBianLiuXingFaDePingDongDianGuiDaoSheJiJiBaoChiCeLueYanJiu2020}.

## Interplanetary Superhighway and Mission Examples

The network formed by many libration-point manifold tubes and their heteroclinic/homoclinic connections is called the Interplanetary Superhighway\cite{rossDynamicalSystemsThreebody2022}. Its features include:

- Low energy: motion follows natural dynamical channels, with extremely low fuel consumption.

- Networked: manifolds of different systems connect to form a solar-system-scale transfer network.

- Long time scale: compared with impulsive transfers, flight times are often measured in months or even years.

A typical example is the return leg of the Genesis mission: the spacecraft travels from a Sun-Earth $L_1$ Halo orbit through one $L_2$-region heteroclinic cycle and back near $L_1$, completing a sunward return of millions of kilometers with only a few m/s of maneuvers; Lo 2002 gave a systematic discussion of the Interplanetary Superhighway and the Genesis mission.

## Related Concepts

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)

- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Space Manifold Dynamics](/en/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)

## References

- Lo, M. W. (2002). The Interplanetary Superhighway and the Genesis Mission. JPL., bibliographic details to be added
