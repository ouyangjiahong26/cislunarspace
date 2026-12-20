---
title: Mirror Configuration
description: "A state in the circular restricted three-body problem that is symmetric about a symmetry plane: the position lies in the symmetry plane and the velocity is perpendicular to that plane, remaining invariant under the combined transformation of reflection about the plane and time reversal. Integrating half a period from a mirror configuration encounters a mirror configuration again; the two trajectory segments are mirror images of each other and join into a symmetric periodic orbit, providing initial values for computing periodic solutions such as halo orbits and for reverse-engineering seeds of long-term capture orbits."
keywords: Mirror Configuration, symmetric periodic orbit, perpendicular crossing, mirror symmetry, CR3BP, periodic orbit
author: 天疆说
date: 2026-10-28
lastUpdated: 2026-10-28
wechatShare:
  title: Mirror Configuration
  desc: "A state whose position lies in the symmetry plane and whose velocity is perpendicular to it; two such states half a period apart join into a symmetric periodic orbit."
  image: /logo.png
og:
  title: Mirror Configuration Explained | Term Definition
  description: "A state whose position lies in the symmetry plane and whose velocity is perpendicular to it, invariant under the combined reflection and time-reversal transformation, used to construct symmetric periodic orbits."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Mirror Configuration Explained | Term Definition
  description: "A state whose position lies in the symmetry plane and whose velocity is perpendicular to it, invariant under the combined reflection and time-reversal transformation, used to construct symmetric periodic orbits."
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/mirror-configuration/
aliases:
  - mirror configuration
related:
  - ref: dynamics/foundations/theorem-of-image-trajectories
    relation: related
  - ref: orbits/orthogonal-plane-crossing-condition
    relation: related
  - ref: orbits/halo-orbit
    relation: related
  - ref: orbits/lyapunov-orbit
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-map
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: dynamics/numerical-methods/continuation
    relation: related
---

# Mirror Configuration

## Definition

A mirror configuration is a state in the circular restricted three-body problem that is symmetric about a symmetry plane: the position lies in the symmetry plane and the velocity is perpendicular to that plane. Taking the x-z plane of the Earth-Moon rotating frame as the symmetry plane, the position satisfies y=0, the x and z components of the velocity are zero, and only the y component remains. The position is in the plane and the velocity is along the plane normal, so the two are naturally perpendicular; thus the dot product of position and velocity being zero is a corollary of this definition, not the definition itself\cite{szebehelyTheoryOrbitRestricted1967}.

This definition comes from the symmetry of the equations of motion. The CR3BP equations are invariant under the combined transformation of reflection about the x-z plane and time reversal, and a mirror configuration is a point where the state remains unchanged under this transformation. Reflection maps the position back to itself; the combination of reflection and time reversal only flips the sign of the in-plane components of the velocity. At a mirror configuration these components are all zero, the state remains unchanged, and the trajectory passing through that point joins its own mirror image, which is the origin of the term "mirror"\cite{szebehelyTheoryOrbitRestricted1967}.

The position being perpendicular to the velocity is only a necessary condition for a mirror configuration. It is equivalent to the distance from the origin of the rotating frame taking an extremum; states satisfying it can occur anywhere in phase space and do not necessarily lie in the symmetry plane. Perpendicularity of position and velocity alone cannot establish a periodic solution.

## Symmetry and Construction of Periodic Orbits

The combined transformation written in full is

$$
(x,y,z,\dot x,\dot y,\dot z,t)\mapsto(x,-y,z,-\dot x,\dot y,-\dot z,-t).
$$

A mirror configuration divides a trajectory into two segments that are mirror images of each other. Integrating along the phase flow from a mirror configuration, if the trajectory perpendicularly crosses the same plane again at time $T/2$, then the second segment is the mirror image of the first about the x-z plane, and the two segments join end to end to form a symmetric periodic orbit with period $T$\cite{mieleTheoremImageTrajectories1961,gomezDynamicsMissionDesign2001Vol1}. For a symmetric orbit passing through only two mirror configurations, the two crossing points are generally not at the same position; each is individually invariant under the combined transformation. What are mirror images of each other are the two trajectory segments, not the two endpoint states.

