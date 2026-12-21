---
title: Circular Orbit Boundary Conditions
description: A boundary condition setup using circular orbit positions and velocities as the start and end points of a boundary value problem, forming the basic assumption of continuous-thrust transfer analysis.
keywords: circular orbit boundary conditions, Circular Orbit Boundary Conditions, orbit, periodic orbit, Halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Circular Orbit Boundary Conditions
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Circular Orbit Boundary Conditions Explained | Term Definition
  description: A boundary condition setup using circular orbit positions and velocities as the start and end points of a boundary value problem, forming the basic assumption of continuous-thrust transfer analysis.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Circular Orbit Boundary Conditions Explained | Term Definition
  description: A boundary condition setup using circular orbit positions and velocities as the start and end points of a boundary value problem, forming the basic assumption of continuous-thrust transfer analysis.
  image: /logo.png
permalink: /en/glossary/orbits/circular-orbit-boundary-conditions/
---

# Circular Orbit Boundary Conditions

## Definition

Circular orbit boundary conditions constrain the start and end points of the boundary value problem of a continuous-thrust transfer to lie on circular orbits: the position radius equals a prescribed value, and the velocity equals the local circular speed and is perpendicular to the radius. They are the basic assumption of continuous-thrust transfer analysis \cite{thorneOptimalContinuousthrustOrbit1996}.

## Physical Mechanism and Engineering Value

The circular constraint reduces the six terminal states to a single free quantity, the phase of the spacecraft on the circular orbit. The other five follow from the radius. The boundary value problem is then well posed, and the solve iterates only on the phase, the flight time, and the control. The tangency condition also simplifies the transversality conditions: the position costate at the ends is constrained only along the radial direction, and the switching times reduce to equations in the phase angle and the transfer angle. Parameterizing by radius ratio and transfer angle yields a family of transfer solutions available for continuation and quick lookup.

In Earth-Moon transfers, the assumption corresponds to a low Earth parking orbit at one end and a target circular orbit, such as a low lunar orbit, at the other, with the transfer angle given by the phase difference of the two ends. Its limit is that it ignores the eccentricity and perturbations of the end orbits. The more eccentric the end orbits and the stronger the perturbations, the larger the error, so the solution serves as an initial guess to be corrected in a high-fidelity model.

## Related Concepts

- [Heterospace-system Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Halo Orbit Family](/en/glossary/orbits/halo-orbit/)
- Integrated Transfer-Parking-Rendezvous Orbit Design
- [Low-thrust Orbit Transfer](/en/glossary/orbits/low-thrust-orbit-transfer/)
- [Initial Periodic Orbit](/en/glossary/orbits/ipo/)
- [Control Acceleration](/en/glossary/orbits/control-acceleration/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
