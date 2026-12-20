---
title: Jacobi Integral / Jacobi Constant
description: The only analytic integral currently known for the circular restricted three-body problem (CR3BP) in the synodic frame, C = 2Ω − v², obtained by a single integration of the dot product of the equations of motion with velocity. Equivalently called the Jacobi constant, Jacobi energy, C_J, or J. Larger C means lower energy; its critical values C₁…C₅ give five energy thresholds that determine the spacecraft's accessible regions within the zero-velocity surfaces.
keywords: Jacobi integral, Jacobi constant, Jacobi Integral, Jacobi Constant, Jacobi Energy, C_J, pseudo-potential, effective potential, CR3BP, zero-velocity surface, Tisserand parameter, cislunar space
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Jacobi Integral / Jacobi Constant
  desc: The only conserved quantity in the CR3BP, C = 2Ω − v². Larger C means lower energy, determining the spacecraft's accessible region in cislunar space.
  image: /logo.png
og:
  title: Jacobi Integral Explained | The Only Conserved Quantity in CR3BP
  description: The only analytic integral currently known for the circular restricted three-body problem (CR3BP) in the synodic frame, C = 2Ω − v², obtained by a single integration of the dot product of the equations of motion with velocity. Equivalently called the Jacobi constant, Jacobi energy, C_J, or J.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Jacobi Integral Explained | The Only Conserved Quantity in CR3BP
  description: The only analytic integral currently known for the circular restricted three-body problem (CR3BP) in the synodic frame, C = 2Ω − v², obtained by a single integration of the dot product of the equations of motion with velocity.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/jacobi-integral/
aliases:
  - Jacobi's integral
  - Jacobi integral
  - Jacobi constant
  - Jacobi energy
related:
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
---

# Jacobi Integral / Jacobi Constant

## Definition

The Jacobi integral (Jacobi integral) is the only analytic integral currently known for the circular restricted three-body problem (CR3BP) in the synodic frame, given by Jacobi in 1836\cite{szebehelyTheoryOrbitRestricted1967}. Its integration constant $C$ is also called the Jacobi constant (Jacobi constant), denoted $C$ and $C_J$, and in a few references $J$ (differing by a sign convention, see the next section). After nondimensionalization (in the [synodic frame](/en/glossary/fundamentals/synodic-frame/) the distance unit is the separation between the primaries and $\omega=1$), its expression is

$$C \;=\; 2\Omega(x,y,z) - v^2 \;=\; (x^2+y^2) + \frac{2(1-\mu)}{r_1} + \frac{2\mu}{r_2} - (\dot x^2+\dot y^2+\dot z^2),$$

where $\mu=m_2/(m_1+m_2)$ is the mass parameter, $r_1$ and $r_2$ are the distances to the two primaries, and $v$ is the magnitude of the spacecraft velocity in the synodic frame, see Eq. 12-15 of Vallado 2022 and §1.6 of Szebehely 1967\cite{valladoFundamentalsAstrodynamicsApplications2022}. Vallado calls it a pseudo-integral, not because the derivation is questionable, but because it exists only in the special reference frame of the synodic system and holds only for the restricted three-body problem.

C is opposite in direction to energy: larger C means lower total energy and a more constrained spacecraft. Smaller C means higher energy and a larger accessible region.

## Derivation: The Coriolis Force Does Zero Work

The CR3BP equations of motion (nondimensional form) are
$$\ddot{\mathbf r} + 2\,\hat{\mathbf z}\times\dot{\mathbf r} = \nabla\Omega,$$
where $\nabla\Omega$ contains both gravitational and centrifugal terms, while the Coriolis term $2\hat{\mathbf z}\times\dot{\mathbf r}$ is written separately. Taking the dot product of both sides with $\dot{\mathbf r}$:

$$\dot{\mathbf r}\cdot\ddot{\mathbf r} + \underbrace{\dot{\mathbf r}\cdot(2\hat{\mathbf z}\times\dot{\mathbf r})}_{=0} = \dot{\mathbf r}\cdot\nabla\Omega = \frac{d\Omega}{dt}.$$

