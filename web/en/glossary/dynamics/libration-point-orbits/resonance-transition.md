---
title: Resonance Transition / Resonance Hopping
description: The dynamical process in which a celestial body or spacecraft, within phase-space channels of the restricted three-body problem, is driven by invariant manifold tubes from one mean-motion resonance ratio to another. Covers the natural transitions of comets Oterma and Gehrels 3, the resonance-hopping mechanism in low-energy transfers such as SMART-1, and applications in Jupiter tours and cislunar transfers.
keywords: resonance transition, resonance hopping, Resonance Transition, Resonance Hopping, invariant manifold, phase-space channel, low-energy transfer, SMART-1, weak stability boundary, temporary capture, Oterma, Gehrels 3, cislunar space
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Resonance Transition / Resonance Hopping
  desc: 'From comet Oterma to the SMART-1 transfer: manifold-tube-driven resonance-ratio transitions and low-energy capture.'
  image: /logo.png
og:
  title: Resonance Transition Explained | Term Definition
  description: The dynamical process in which a celestial body or spacecraft, within phase-space channels of the restricted three-body problem, is driven by invariant manifold tubes from one mean-motion resonance ratio to another. It is a theoretical foundation of low-energy transfer design.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Resonance Transition Explained | Term Definition
  description: The dynamical process in which a celestial body or spacecraft is driven by invariant manifold tubes from one mean-motion resonance ratio to another, a theoretical foundation of low-energy transfer design.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/resonance-transition/
related:
  - ref: dynamics/foundations/weak-capture
    relation: related
  - ref: dynamics/foundations/ballistic-escape
    relation: related
  - ref: dynamics/libration-point-orbits/second-fundamental-model-for-resonance
    relation: related
---

# Resonance Transition / Resonance Hopping

## Definition

Resonance transition, also called resonance hopping, refers to the dynamical process in which a celestial body or spacecraft in a multi-body gravitational environment transfers from one mean-motion resonance ratio $(p_1:q_1)$ to another $(p_2:q_2)$. The essence of this process is not a continuous gradual change of orbital elements, but a jump from one resonance island to an adjacent resonance island in phase space through the neck region near the collinear libration points $L_1$ and $L_2$, with the help of the stable/unstable manifold tubes of unstable periodic orbits. This picture also appears in the discussion of Koon et al. 2001\cite{perozziSpaceManifoldDynamics2010}.

## Mechanical Mechanism

In the CR3BP, periodic orbits near the collinear libration points $L_1$ and $L_2$ have center, stable, and unstable subspaces, and their stable/unstable manifolds form tubular structures in phase space. These manifold tubes are not only local dynamical structures but can also be continued globally, forming intertwined dynamical channels on the scale of the solar system. When the unstable manifolds of different resonance islands intersect transversely, homoclinic/heteroclinic tangles form and generate chaotic transport.

From the orbital-element viewpoint: each time the spacecraft passes through the $L_1$ neck and swings around $P_2$ (for example the Moon), its Keplerian semimajor axis jumps, which is equivalent to switching from one mean-motion resonance ratio to another. After each jump the spacecraft enters a new resonance regime until the next neck crossing. The discrete changes in resonance ratio couple with the continuous decrease of energy (Jacobi constant), producing the transition phenomenon.

## Natural Examples

- Comets Oterma and Gehrels 3: in the Sun-Jupiter CR3BP, they are temporarily captured by Jupiter from the 3:2 resonance, transition through the $L_2$ neck to the 2:3 resonance, and are then released back to heliocentric orbit. The entire process is explained as a heteroclinic connection in the invariant manifold tube network, see Koon et al. 2001\cite{koonResonanceCaptureJupiter2001}.

- Shoemaker-Levy 9: before impacting Jupiter it was in the 2:3 resonance and actually underwent complex dynamics involving resonance and gravitational interactions with Jupiter.

## Engineering Applications

- SMART-1-style low-energy Earth-Moon transfer: using solar gravitational perturbations, the spacecraft repeatedly crosses the Earth-Moon system $L_1$ neck, each time hopping from a near-resonant state to a near-resonant state of lower energy, gradually reducing to lunar capture energy. This is essentially an implementation of a weak stability boundary (WSB) transfer in the invariant manifold framework\cite{scottTransferCaptureDistant2010}.

- Planetary moon tours: the endgame phase of the Jupiter Europa Orbiter (JEO) uses transitions between two different resonance ratios (such as 3:5 and 4:6) to reduce orbit energy and achieve final capture; its trajectory can be constructed from intersections of invariant manifolds of resonant orbits\cite{vaquero2013spacecraft}.

## Application Points

1. Resonance transition relies on the stickiness of chaotic regions: an orbit can linger for a long time at the edge of a resonance island, providing a sufficient time window for low-thrust or natural-dissipation capture.
2. Design workflow: observe the manifold intersections of different resonance flows on a Poincaré section and use differential correction to patch the segments into a continuous trajectory.
3. Compared with a pure two-body Hohmann transfer, resonance transition can significantly reduce the velocity increment, at the cost of extending the transfer time by several to tens of times.

## Related Concepts

- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Resonant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [DRO Low-energy Capture](/en/glossary/dynamics/foundations/ballistic-capture/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)

- [Second Fundamental Model for Resonance](/en/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/)

- [Weak Capture](/en/glossary/dynamics/foundations/weak-capture/)

- [Ballistic Escape](/en/glossary/dynamics/foundations/ballistic-escape/)

## References

- Fantino, E. et al., 2010, "Resonance hopping in the comet Oterma", *Celestial Mechanics and Dynamical Astronomy*, bibliographic details to be added
