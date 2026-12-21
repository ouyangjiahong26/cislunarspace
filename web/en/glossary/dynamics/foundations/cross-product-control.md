---
title: Cross-product Control
description: A guidance and control technique that aligns the velocity-to-be-gained vector with its own derivative and uses the cross-product signal as an autopilot rate signal, used in the Q-system to drive the velocity-to-be-gained toward zero.
keywords: cross-product control, Cross-product Control, orbital mechanics, attitude control, relative motion
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Cross-product Control
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Cross-product Control Explained | Term Definition
  description: A guidance and control technique that aligns the velocity-to-be-gained vector with its own derivative and uses the cross-product signal as an autopilot rate signal, used in the Q-system to drive the velocity-to-be-gained toward zero.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cross-product Control Explained | Term Definition
  description: A guidance and control technique that aligns the velocity-to-be-gained vector with its own derivative and uses the cross-product signal as an autopilot rate signal, used in the Q-system to drive the velocity-to-be-gained toward zero.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/cross-product-control/
---

# Cross-product Control

## Definition

Cross-product control is a guidance technique that keeps the velocity-to-be-gained vector collinear with its own derivative and uses the cross product of the two as the autopilot rate signal. In the Q-guidance system it drives the velocity to be gained towards zero \cite{battinIntroductionMathematicsMethods1999}.

## Physical Mechanism and Engineering Value

The velocity to be gained is the difference between the current velocity and the velocity required to reach the target. Q-guidance uses the Q matrix to describe how the required velocity changes with time, so the velocity to be gained obeys a linear differential equation. If the thrust always points along the velocity to be gained, that vector shrinks linearly to zero along a fixed direction, which is the origin of the linear tangent law. The Q matrix, however, keeps rotating the velocity to be gained away from its original direction, and the magnitude of the cross product measures exactly this deviation. Feeding it back to the attitude loop as a rate command makes the thrust axis follow the velocity to be gained and keeps the vector collinear with its derivative.

A Lambert guidance routine takes the position and velocity of a ballistic target as terminal conditions so that the vehicle matches them at burnout \cite{burnsLambertGuidanceRoutine2004}, and cross-product control keeps the thrust axis aligned with the velocity to be gained during the burn. The injection burn of a trans-lunar transfer and the braking burn of a lunar landing are high-thrust, long-duration maneuvers. Cross-product control reduces the direction error accumulated during the burn and limits the position offset at burnout, and together with an offset aim point it brings landing or injection accuracy to the level a mission requires.

## Related Concepts

- Retrograde Motion
- [Absolute Phase Bias](/en/glossary/dynamics/libration-point-orbits/phase-deviation/)
- Relative Attitude Quaternion
- Radial-Tangential-Normal Coordinate System (RTN)
- [Lambert Guidance Routine](/en/glossary/dynamics/relative-guidance-control/lambert-guidance-routine/)
- [Position Offset Compensation](/en/glossary/dynamics/foundations/position-offset-compensation/)
