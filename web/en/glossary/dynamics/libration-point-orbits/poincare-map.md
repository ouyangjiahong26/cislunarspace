---
title: Poincaré Map / Poincaré Return Map
description: 'A discrete map P: Σ → Σ derived from the first return to a Poincaré section, transforming the periodic/quasi-periodic/chaotic analysis of a continuous flow into a discrete dynamics problem. Covers the dimension and fixed-point stability of the map in planar and spatial CR3BP, glyph visualization of higher-dimensional maps, specialized maps such as the periapse map and the Tisserand–Poincaré map, and their applications to heteroclinic/homoclinic connections and transfer design.'
keywords: Poincaré map, Poincaré map, Poincaré Map, First Return Map, periapse map, periapse map, Tisserand-Poincaré graph, fixed point, monodromy matrix, heteroclinic, homoclinic
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Poincaré Map / Poincaré Return Map
  desc: 'A discrete map P: Σ → Σ derived from the first return to a Poincaré section. Turns periodic/quasi-periodic/chaotic analysis of continuous flows into discrete dynamics problems.'
  image: /logo.png
og:
  title: Poincaré Map Explained | Term Definition
  description: 'A discrete map P: Σ → Σ derived from the first return to a Poincaré section, transforming periodic/quasi-periodic/chaotic analysis of a continuous flow into discrete dynamics problems. Covers the dimension and fixed-point stability of the map in planar and spatial CR3BP, glyph visualization of higher-dimensional maps, specialized maps such as the periapse map and the Tisserand–Poincaré map, and their applications to heteroclinic/homoclinic connections and transfer design.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Poincaré Map Explained | Term Definition
  description: 'A discrete map P: Σ → Σ derived from the first return to a Poincaré section, transforming periodic/quasi-periodic/chaotic analysis of a continuous flow into discrete dynamics problems. Covers the dimension and fixed-point stability of the map in planar and spatial CR3BP, glyph visualization of higher-dimensional maps, specialized maps such as the periapse map and the Tisserand–Poincaré map, and their applications to heteroclinic/homoclinic connections and transfer design.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/poincare-map/
related:
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
---

# Poincaré Map / Poincaré Return Map

## Definition

The Poincaré map (also called the first return map) is the discrete map $P:\Sigma\to\Sigma$ derived from the first return to a [Poincaré section](/en/glossary/dynamics/libration-point-orbits/poincare-section/) $\Sigma$: starting from $\mathbf{x}_k\in\Sigma$, integrate along the phase flow to the next state $\mathbf{x}_{k+1}$ that crosses $\Sigma$ in the prescribed direction, that is, $P(\mathbf{x}_k)=\mathbf{x}_{k+1}$. Repeated iteration of $P$ transforms the periodic/quasi-periodic/chaotic analysis of a continuous flow into a discrete dynamics problem\cite{henripoincareMethodesNouvellesMecanique1892}; see Parker and Chua 1989\cite{parkerPracticalNumericalAlgorithms1989}.

The section and the map are closely related but have different emphases:

| Concept | Emphasis | Object described |
| :--- | :--- | :--- |
| Poincaré section | Geometry | The hypersurface $\Sigma$ recording crossings |
| Poincaré map | Dynamics | The discrete map $P$ and the distribution pattern of its iterated points |

In short, the section is a cut surface, and the map is the return rule for points on that cut surface.

## Dimension and Visualization

Under the constraint of a fixed [Jacobi constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/) $C$, the section reduces the flow dimension by 1, and the map acts on $N-2$-dimensional states\cite{haapalaRepresentationsHigherdimensionalPoincare2014}:

- Planar CR3BP: the map is two-dimensional, and a planar projection can fully represent the state; intersections of contour lines directly give connecting solutions.

- Spatial CR3BP: the map is four-dimensional, and a planar projection cannot fully represent it. The glyph representation attaches a vector (or vector chain) to each base point: the base point encodes position $(y,z)$, the vector encodes in-plane velocity $(\dot y,\dot z)$, and further links encode the out-of-plane components. Glyph plots make heteroclinic connections between halo orbits visually recognizable\cite{whittingtonMultibodyTrajectoryDesign2022}.