The Coriolis force is always perpendicular to velocity and has zero instantaneous power, so it vanishes directly. What remains is $\tfrac{d}{dt}(\tfrac12 v^2) = \tfrac{d\Omega}{dt}$, whose integral gives $v^2 = 2\Omega - C$; see §12.7.1 of Vallado 2022 and §1.6 of Szebehely 1967. This derivation also shows that the existence of the conserved quantity depends not on gravity but on the equations of motion in the synodic frame not depending explicitly on time; in the inertial frame, the integral immediately fails.

## Effective Potential $\Omega$ and Its Many Aliases

$\Omega$ consists of two parts: the centrifugal potential $\tfrac12(x^2+y^2)$ plus the gravitational potentials of the two primaries $(1-\mu)/r_1 + \mu/r_2$. In the various template shells of this family it appears under at least five names, all pointing to the same $\Omega$:

- Effective potential / equivalent potential (effective potential): the most common name, emphasizing that after the centrifugal term is incorporated into the potential the equations can be written in the compact form $\ddot{\mathbf r}+2\hat{\mathbf z}\times\dot{\mathbf r}=\nabla\Omega$.

- Pseudo-potential / pseudopotential / quasi-potential / pseudo-potential function (pseudo-potential, pseudopotential): a historical name, because the centrifugal potential is not a true gravitational potential.

- Effective pseudo-potential (effective pseudo-potential): a combination of the two names above.

A common slip is to include the Coriolis force in $\Omega$. That is wrong: the Coriolis force does zero work and does not appear in $\Omega$. It remains in the equations of motion only as a velocity coupling term. The level surface $\Omega=C/2$ of $\Omega$ is the [zero-velocity surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/). The places where the gradient of $\Omega$ vanishes give the five [libration points](/en/glossary/dynamics/libration-point-orbits/libration-point/).

## Notation and Sign Conventions

At least three sign conventions circulate simultaneously in the literature; reading the formula is safer than reading the symbol:

| Notation | Definition | Numerical direction | Typical range (Earth-Moon system) | Source |
|---|---|---|---|---|
| $C$ or $C_J$ | $C=2\Omega-v^2$ | Large = low energy | $[2.988,+\infty)$ | Szebehely 1967; Vallado 2022; Parker & Anderson 2014 |
| $J$ | $J=\Omega-\tfrac12 v^2=-C/2$ | Large = high energy | $(-\infty,1.494]$ | Mingotti et al. 2011\cite{mingottiOptimalLowthrustInvariant2011}; Sánchez & Yárnoz 2016 |
| $E_{\text{rot}}$ | $E_{\text{rot}}=\tfrac12 v^2-\Omega=J$ | Large = high energy | Same as $J$ | Scott 2010 (called C in the text, actually $J$) |

Jacobi energy (Jacobi energy) is merely a colloquial name for $C$ or $J$ and does not denote a new concept. This glossary merges it into this entry.

## Critical Values $C_i$ and Accessible Regions

Setting the velocity at the five [libration points](/en/glossary/dynamics/libration-point-orbits/libration-point/) to zero gives five critical Jacobi constants $C_i = 2\Omega(L_i)$. Typical values for the Earth-Moon system ($\mu=0.01215$) and the Sun-Earth system ($\mu=3.04\times10^{-6}$) are as follows\cite{parker2014low} (see Table 2-2):

| Libration point | Earth-Moon system $C_i$ | Sun-Earth system $C_i$ |
|---|---|---|
| $L_1$ | 3.188341 | 3.000898 |
| $L_2$ | 3.172161 | 3.000894 |
| $L_3$ | 3.012147 | 3.000003 |
| $L_4=L_5$ | 2.987997 = $3-\mu(1-\mu)$ | 2.999997 |

