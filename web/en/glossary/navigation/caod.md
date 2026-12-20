---
title: Combined Autonomous Orbit Determination (CAOD)
description: An autonomous orbit determination architecture that combines inter-satellite links between low lunar orbit satellite constellations and spacecraft on special large-scale orbits in a joint solution to break the overall geometric rotational rank deficiency.
keywords: combined autonomous orbit determination, CAOD, autonomous navigation, inter-satellite link, rank deficiency elimination
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Combined Autonomous Orbit Determination (CAOD)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/caod/
---

# Combined Autonomous Orbit Determination (CAOD)

## Definition

Combined Autonomous Orbit Determination (CAOD) refers to an autonomous orbit determination architecture that, without direct ground tracking and control station support, establishes inter-satellite ranging and velocity measurement links between a low lunar orbit satellite constellation (such as a lunar navigation and communication network) and spacecraft on special dynamically large-scale orbits (such as Earth-Moon libration point Halo orbits, near-rectilinear halo orbits (NRHO), or distant retrograde orbit (DRO) spacecraft), and performs multi-source joint state estimation to determine the absolute orbital parameters of every spacecraft in the network\cite{liuApplicationTwoSpecial2014}.

## Physical Mechanism and Engineering Value

In a purely inter-satellite relative ranging system, the relative geometric configuration of the entire satellite constellation is rotationally invariant. If only internal relative ranging observations among satellites are relied upon, the normal equation coefficient matrix of the system exhibits an unobservable rank deficiency of 3 rotational degrees of freedom, causing the orbit determination result to undergo an overall rigid-body rotational drift in inertial space.

The physical mechanism and engineering value of the CAOD architecture are:

1. Breaking rank deficiency with asymmetric dynamics: libration point Halo, DRO, or NRHO orbits have strongly asymmetric three-body gravitational field sensitivity and unique invariant manifold topology, and their orbital dynamics characteristics are directly tied to the Earth-Moon rotating frame. Large-scale spacecraft serve as natural inertial-space anchoring references, providing absolute coordinate frame orientation constraints for the low lunar orbit constellation.
2. Greatly improving observation geometry, with [geometric dilution of precision (GDOP)](/en/glossary/navigation/dilution-of-precision/) significantly reduced: large-scale special-orbit spacecraft and the lunar-orbiting constellation form an ultra-large-baseline high-low orbit measurement geometry, completely eliminating geometric divergence caused by the short baselines of near-Moon inter-satellite links.
3. Achieving fully autonomous stable orbit determination: simulations and theoretical analyses show that with only bidirectional inter-satellite ranging, CAOD enables the lunar navigation constellation position autonomy accuracy to be better than tens of meters, and libration point satellite autonomous orbit determination accuracy reaches the meter level.

This technology is the core support for the lunar integrated [positioning, navigation, and timing](/en/glossary/navigation/pnt/) system to break free of ground dependence and achieve onboard distributed autonomous operation.

## Related Concepts

- [Bidirectional Inter-Satellite Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [Rank Deficiency Problem](/en/glossary/navigation/rank-deficiency-problem/)
- [LPO Navigation Constellation](/en/glossary/navigation/libration-point-navigation-constellation/)
- [Unscented Kalman Filter (UKF)](/en/glossary/fundamentals/ukf/)

## References

- Cong D, Zheng J, Gao W, et al. Autonomous navigation technology for cislunar spacecraft and its research progress. Journal of Astronautics, 2025, 46(1): 16-30.