## Fixed Points and Stability

Periodic orbits correspond to fixed points (or $k$-periodic points) of the map. Stability is characterized by the eigenvalues of the linearized monodromy matrix $DP$ at the fixed point:

- Center-type fixed point: stable periodic orbit; nearby iterated points form closed loops (quasi-periodic tori).

- Saddle-type fixed point: unstable periodic orbit (such as a Lyapunov orbit); iterated points align along stable/unstable manifolds.

Iterated points forming closed curves correspond to invariant tori (quasi-periodic motion), and densely filled regions correspond to chaotic orbits. Locating periodic orbits on the map often provides initial guesses for [continuation](/en/glossary/dynamics/numerical-methods/continuation/) and multiple shooting.

## Specialized Maps

### Periapse Map

Defined on the [periapse section](/en/glossary/dynamics/libration-point-orbits/poincare-section/) $\Sigma=\{\dot\rho=0,\ddot\rho>0\}$. In planar problems, its projection onto configuration space can fully represent the state, revealing escape/capture structures near the secondary body; see Villac and Scheeres 2004 and Paskowitz and Scheeres 2006\cite{villacConceptPeriapsisHills2004}. Variants named after the central body: perigee map, perilune map, apse map; the construction is equivalent with only the reference primary differing. Perilune maps are commonly used to screen transfer orbits for lunar gravity assists + WSB capture and to analyze the perilune distribution of DRO families\cite{scottTransferCaptureDistant2010}.

### Tisserand–Poincaré Graph (T-P Graph)

A generalization of the Tisserand graph (a design tool for gravity-assist sequences based on patched-conic models) to CR3BP, proposed by Campagnola and Russell in 2010. The axes are the osculating apoapse and periapse distances (or period) relative to the primary, and contours of the Tisserand parameter $T = 3 - V_\infty^2$ are sampled step by step at a fixed Poincaré crossing point (usually the negative $x$-axis crossing). The T-P graph covers the region $T<3$ where $V_\infty$ is imaginary and the patched-conic Tisserand graph fails, and can be used for systematic design of high-altitude flyby sequences in planetary satellite systems\cite{lantoineMethodologyRobustOptimization2010,yangReviewTrajectoryDesign2023,campagnolaEndgameProblemPart2010}; see Shen et al. 2026.

## Key Application Points

- Heteroclinic / homoclinic connections: on the $x=1-\mu$ map, the intersection of the unstable manifold of one periodic orbit with the stable manifold of another periodic orbit gives an initial condition for a maneuver-free transfer. In the planar case this is contour intersection; in the spatial case, observe with glyphs and then converge by differential correction\cite{gomezDynamicsMissionDesign2001Vol2}.

- Transfer initial guess generation: compressing the high-dimensional solution space onto a two-dimensional graph allows interactive selection of transfer candidates, followed by convergence with [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) or multiple shooting.

- Long-term capture orbit search: near non-transit points (long-term capture) on the periapse map there are seeds of periodic orbits. Initial conditions are back-derived from the [mirror configuration](/en/glossary/dynamics/foundations/mirror-configuration/) and continued.

- DRO family analysis: the perilunes of DRO members exhibit regular curve structures on the map, reflecting the continuous variation of states within the family with orbital parameters, and are used for identifying lunar gravity assist insertion windows.

## Numerical Implementation Notes

A typical map in the Earth–Moon system (~1000 manifold trajectories, integrated for about 1.2 years) takes about 2–3 seconds with MATLAB + a C integrator subroutine. The Sun–Earth system at about the 100-year integration scale is similar. For long integration times, symplectic integrators should be preferred to suppress energy drift.

## Related Concepts

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Multiple Poincaré Sections](/en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Mirror Configuration](/en/glossary/dynamics/foundations/mirror-configuration/)

## References

- Paskowitz M E, Scheeres D J. Geometry of quasiperiodic orbits in the Hill problem[J]. Celestial Mechanics and Dynamical Astronomy, 2006; bibliographic details to be added
