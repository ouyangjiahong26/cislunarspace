---
title: Position Offset Compensation
description: Because the fourth-stage burn pushes the interceptor away from the target point, Lambert guidance leads the interceptor in advance to an offset aim point R_offset = R_T − ΔR to compensate for the position deviation produced by the burn. Here ΔR is obtained by integrating the burn time and the rocket equation.
keywords: Position Offset Compensation, Position Offset Compensation, orbital dynamics, multibody problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Position Offset Compensation
  desc: A one-stop learning resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Position Offset Compensation Explained | Term Definition
  description: Because the fourth-stage burn pushes the interceptor away from the target point, Lambert guidance leads the interceptor in advance to an offset aim point R_offset = R_T − ΔR to compensate for the position deviation produced by the burn. Here ΔR is obtained by integrating the burn time and the rocket equation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Position Offset Compensation Explained | Term Definition
  description: Because the fourth-stage burn pushes the interceptor away from the target point, Lambert guidance leads the interceptor in advance to an offset aim point R_offset = R_T − ΔR to compensate for the position deviation produced by the burn. Here ΔR is obtained by integrating the burn time and the rocket equation.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/position-offset-compensation/
---

# Position Offset Compensation

## Definition

Position offset compensation is a guidance correction. Because the fourth-stage burn pushes the interceptor away from the target point, Lambert guidance steers it in advance towards an offset aim point R_offset, which equals the target position R_T minus the expected displacement ΔR, to compensate for the position deviation produced by the burn. ΔR is obtained by integrating the burn time and the rocket equation \cite{burnsLambertGuidanceRoutine2004}.

## Physical Mechanism and Engineering Value

Lambert guidance assumes an instantaneous impulse, so the position at burnout is unchanged and only the velocity changes. A real burn lasts a finite time during which thrust and gravity both act, and at burnout the vehicle is displaced from the position assumed for an impulse. The ballistic leg that follows starts from the wrong position, and the impact or rendezvous point misses the target. The size of the displacement follows from integrating the acceleration twice over the burn, and the velocity history comes from the rocket equation, so ΔR can be computed before the burn.

Moving the aim point by ΔR in the opposite direction in advance puts the vehicle at the intended position at burnout with the velocity needed to hit the target, so the error of the following ballistic leg is cancelled. Combined with a Lambert guidance routine, the method lets an interceptor match the position and velocity of a ballistic target at burnout. The injection burn of a trans-lunar transfer and the powered descent of a lunar landing also face non-negligible burn durations, and the same aim-point offset compensates the position shift caused by a finite burn.

## Related Concepts

- Libration Point Orbit
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- Impulsive Maneuver
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lambert Guidance Routine](/en/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/)
- [Cross-product Control](/en/glossary/dynamics/foundations/cross-product-control/)
- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
