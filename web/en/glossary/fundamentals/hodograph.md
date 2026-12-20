---
title: Hodograph
description: The curve traced in velocity space by the tip of a velocity vector after all velocity vectors of a motion at each instant are translated to a common origin; the speed at which the tip moves is the acceleration. The hodograph of a two-body conic orbit is a circle of radius μ/h, with its center offset from the origin along the periapsis velocity direction by μe/h; circular, elliptical, parabolic, and hyperbolic orbits correspond respectively to the origin lying at the center, inside the circle, on the circle, and outside the circle. The entry covers the origin of the concept introduced by Hamilton in 1846, the geometry for each eccentricity, and the use of velocity hodograph shaping in low-thrust trajectory design.
keywords: hodograph, Hodograph, velocity hodograph, velocity space, two-body orbit, Keplerian orbit, conic orbit, eccentricity, low-thrust trajectory design, Hamilton
author: 天疆说
date: 2026-11-02
lastUpdated: 2026-11-02
wechatShare:
  title: Hodograph
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Hodograph Explained | Term Definition
  description: The curve traced in velocity space by the tip of a velocity vector. The hodograph of a two-body orbit is a circle, and it serves as a design coordinate in shape-based methods for low-thrust trajectory design.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hodograph Explained | Term Definition
  description: The curve traced in velocity space by the tip of a velocity vector. The hodograph of a two-body orbit is a circle, and it serves as a design coordinate in shape-based methods for low-thrust trajectory design.
  image: /logo.png
permalink: /en/glossary/fundamentals/hodograph/
aliases:
  - hodograph
  - velocity hodograph
related:
  - ref: dynamics/optimal-control/shape-based-method
    relation: related
  - ref: dynamics/libration-point-orbits/phase-space
    relation: broader
  - ref: fundamentals/osculating-orbital-elements
    relation: related
---

# Hodograph

## Definition

The hodograph is the curve traced in velocity space over time by the tip of a motion's velocity vector after the velocity vector at every instant is translated to a common origin. The name comes from the Greek hodos (road); Hamilton introduced it in 1846 as another route for studying dynamical problems\cite{gonzalezVillanuevaCircularPathsElliptic1998}.

The hodograph is determined entirely by velocity and carries no position information. A single hodograph corresponds to a family of trajectories in configuration space that are translations of one another: integrating the velocity over time and choosing a different initial position yields one member of that family.

In an inverse-square gravitational field, the hodograph of any conic-section orbit is a circle. This property turns the variation of speed in Keplerian motion into a geometric relation in the plane\cite{gibbonsFateHamiltonsHodograph2015,gonzalezVillanuevaCircularPathsElliptic1998}.

## Relation to Acceleration

The tip of the velocity moves along the hodograph, and the speed of that motion is the acceleration itself:

$$
\frac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t} = \boldsymbol{a}.
$$

What pushes the representative point from one point on the curve to the next is the force per unit mass at that instant. On the hodograph, Newton's second law has a geometric reading: a large force makes the tip move fast; a change in force direction turns the tip. For uniform rectilinear motion, the hodograph degenerates to a fixed point.

## The Hodograph of a Two-Body Orbit Is a Circle

This is Hamilton's classic result: under inverse-square gravity, the hodograph of any conic-section orbit is a circle\cite{gibbonsFateHamiltonsHodograph2015,gonzalezVillanuevaCircularPathsElliptic1998}.

The derivation only requires expanding the velocity components. Let the central gravitational parameter be $\mu$, the specific angular momentum $h$, the eccentricity $e$, and the true anomaly $\theta$. In the orbital plane, take the periapsis direction as the $P$ axis and the direction perpendicular to it along the motion as the $Q$ axis; the radial and transverse velocity components are

$$
v_r = \frac{\mu}{h}e\sin\theta, \qquad v_\theta = \frac{\mu}{h}(1+e\cos\theta),
$$

Substituting into $\boldsymbol{v}=v_r\hat{\boldsymbol{e}}_r+v_\theta\hat{\boldsymbol{e}}_\theta$ and expanding along the $P$ and $Q$ axes gives

