---
title: Poincaré Section / Surface of Section
description: A low-dimensional submanifold in the phase space of a continuous dynamical system used for dimension reduction and visualization. Combined with energy integrals such as the Jacobi constant, it can reduce the effective dimension of conservative systems such as CR3BP by 2. Covers constructions including position hyperplanes ($y=0$, $x=1-\mu$), event-based sections (periapse $\dot\rho=0, \ddot\rho>0$), and pseudo-arclength hyperplanes; explains the $m$-point cycle of $m{:}n$ resonant orbits on the periapse section, and uses transversality to explain why fixed-coordinate sections show breaks in manifold plots. Applied to identifying libration-point orbit families, screening transfer initial guesses, and constructing space-based situational awareness search surfaces.
keywords: Poincaré section, Poincaré Section, Surface of Section, SOS, phase space dimension reduction, Jacobi constant, periapse section, libration point orbit, invariant manifold, Poincaré search map, space-based situational awareness, resonant orbit, transversality, cislunar space
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: Poincaré Section / Surface of Section
  desc: A low-dimensional submanifold of the phase space of a continuous dynamical system. Combined with the Jacobi constant, it reduces dimension by 2; resonant orbits appear as multi-point cycles on the section.
  image: /logo.png
og:
  title: Poincaré Section Explained | Term Definition
  description: A low-dimensional submanifold in the phase space of a continuous dynamical system used for dimension reduction and visualization. Combined with energy integrals such as the Jacobi constant, it can reduce the effective dimension of conservative systems such as CR3BP by 2. Covers position hyperplanes, event-based sections, and pseudo-arclength hyperplanes; explains the $m$-point cycle of $m{:}n$ resonant orbits on the periapse section, and uses transversality to explain why fixed-coordinate sections show breaks in manifold plots. Applied to identifying libration-point orbit families, screening transfer initial guesses, and constructing space-based situational awareness search surfaces.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Poincaré Section Explained | Term Definition
  description: A low-dimensional submanifold in the phase space of a continuous dynamical system used for dimension reduction and visualization. Combined with energy integrals such as the Jacobi constant, it can reduce the effective dimension of conservative systems such as CR3BP by 2. Covers position hyperplanes, event-based sections, and pseudo-arclength hyperplanes; explains the $m$-point cycle of $m{:}n$ resonant orbits on the periapse section, and uses transversality to explain why fixed-coordinate sections show breaks in manifold plots. Applied to identifying libration-point orbit families, screening transfer initial guesses, and constructing space-based situational awareness search surfaces.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/poincare-section/
aliases:
  - Poincaré 截面
  - Poincare 截面
  - perigee Poincaré section
  - perigee Poincare section
  - perigee section
  - 近地点截面
  - 近地点庞加莱截面
related:
  - ref: observation/space-threat-assessment
    relation: related
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
---

# Poincaré Section / Surface of Section

## Definition

A Poincaré section (also called a surface of section, SOS) is a low-dimensional submanifold $\Sigma$ in phase space used to reduce the orbits of a continuous dynamical system to discrete point sequences. Classical definition: for an autonomous flow $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x})$, $\mathbf{x}\in\mathbb{R}^N$, take an $N-1$ dimensional hypersurface $\Sigma$ and record the intersection points each time the orbit crosses $\Sigma$ in the same direction (one-sided section). The set of these intersection points is the Poincaré section plot. When the system has an energy integral (such as the CR3BP [Jacobi constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) $C$), the phase flow is constrained to an energy surface, and combined with the section the total dimension reduction is 2: the CR3BP planar problem reduces to two dimensions and the spatial problem to four\cite{henripoincareMethodesNouvellesMecanique1892,henonNumericalExplorationRestricted1969,haapalaRepresentationsHigherdimensionalPoincare2014}.

The section is only the cut surface; the accompanying first return map $P:\Sigma\to\Sigma$ is the [Poincaré map](/en/glossary/dynamics/libration-point-orbits/poincare-map/). The two are often conflated in the literature, but strictly distinguishing the section (a geometric object) from the map (a discrete dynamical system) helps clarify the concepts.

## Three Major Classes of Section Construction

### 1. Position Hyperplane Sections

The most commonly used class, with $\Sigma$ taken as a plane where one coordinate equals a constant. Typical choices in the CR3BP synodic frame:

- $y=0$ section: records the state as the orbit crosses the line connecting the primaries, often with $\dot{y}>0$ or $\dot{y}<0$ to take a single side and avoid double-counting the same periodic orbit on the section. Suitable for displaying the $x$-$\dot{x}$ phase plane.

