---
title: Circular Restricted Three-Body Problem (CR3BP)
description: 'The fundamental mathematical model of cislunar orbital dynamics: in the synodic frame, a massless spacecraft is acted on by the gravity of the two primary bodies, Earth and Moon, which move on circular orbits about their common barycenter. Covers model assumptions, nondimensionalization (DU/TU/MU), equations of motion, mass parameter μ, Jacobi constant, zero-velocity surface, periodic orbits and numerical methods, as well as extended variants such as elliptic, perturbed four-body, low-thrust, and solar sail models.'
keywords: Circular Restricted Three-Body Problem, CR3BP, CRTBP, restricted three-body problem, R3BP, synodic frame, Jacobi constant, zero-velocity surface, mass parameter, nondimensionalization, libration point, periodic orbit, cislunar dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-07
wechatShare:
  title: Circular Restricted Three-Body Problem (CR3BP) Explained
  desc: 'The fundamental model of cislunar dynamics: from definition to equations of motion, from the Jacobi constant to numerical solution of periodic orbits.'
  image: /logo.png
og:
  title: Circular Restricted Three-Body Problem (CR3BP) Explained | Cislunar Dynamics Basics
  description: 'The fundamental mathematical model of cislunar orbital dynamics: in the synodic frame, a massless spacecraft is acted on by the gravity of two primary bodies. Covers model assumptions, nondimensionalization, equations of motion, mass parameter, Jacobi constant, zero-velocity surface, and extended variants.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Circular Restricted Three-Body Problem (CR3BP) Explained | Cislunar Dynamics Basics
  description: 'The fundamental mathematical model of cislunar orbital dynamics: in the synodic frame, a massless spacecraft is acted on by the gravity of two primary bodies. Covers model assumptions, nondimensionalization, equations of motion, mass parameter, Jacobi constant, zero-velocity surface, and extended variants.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/cr3bp/
aliases:
  - Circular Restricted Three-Body Problem
  - Circular Restricted Three-Body Problem (CRTBP)
  - CR3BP
  - CRTBP
related:
  - ref: dynamics/libration-point-orbits/r3bp
    relation: broader
  - ref: dynamics/libration-point-orbits/pcr3bp
    relation: related
  - ref: dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics
    relation: related
  - ref: fundamentals/apsidal-precession
    relation: related
  - ref: dynamics/libration-point-orbits/space-manifold-dynamics
    relation: related
---

# Circular Restricted Three-Body Problem (CR3BP)

## Definition and Hierarchy

The circular restricted three-body problem (Circular Restricted Three-Body Problem, CR3BP or CRTBP) is the most widely used mathematical model in cislunar orbital dynamics\cite{szebehelyTheoryOrbitRestricted1967}. It belongs to the family of [restricted three-body problems](/en/glossary/dynamics/libration-point-orbits/r3bp/) (Restricted Three-Body Problem, R3BP). The R3BP is a special case of the classical three-body problem with two fundamental simplifications\cite{szebehelyTheoryOrbitRestricted1967,valladoFundamentalsAstrodynamicsApplications2022}:

1. Restricted assumption: the third body (spacecraft) has negligible mass, is acted on by the gravity of the two primary bodies, and does not act back on the primaries.
2. Gravity-only assumption: only point-mass gravity is considered, with no other forces.

On top of the R3BP, the CR3BP adds the circular-orbit assumption: the two primary bodies move in uniform circular motion about their common barycenter. If the primaries actually move on elliptic orbits, the model is the elliptic restricted three-body problem (ER3BP). If the circular-orbit assumption is relaxed to include a fourth body, the model enters the bicircular restricted four-body problem (BCR4BP). In practical engineering, unless eccentricity effects are explicitly of concern, the term restricted three-body problem refers to the CR3BP by default\cite{koonDynamicalSystemsThreebody1999}.

## Synodic Frame and Nondimensionalization

The standard research framework of the CR3BP is the synodic frame (synodic frame / rotating frame), a reference frame whose origin is at the barycenter of the two primaries and which rotates synchronously with the line joining the primaries. In this frame the two primaries are fixed and stationary on the x axis, and the equations of motion become an autonomous system. The price is the introduction of Coriolis and centrifugal terms. For coordinate frame details see [Synodic Frame](/en/glossary/fundamentals/synodic-frame/).

To eliminate magnitude differences in the equations and reduce the number of independent parameters, the CR3BP conventionally adopts a nondimensionalization, see Szebehely 1967 and Gómez et al. 2001:

| Symbol | Name | Definition | Earth-Moon system SI value |
| :--- | :--- | :--- | :--- |
| DU | Distance unit | Distance between the two primaries $\overline{P_1 P_2}$ | $3.844 \times 10^{5}$ km |
| MU | Mass unit | $m_1 + m_2$ | $6.047 \times 10^{24}$ kg |
| TU | Time unit | $\sqrt{\mathrm{DU}^3 / (G \cdot \mathrm{MU})}$ | $3.752 \times 10^{5}$ s (~4.34 d) |

Under this system of units, the gravitational constant is $G=1$, the orbital angular velocity (mean motion) of the primaries is $n=1$, the orbital period is $T=2\pi$ TU, and the only remaining parameter is the mass parameter $\mu$.

## Mass Parameter $\mu$

Define the ratio of the smaller primary mass to the total mass:

$$\mu = \frac{m_2}{m_1 + m_2}, \quad m_2 \le m_1$$

In the synodic frame, the larger primary $P_1$ is located at $(-\mu, 0, 0)$, and the smaller primary $P_2$ is located at $(1-\mu, 0, 0)$. Common system values are given by Vallado 2022:

| System | $\mu$ | Notes |
| :--- | :--- | :--- |
| Earth-Moon system | $0.01215$ | Default context of this glossary |
| Sun-Earth system | $3.0404 \times 10^{-6}$ | $L_1$/$L_2$ missions (JWST, SOHO) |
| Sun-Jupiter system | $9.537 \times 10^{-4}$ | Interplanetary transfer research |
| Copenhagen problem | $0.5$ | Equal-mass theoretical benchmark, see Szebehely 1967 |

$\mu$ determines all libration-point positions, zero-velocity surface topology, and orbit-family characteristics\cite{gomezDynamicsMissionDesign2001f}. The limit $\mu \to 0$ degenerates to the Hill problem, with the origin moved to the smaller primary.

## Equations of Motion

After nondimensionalization, the CR3BP equations of motion in the synodic frame are given by Koon et al. 2011 and Szebehely 1967:

$$
\begin{cases}
\ddot{x} - 2\dot{y} = \dfrac{\partial \Omega}{\partial x} \\[1em]
\ddot{y} + 2\dot{x} = \dfrac{\partial \Omega}{\partial y} \\[1em]
\ddot{z} = \dfrac{\partial \Omega}{\partial z}
\end{cases}
$$

where the effective potential function $\Omega$ (also called pseudo-potential) is:

$$
\Omega(x,y,z) = \frac{1}{2}(x^2 + y^2) + \frac{1-\mu}{r_1} + \frac{\mu}{r_2}
$$

$r_1 = \sqrt{(x+\mu)^2 + y^2 + z^2}$ (distance to $P_1$), $r_2 = \sqrt{(x-1+\mu)^2 + y^2 + z^2}$ (distance to $P_2$).

In the equations, $-2\dot{y}$ and $+2\dot{x}$ are Coriolis force terms, and the gradient of $\frac{1}{2}(x^2+y^2)$ corresponds to the centrifugal force term. The Coriolis force depends linearly on velocity and makes zero non-conservative contribution to the system energy (it only changes the direction of motion and does no work), which is exactly the dynamical reason why the Jacobi constant remains conserved.

## Jacobi Constant and Allowable Region of Motion

The CR3BP has only one integral of motion, the Jacobi constant $C$, introduced by Jacobi in 1836:

$$C = 2\Omega - v^2, \quad v^2 = \dot{x}^2 + \dot{y}^2 + \dot{z}^2$$

This conserved quantity is equivalent to the energy in the rotating frame: the larger $C$ is, the smaller the kinetic energy of the spacecraft and the more restricted the reachable region.

Setting $v=0$ gives the zero-velocity surface (Zero-Velocity Surface, ZVS): $2\Omega(x,y,z) = C$. In the planar case it degenerates to the zero-velocity curve (ZVC). The ZVS is the surface in configuration space that bounds the reachable region and forbidden region of the spacecraft; the spacecraft cannot exist in the region where $2\Omega < C$.

The ZVS topology passes through several critical values $C_1 > C_2 > C_3 > C_4 = C_5$ as $C$ varies, each critical value corresponding to the condition for a libration point to open a connecting neck, see Koon et al. 2011:

| Range of $C$ | Characteristics of reachable region |
| :--- | :--- |
| $C > C_1$ | The spacecraft is confined to two separate regions near $P_1$ or $P_2$ |
| $C_1 > C > C_2$ | The $L_1$ neck opens, and the neighborhoods of the two primaries connect |
| $C_2 > C > C_3$ | The $L_2$ neck opens, and the reachable region extends outside the system |
| $C_3 > C > C_4$ | The $L_3$ neck opens, and the far side also connects |
| $C < C_4 = C_5$ | The whole region is accessible, except for the collision singularities at the positions of the two primaries themselves |

## Libration Points