In numerical solution, the unknowns are the state components in the symmetry plane and the half-period. Taking the x-z plane as an example, the initial state has the form $(x_0,0,z_0,0,\dot y_0,0)$, and the shooting conditions require that $y=0$, $\dot x=0$, and $\dot z=0$ again after integrating for $T/2$. Fixing one family parameter, such as the out-of-plane amplitude $z_0$ or the Jacobi constant, makes the number of conditions equal to the number of unknowns, and the solution is obtained by [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) or multiple shooting. The resulting orbit is symmetric about the x-z plane and has period $T$.

The [halo orbit](/en/glossary/orbits/halo-orbit/) is the most direct example. A single halo orbit is symmetric about the x-z plane and crosses that plane perpendicularly twice per revolution; both crossing points are mirror configurations, separated by half a period\cite{gomezDynamicsMissionDesign2001Vol1}. Planar Lyapunov orbits and DROs also each have two mirror configurations; they lie at x-axis crossing points, where $y=z=0$ and $\dot x=\dot z=0$.

## Differences from Adjacent Concepts

### From the Theorem of Image Trajectories

The [Theorem of Image Trajectories](/en/glossary/dynamics/foundations/theorem-of-image-trajectories/) asserts that the mirror trajectory obtained from a feasible trajectory by time reflection and sign transformation is also feasible\cite{mieleTheoremImageTrajectories1961}. The theorem concerns the feasibility of an entire trajectory, whereas a mirror configuration concerns a single state on a trajectory where it joins its mirror image. The two work together: the theorem guarantees that the mirror segment is a solution, and the mirror configuration supplies the connection condition for joining the two segments into a periodic orbit.

### From the Orthogonal Plane-Crossing Condition

The [Orthogonal Plane-Crossing Condition](/en/glossary/orbits/orthogonal-plane-crossing-condition/) is a periodicity constraint in halo orbit design, requiring the orbit to cross the x-z plane orthogonally at both $t=0$ and $t=T/2$. A mirror configuration is the state at each crossing. The former is a design condition, the latter a state concept. When writing entries or papers, do not use the condition name to refer to the state, nor the state name to refer to the condition.

### From Position-Velocity Perpendicularity

At a crossing point of the x-z plane, the dot product of position and velocity being zero holds automatically, but the converse does not. Points where the distance from the origin takes an extremum all satisfy the perpendicularity condition; they are not necessarily in the symmetry plane and do not necessarily appear in pairs half a period apart. Treating perpendicularity as the definition of a mirror configuration would misclassify many asymmetric states as periodic-orbit candidates.

### From the North-South Mirror of Halo Families

A single halo orbit is symmetric about the x-z plane; this is the symmetry on which the mirror configuration relies. The northern and southern families are mirror images of each other about the xy plane; this is a relation between families, not a mirror configuration on the same orbit. The two symmetries involve different planes, and mixing them up misstates the north-south family relation as a property of a single orbit.

## Use in Periodic Solution Studies

Howell and Campbell 1999 used the L1 and L2 halo families as baselines, identified other three-dimensional periodic families that bifurcate from or intersect the halo families, and numerically computed orbits in them\cite{howellThreeDimensionalPeriodic1999}. Writing closure conditions with mirror configurations reduces the periodic orbit problem to shooting in the symmetry plane\cite{gomezDynamicsMissionDesign2001Vol1}.

Long-term capture orbit searches use the same geometry. On the [Poincaré map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)'s periapsis map, initial values for periodic orbit seeds near non-transit points can be reverse-engineered from mirror configurations and then obtained through [continuation](/en/glossary/dynamics/numerical-methods/continuation/).

## Related Concepts

- [Theorem of Image Trajectories](/en/glossary/dynamics/foundations/theorem-of-image-trajectories/)
- [Orthogonal Plane-Crossing Condition](/en/glossary/orbits/orthogonal-plane-crossing-condition/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)
- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