- $x=1-\mu$ section (the $x$ position of the secondary $P_2$): the de facto standard for studying $L_1$/$L_2$ manifold stitching and transfers near libration points in the Earth–Moon or Sun–Earth system\cite{gomezDynamicsMissionDesign2001Vol2}.

- $x=x_{L_i}$ section: taken at the position of a libration point, used to study transit/non-transit orbits crossing the libration-point gateway; see Koon et al. 2000.

The premise of a fixed-coordinate section is that the phase flow crosses the plane transversely. A plane with fixed $x$ or $y$ is massively tangent to the unstable manifolds of $m{:}n$ resonant orbits; intersection points at tangencies do not satisfy the transversality condition, and the manifold breaks into disconnected curve segments on the section plot\cite{kumarCislunarResonantTransport2026}. The breaks come from the relative geometry of the section and the manifold, not from interpolation error, and denser sampling cannot eliminate them. The criterion for choosing a section is therefore transversality and crossability; convenience of coordinate writing cannot substitute for a transversality check.

### 2. Event-Based Sections

Defined by an event condition (rather than a fixed coordinate plane). The most important is the periapse surface of section; see Villac and Scheeres 2004 and Paskowitz and Scheeres 2006:

$$\Sigma = \{\mathbf{x}\mid \dot{\rho}=0,\ \ddot{\rho}>0\},\qquad \rho=\sqrt{(x-x_{P_i})^2+y^2+z^2}$$

That is, the probe's distance to the specified primary $P_i$ takes a minimum ($\dot{\rho}=0$) and the radial acceleration points outward ($\ddot{\rho}>0$, ensuring it is a periapse rather than an apoapse). The physical advantage of the periapse section: the velocity at the crossing point is naturally tangential, making it the minimum-energy baseline for impulsive maneuvers and lunar gravity assist window analysis. The corresponding apoapse section takes $\ddot{\rho}<0$. Haapala and Howell generalized it to the spatial problem to classify transit orbits and identify lunar long-term capture orbit families\cite{villacConceptPeriapsisHills2004}.

Common naming variants in Earth–Moon, Sun–Earth, and planetary-satellite system engineering: perigee section (relative to Earth, also written perigee Poincaré section), perilune section (relative to the Moon), periapsis section (relative to any primary), apogee section. These are merely periapse/apoapse sections with different central bodies; the construction is equivalent.

The perigee section used by Kumar et al. is defined by the geocentric osculating mean anomaly $\ell=0$, which agrees with the event section defined by $\dot\rho=0$ in the two-body limit. Mean anomaly increases monotonically with time, and orbits are usually not tangent to the section, so transversality is markedly better than for a fixed $x$ or $y$ plane; it is therefore suitable for plotting unstable manifolds and heteroclinic connections of resonant orbits\cite{kumarCislunarResonantTransport2026}. The cost is that the section is no longer a Cartesian coordinate plane; coordinates within the section must be chosen separately, for example synodic-frame perigee longitude $g$ and semimajor axis $a$, which do not correspond point by point to the $x$-$\dot{x}$ plot. In the near-Moon region, Earth's gravity no longer dominates, and geocentric osculating true anomaly and mean anomaly may reverse direction; section transversality also degrades in this region.

### 3. Pseudo-Arclength Hyperplane Section

The pseudo-arclength hyperplane mitigates tangency problems with an adaptive normal:

$$\Sigma = \{\mathbf{x}\mid (\mathbf{x}-\mathbf{x}_0)\cdot\mathbf{n}=0\}$$

The normal $\mathbf{n}$ is not fixed to a coordinate axis but is selected adaptively along the reference orbit, making each crossing close to normal and reducing interpolation error. It is commonly used for high-dimensional section representations of four-dimensional manifolds.

## One-Sided vs. Two-Sided, and Section Direction

When recording crossings, a direction is usually specified (such as $\dot{x}>0$), called a one-sided section, which avoids a periodic orbit producing two symmetric isolated points on the section. On a one-sided section, a periodic orbit that crosses the section only once per period corresponds to an isolated discrete point. Quasi-periodic orbits correspond to closed curves (torus intersections). Chaotic orbits correspond to densely scattered point-filled regions\cite{arnoldMathematicalMethodsClassical1989,wigginsIntroductionAppliedNonlinear2003}.

With the convention that the number of spacecraft revolutions comes first, $m{:}n$ resonant orbits do not satisfy the premise of crossing once per period. Such orbits pass perigee $m$ times in one resonance period. Gupta took 3:4 resonant orbits as an example: the 3 loops in the synodic frame correspond to 3 perigee passages\cite{guptaFindingOrderChaos2020}. Thus they leave $m$ intersection points on the perigee section, and these $m$ points are not fixed points of the Poincaré map but points on the same $m$-th-iterate periodic orbit. They satisfy

