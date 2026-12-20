---
title: Elliptic Restricted Three-Body Problem (ER3BP)
description: 'An elliptic-orbit generalization of the CR3BP: the two primaries move around their common barycenter along elliptic orbits, the distance between them varies periodically, and the system loses autonomy and the Jacobi integral. Covers the time-varying synodic frame, pulsating normalization, stability analysis of periodic orbits using Floquet theory, and the relationship with the CR3BP in the $e \to 0$ limit.'
keywords: Elliptic Restricted Three-Body Problem, ER3BP, elliptic three-body problem, Elliptic Restricted Three-Body Problem, elliptic-type restricted three-body problem, Floquet theory, non-autonomous system, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Elliptic Restricted Three-Body Problem (ER3BP) Explained
  desc: 'Elliptic generalization of the CR3BP: how autonomy and conserved quantities are lost when the primaries move along elliptic orbits.'
  image: /logo.png
og:
  title: Elliptic Restricted Three-Body Problem (ER3BP) Explained | Cislunar Dynamics
  description: 'Elliptic-orbit generalization of the CR3BP: elliptic primary orbits make the system non-autonomous and remove the Jacobi integral; discusses pulsating normalization, the time-varying synodic frame, and Floquet stability analysis.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Elliptic Restricted Three-Body Problem (ER3BP) Explained | Cislunar Dynamics
  description: 'Elliptic-orbit generalization of the CR3BP: elliptic primary orbits make the system non-autonomous and remove the Jacobi integral; discusses pulsating normalization, the time-varying synodic frame, and Floquet stability analysis.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/er3bp/
related:
  - ref: dynamics/libration-point-orbits/r3bp
    relation: broader
---

# Elliptic Restricted Three-Body Problem (ER3BP)

## Definition

The Elliptic Restricted Three-Body Problem (Elliptic Restricted Three-Body Problem, ER3BP or ERTBP) is the natural generalization of the [CR3BP](/en/glossary/dynamics/libration-point-orbits/cr3bp/) to elliptic orbits. The two primaries no longer move in uniform circular motion; instead, they move along Keplerian elliptic orbits about their common barycenter (with eccentricity $e \in [0,1)$), while the remaining restricted assumptions are unchanged.

This seemingly minor change makes the problem fundamentally different from the CR3BP in mathematical character\cite{szebehelyTheoryOrbitRestricted1967,brouckeStabilityPeriodicOrbits1969}:

- The distance $r_{12}$ between the two primaries is no longer constant but a periodic function of their true anomaly $f$: $r_{12}(f) = a(1-e^2)/(1+e\cos f)$, where $a$ is the semimajor axis.

- The system is no longer autonomous: the equations of motion explicitly contain time (or, equivalently, the true anomaly $f$), and the positions of the primaries vary periodically with time.

- The Jacobi integral no longer exists: energy is not conserved in a time-varying system, and a spacecraft can change its mechanical energy without consuming propellant.

When the eccentricity of the Sun-Moon, Sun-Earth, or Earth-Moon system is non-negligible (for example, the Moon's orbital eccentricity is about $0.0549$), the ER3BP approximates real dynamics better than the CR3BP; however, the loss of autonomy and conserved quantities makes analysis significantly more difficult\cite{szebehelyTheoryOrbitRestricted1967}.

## Pulsating Rotating Coordinate System

To keep the primaries stationary in the new reference frame, the ER3BP usually adopts a pulsating rotating coordinate system (pulsating synodic frame or dimensionless pulsating coordinate system). Unlike the constant synodic frame of the CR3BP, the distance and time units of the ER3BP pulsate and scale in real time with the primary separation $r_{12}(f)$: $\tilde{x} = x / r_{12}(f)$, using the true anomaly $f$ (or time $t$) as the independent variable\cite{szebehelyTheoryOrbitRestricted1967,gomezDynamicsMissionDesign2001Vol3}.

In this frame, the normalized equations of motion take the following form:

$$
\begin{cases}
\tilde{x}'' - 2\tilde{y}' = \dfrac{1}{1+e\cos f} \dfrac{\partial \tilde{\Omega}}{\partial \tilde{x}} \\[1em]
\tilde{y}'' + 2\tilde{x}' = \dfrac{1}{1+e\cos f} \dfrac{\partial \tilde{\Omega}}{\partial \tilde{y}} \\[1em]
\tilde{z}'' + \tilde{z} = \dfrac{1}{1+e\cos f} \dfrac{\partial \tilde{\Omega}}{\partial \tilde{z}}
\end{cases}
$$

where $(') $ denotes the derivative with respect to $f$, and $\tilde{\Omega}$ has the same form as the CR3BP effective potential $\Omega$; compared with the CR3BP equations, there is an additional time-varying factor involving $e$ and $f$ and an extra $\tilde{z}$ term.

## Floquet Theory and Stability of Periodic Orbits

A periodic orbit in the ER3BP must be a periodic solution with the system period $T=2\pi$ (in the $f$ domain). Because the system explicitly contains $f$ (non-autonomous), stability analysis cannot use the eigenvalue method of the CR3BP and must instead rely on Floquet theory\cite{gomezDynamicsMissionDesign2001b}.

Take the base state $\mathbf{x}_0(f)$ of the periodic orbit and linearize the dynamics with respect to $f$ along it to obtain a linear system with periodic coefficients:

$$\delta \mathbf{x}'(f) = \mathbf{A}(f)\,\delta \mathbf{x}(f), \quad \mathbf{A}(f+2\pi) = \mathbf{A}(f)$$

Integrating over one full period yields the monodromy matrix $\mathbf{M}$: $\delta \mathbf{x}(2\pi) = \mathbf{M}\,\delta \mathbf{x}(0)$. The eigenvalues of $\mathbf{M}$ are the Floquet multipliers, and the stability criterion is that the modulus of every multiplier is $\le 1$. Unlike the constant Jacobian matrix of the CR3BP, $\mathbf{A}(f)$ in the ER3BP varies periodically with $f$ and must be integrated numerically over the entire period. See [Floquet Multipliers](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/) and [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/).

## Relationship with the CR3BP

- Limiting case: as $e \to 0$, $r_{12}$ degenerates to a constant, the time-varying factor $1/(1+e\cos f) \to 1$, the pulsating frame degenerates to the ordinary synodic frame of the CR3BP, and the Floquet multipliers approach the eigenvalues of the constant Jacobian matrix.

- Planar and spatial ER3BP: the Planar Elliptic Restricted Three-Body Problem (PER3BP) constrains motion to the orbital plane, and its analysis mainly uses Poincaré maps on $f$ sections. The spatial ER3BP retains all three-dimensional degrees of freedom, and its families of periodic orbits are more complex.

- Resonance effects: at certain eccentricities, ER3BP periodic orbits may deviate significantly from or bifurcate relative to CR3BP orbit families, an effect that long-duration missions must consider\cite{campagnolaNewTechniquesAstrodynamics2010}.

## Related Concepts

- [CR3BP](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [BCR4BP](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Floquet Multipliers](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)

## References

- Broucke, 1969, *Periodic Orbits in the Elliptic Restricted Three-Body Problem*, Jet Propulsion Laboratory, California Institute of Technology; an early systematic study of periodic orbits in the ER3BP.