They satisfy $C_1>C_2>C_3>C_4=C_5$. These thresholds stratify spacecraft by energy: when $C>C_1$, the spacecraft is locked in one of three mutually disconnected regions near the Earth, near the Moon, or outside. When $C_2<C<C_1$, the $L_1$ neck opens and Earth-Moon transfer is possible. When $C<C_2$, the $L_2$ neck opens and deep space is reachable. When $C\le C_4$, all space is accessible. For topological changes see [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/).

## Engineering Applications

### Hard Constraint on Transfer Feasibility

C is the first criterion for which region a spacecraft can reach by dynamics alone (without $\Delta v$): to reach the Moon from near the Earth, C must be lowered below $C_1$. To go to deep space beyond $L_2$, it must be lowered below $C_2$. The essence of low-energy cislunar transfer design is to lower C at the right time and with the minimum $\Delta v$ from the value of a near-Earth parking orbit (about $3.44$, dominated by Earth's gravity) to below $C_1\approx 3.188$.

### Analytic Relation between $\Delta C$ and $\Delta v$

Applying an impulse at a fixed position leaves $\Omega$ unchanged, and $C=2\Omega-v^2$ immediately yields
$$\Delta C = -2\,\mathbf v\cdot\Delta\mathbf v.$$
Corollaries (same direction as the two-body mechanical energy $\Delta E=\mathbf v\cdot\Delta\mathbf v$):

1. $\Delta C$ has the opposite sign to $\mathbf v\cdot\Delta\mathbf v$; lowering C (raising energy) requires a $\Delta v$ in the direction of velocity.
2. Where the speed is larger, the same $\Delta v$ changes C more, so maneuvers should be performed at periapsis rather than apoapsis to be efficient.
3. When $\Delta\mathbf v$ and $\mathbf v$ are collinear, $|\Delta C|$ is maximal.

This is the theoretical basis for selecting maneuver points in four-impulse and two-impulse cislunar transfers\cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024}. Under continuous low thrust the corresponding differential relation is $\dot C = -2\,\mathbf a_T\cdot\mathbf v$ (Eq. 5.9, per its sign convention), which is likewise more efficient at high speed\cite{scottTransferCaptureDistant2010}.

### Tisserand Parameter: Estimating $J$ from Orbital Elements

Before and after a planetary encounter, the heliocentric orbital elements $(a,e,i)$ of a comet or asteroid approximately correspond to the same J through the Tisserand parameter (Tisserand parameter):
$$J \;\approx\; \frac{a_p}{a} + 2\cos i\,\sqrt{\frac{a}{a_p}(1-e^2)},$$
where $a_p$ is the semimajor axis of the perturbing planet. This expression originates from the large-distance approximation of the Jacobi integral of the restricted three-body problem\cite{murraySolarSystemDynamics1999,sanchezAsteroidRetrievalMissions2016}, see also §3.4 of Murray and Dermott 1999 and Eq. 2 of Sánchez and Yárnoz 2016, and is used to identify the same comet without knowing encounter details or to quickly screen asteroids that may be captured.

### Numerical Integration Accuracy Check

In CR3BP numerical integration, C should be strictly conserved. Its actual drift $|C(t)-C_0|$ during integration is one of the strongest indicators of integration error, and is often used as the termination criterion for differential correction (the so-called Jacobi constant error constraint). Both the refinement and the station keeping (target point method) of low-energy cislunar transfers assess scheme quality by the magnitude of the C drift; for refinement methods see Dei Tos and Topputo 2017.

### Continuation Parameter for Periodic Orbit Families

When using numerical continuation to trace periodic orbit families such as [Halo](/en/glossary/orbits/halo-orbit/), [Lyapunov](/en/glossary/orbits/lyapunov-orbit/), [Lissajous](/en/glossary/orbits/lissajous-orbit/), and [NRHO](/en/glossary/orbits/nrho/), C is the most natural single-parameter continuation variable: fix C and solve for the periodic solution, or fix the amplitude and examine the variation curve of C, thereby obtaining the overall bifurcation diagram of the family.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Geometric Configuration Invariant](/en/glossary/dynamics/foundations/geometric-configuration-invariant/)