$$P(X^{(k)})=X^{(k+1\bmod m)},\qquad P^m(X^{(k)})=X^{(k)},\qquad k=0,1,\dots,m-1$$

where $P$ is the Poincaré map of the perigee section. The cislunar 3:1 and 2:1 resonance families appear as cycles of 3 points and 2 points, respectively, on the perigee section\cite{kumarCislunarResonantTransport2026}. Treating each intersection point as a separate fixed point would double-count the same orbit as $m$ orbits. Stability must be determined from the linearization of $P^m$ at that point, not from a single application of $P$.

## Key Numerical Implementation Points

- Integrator accuracy: long integrations require high-order Runge-Kutta (such as DOP853, absolute/relative tolerance $10^{-14}$) or symplectic integrators to avoid energy drift contaminating the section plot.

- Event detection: use root solving (such as the Brent method) to lock onto $\Sigma$ crossing times precisely, then interpolate to obtain the crossing state. Coarse step scanning introduces systematic error.

- Grid scanning method: lay a uniform grid on $\Sigma$, integrate point by point, and classify by crossing behavior (crossing $L_1$/$L_2$ boundaries, long-term capture, etc.); this is a common method for systematically finding ballistic capture solutions and transfer initial guesses.

- Energy overlay: overlaying contours of different Jacobi constants on sections such as $\theta_3=\pi/2$ shows a map of all orbit families in one figure\cite{qiaoOrbitalParameterCharacterization2025}.

## Key Application Points

- Identification of libration-point orbit families: on the $\theta_2=0$ or $\theta_3=\pi/2$ sections in center-manifold coordinates, orbit families such as Lyapunov, vertical Lyapunov, Lissajous, quasi-Halo, and Halo (north/south) show distinctly different geometric features. Conclusions such as Halo originating from a Lyapunov bifurcation and the symmetry of north/south Halo families can be read from the section plot.

- Manifold stitching and transfer initial guesses: comparing intersections of the $L_1$ unstable manifold and the $L_2$ stable manifold on the $x=1-\mu$ section identifies initial guesses for [heteroclinic/homoclinic connections](/en/glossary/dynamics/libration-point-orbits/poincare-map/).

- Capture and escape analysis: the boundary between transit and non-transit points on the periapse section is characterized by the invariant manifold tubes of Lyapunov orbits\cite{conleyLowEnergyTransit1968}; see Koon et al. 2000\cite{koonHeteroclinicConnectionsPeriodic2000}.

- Orbit identification and cataloging: projecting observation states onto the section map allows identification of the orbit family of an unknown spacecraft as if looking it up in a dictionary, bypassing the difficulty of direct numerical integration in chaotic environments.

- Situational awareness search surface: placing a Poincaré search map (PSM) at high-flux positions where trajectories such as libration-point orbits converge, using the set of crossing points to represent all possible trajectories and reducing a volume search to a surface search\cite{wrightApplicationsPoincareSearch2024}. The BAE Space Mission Systems AMOS 2024 work placed a surface between Earth and the Moon near $L_1$ at 7.97 to 8.15 times the GEO radius, capturing crossing points of three types—direct transfers, low-energy manifolds, and periodic orbits—and a 9-satellite configuration covered 90% of all crossing points within 0.35 hours on the most favorable observation day; the capacity (actually observable fraction) of all crossing points peaked at 96.07%, the Hohmann-type direct transfer capacity peaked at 100%, and its worst observation day still achieved 99.39%. That work's periodic family list includes [DRO](/en/glossary/orbits/distant-retrograde-orbit-dro/) as an entire lunar-retrograde family with periods of 0.15 to 28 days, including small-scale members near the Moon, broader than the definition given in this site's entry based on the distant scale. However, when generating manifold tubes from periodic families, DRO and the Southern Dragonfly family were excluded because they could not generate well-formed manifold tubes, leaving only the other periodic families.

## Related Concepts

- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)

- [Multiple Poincaré Sections](/en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Central Manifold](/en/glossary/dynamics/libration-point-orbits/center-manifold/)

- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
- [Quasi-Periodic Distant Retrograde Orbit (QPDRO)](/en/glossary/orbits/quasi-periodic-dro/)
- [Space Threat Assessment](/en/glossary/observation/space-threat-assessment/)

- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)

## References

- Paskowitz M E, Scheeres D J. Geometry of quasiperiodic orbits in the Hill problem[J]. Celestial Mechanics and Dynamical Astronomy, 2006; bibliographic details to be added