The five libration points $L_1$--$L_5$ of the CR3BP are equilibrium solutions satisfying $\ddot{x} = \ddot{y} = \ddot{z} = \dot{x} = \dot{y} = \dot{z} = 0$. The three collinear points $L_1$, $L_2$, $L_3$ lie on the x axis and are of saddle $\times$ center $\times$ center type (unstable). The two triangular points $L_4$, $L_5$ form equilateral triangles with the primaries and are linearly stable at the Earth-Moon mass ratio. For detailed discussion see [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/).

## Two-Dimensional and Three-Dimensional Cases

### Planar CR3BP

If the spacecraft is constrained to move in the orbital plane of the primaries ($z=\dot{z}=0$), the system degenerates to the [planar circular restricted three-body problem](/en/glossary/dynamics/libration-point-orbits/pcr3bp/) (Planar CR3BP, PCR3BP), and the phase space is reduced from six dimensions to four. The PCR3BP retains all core dynamical features of the CR3BP (libration points, invariant manifolds, chaos), but because of its four-dimensional phase space, the phase-space structure can be visualized directly through a two-dimensional Poincaré section, which the three-dimensional CR3BP cannot do directly. On the Poincaré section of the PCR3BP, invariant curves correspond to (quasi-)periodic orbits, KAM tori remain stable, and the chaotic sea indicates hyperbolic regions.

### Three-Dimensional CR3BP

The full three-dimensional CR3BP is the standard framework for analyzing cislunar periodic orbit families. The main orbit families include\cite{howellThreedimensionalPeriodicHalo1984,zimovanCharacteristicsDesignStrategies2017}:

- Lyapunov orbits: planar periodic orbits, symmetric about the x axis and the xOz plane

- Halo orbits: three-dimensional periodic orbits, mirror-symmetric about the xOz plane, folding into north and south families when the out-of-plane component $A_z$ is sufficiently large

- Near-rectilinear halo orbits (NRHO): resonant quasi-halo families with very low perilune, used most on the $L_2$ side (Gateway mission orbit)

- Distant retrograde orbits (DRO): large-amplitude retrograde periodic orbits in the neighborhood of $P_2$, with better stability than Lyapunov/Halo orbits

These orbit families are parameterized and generated by continuation, starting from a known solution and solving step by step along the parameter direction, paired with shooting and differential correction iterations. See [Continuation](/en/glossary/dynamics/numerical-methods/continuation/), [Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/), [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/).

## System Translation and Relative Dynamics

When stitching two different CR3BP systems (such as the Sun-Earth system and the Earth-Moon system), a transformation relation between the synodic frames of the two systems must be established; this is called three-body system translation. The core is to project a state vector (position, velocity) in one CR3BP into the synodic frame of another CR3BP while keeping its absolute value in the inertial frame unchanged. The coordinate origin is translated from the Sun-Earth barycenter to the Earth-Moon barycenter, and appropriate angular velocity corrections are applied between the synodic frames.

Relative CR3BP dynamics examines the relative motion of two spacecraft within the same primary system and is the foundation of formation flying and rendezvous missions. In the synodic frame, the relative acceleration equations contain additional Coriolis coupling terms and centrifugal force gradient effects, making the long-term evolution of relative orbits fundamentally different from Keplerian relative motion.

## Extensions and Variants

Several important extended variants of the CR3BP retain the basic framework and add complexity in specific directions:

- ER3BP (Elliptic Restricted Three-Body Problem): the primaries move on eccentric orbits, their distance varies periodically, the equations are non-autonomous, and the Jacobi integral is no longer conserved. See [ER3BP](/en/glossary/dynamics/libration-point-orbits/er3bp/).

- BCR4BP (Bicircular Restricted Four-Body Problem): a fourth body (such as the Sun) is introduced as a perturbation on top of the CR3BP. See [BCR4BP](/en/glossary/dynamics/libration-point-orbits/bcr4bp/).

- CRTBP-LT (CR3BP with Low-Thrust): a continuous low-thrust acceleration term is added to the right-hand side of the equations of motion, used for electric propulsion orbit optimization.

- SSCRTBP (Solar Sail CR3BP): a solar radiation pressure acceleration is added beyond the gravitational terms, with the solar sail orientation angle as an additional control degree of freedom.

- Perturbed CR3BP: perturbation terms such as $J_2$, solar radiation pressure, and third-body gravity are added to the equations, used as an intermediate step toward high-fidelity models.

## Related Concepts

- [Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/r3bp/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

- [ER3BP](/en/glossary/dynamics/libration-point-orbits/er3bp/)

- [BCR4BP](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)

- [Coupled Attitude-Orbit Dynamics](/en/glossary/dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics/)

- [Precession of the Line of Apsides](/en/glossary/fundamentals/apsidal-precession/)
- [Space Manifold Dynamics](/en/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
