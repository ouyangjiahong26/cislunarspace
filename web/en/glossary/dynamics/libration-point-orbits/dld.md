---
title: DRO-Lyapunov-DRO Transition Phasing (DLD)
description: A strategy that uses the natural period difference between tangent Lyapunov orbits in three-body dynamics to achieve low-energy phasing maneuvers for DRO satellites.
keywords: DLD, phasing strategy, DRO, Lyapunov orbit, orbital maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: DRO Indirect Phasing Strategy
  desc: A low-consumption phase adjustment method for DROs combined with Lyapunov transition orbits.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/dld/
---

# DRO-Lyapunov-DRO Transition Phasing (DLD)

## Definition

An indirect phasing method in which a spacecraft in a distant retrograde orbit (DRO) applies a small tangential thrust impulse to enter a tangent Lyapunov libration-point periodic orbit, uses the natural period difference between the two orbit types to accumulate a phase angle difference, and after several revolutions applies another tangential impulse to return to the target DRO position\cite{ZhaoMingXuDiYueYuanJuChiNiXingGuiDaoMaiChongDiaoXiangFangFa2024}.

## Physical Mechanism and Engineering Value

Directly modulating a single DRO orbit by accelerating or decelerating in the same orbit requires changing the orbital semimajor axis and consumes a relatively large velocity increment. Because a DRO and the surrounding Lyapunov orbits have natural geometric tangent points in phase space, the DLD method uses the orbital period difference between different energy levels to accumulate drift time; the total velocity increment is only the sum of the two tangent maneuver impulses, significantly reducing propellant consumption for multi-spacecraft formation reconfiguration or rendezvous and docking missions.

## Related Concepts

- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- Orbital Maneuver