$$
\boldsymbol{v} = \frac{\mu}{h}\big(-\sin\theta\,\hat{\boldsymbol{e}}_P + \cos\theta\,\hat{\boldsymbol{e}}_Q\big) + \frac{\mu e}{h}\hat{\boldsymbol{e}}_Q.
$$

The tip of the first term traces, as $\theta$ varies, a circle centered at the origin with radius $\mu/h$; the second term is a constant vector independent of $\theta$. The entire hodograph is therefore a circle of radius $\mu/h$, with its center offset from the origin by $\frac{\mu e}{h}\hat{\boldsymbol{e}}_Q$. This yields three geometric facts:

- The radius is $\mu/h$, depending only on the central body and the specific angular momentum, and is independent of eccentricity.
- The center is offset from the origin of velocity space by $\mu e/h$, along $\hat{\boldsymbol{e}}_Q$, that is, along the direction of the velocity at periapsis.
- The azimuth of the tip on the circle (relative to the $P$ axis) equals $\theta+\pi/2$ and advances in step with the true anomaly; its angular rate in time is $\dot\theta = h/r^2$, fastest near periapsis, sharing the same origin as Kepler's second law.

The speed is the distance from the origin to the moving point on the circle, so the vis-viva equation acquires a geometric shape. According to the position of the origin relative to the circle, the four types of conic sections fall into exactly four cases:

- Circular orbit ($e=0$): the offset is zero, the hodograph is a circle centered at the origin, and the speed is constant.
- Elliptical orbit ($0<e<1$): the origin lies inside the circle, and the tip goes once around the circle each period. The periapsis speed $\mu(1+e)/h$ is the largest and the apoapsis speed $\mu(1-e)/h$ is the smallest; the two lie at opposite ends of the same diameter of the circle.
- Parabolic orbit ($e=1$): the circle passes exactly through the origin, and the tip approaches the origin with time, corresponding to the speed tending to zero at infinity.
- Hyperbolic orbit ($e>1$): the origin lies outside the circle, and the tip traverses only an arc with endpoints $\theta=\pm\theta_\infty$ ($\cos\theta_\infty=-1/e$); the distance from an arc endpoint to the origin gives the hyperbolic excess speed $v_\infty=\frac{\mu}{h}\sqrt{e^2-1}$.

Under multi-body gravity (such as the CR3BP), these closed properties do not hold and the hodograph is generally no longer a circle; the two-body result serves only as a qualitative reference.

## Use in Low-Thrust Trajectory Design

The velocity hodograph shaping method treats the hodograph as design coordinates: instead of guessing the geometric shape of the orbit first, it directly constructs shape functions for the components of the velocity vector that satisfy the boundary conditions. Gondelach and Noomen write each velocity component as a sum of analytically integrable basis functions, providing one scheme in each of two independent variables, time and polar angle. Integrating the basis functions gives position; the boundary conditions required by departure and rendezvous can be satisfied directly without iteration, and the remaining free parameters are used to search for the minimum-delta-v solution\cite{gondelachHodographicShapingMethodLowThrust2015}.

For the genealogy of this family of methods (its relation to exponential sinusoids and inverse polynomials, its feasibility conditions, and its place in global search), see the [Shape-Based Method and Velocity Hodograph](/en/glossary/dynamics/optimal-control/shape-based-method/) entry; this entry only fills in the object itself that the other entry lacks.

## Distinction from Neighboring Concepts

Phase space. Phase space uses position and momentum (or velocity) as coordinates, and a trajectory is a curve evolving over time. The hodograph takes only the velocity components of that trajectory and draws them as a curve after translating the velocity vectors at every instant to a common origin; it therefore discards position in exchange for a low-dimensional plot from which acceleration and speed can be read directly.

Trajectory. A trajectory is drawn in configuration space, whereas a hodograph is drawn in velocity space. A trajectory uniquely determines its hodograph, but not conversely: the same hodograph corresponds to a family of translated trajectories.

## Related Concepts

- [Shape-Based Method and Velocity Hodograph](/en/glossary/dynamics/optimal-control/shape-based-method/)
- [Phase Space & Phase Space Conduit](/en/glossary/dynamics/libration-point-orbits/phase-space/)
- [Osculating Orbital Elements](/en/glossary/fundamentals/osculating-orbital-elements/)
