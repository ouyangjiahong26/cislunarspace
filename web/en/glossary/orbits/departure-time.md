---
title: Departure Time
description: The instant at which a spacecraft applies the departure impulse from its departure orbit (such as LEO). Departure time is a key parameter affecting the existence of transfer orbit solutions and the magnitude of the injection impulse; in pseudo-arclength continuation it is often fixed or used as a continuation parameter.
keywords: departure time, Departure Time, orbit design, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Departure Time
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Departure Time Explained | Term Definition
  description: The instant at which a spacecraft applies the departure impulse from its departure orbit (such as LEO). Departure time is a key parameter affecting the existence of transfer orbit solutions and the magnitude of the injection impulse; in pseudo-arclength continuation it is often fixed or used as a continuation parameter.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Departure Time Explained | Term Definition
  description: The instant at which a spacecraft applies the departure impulse from its departure orbit (such as LEO). Departure time is a key parameter affecting the existence of transfer orbit solutions and the magnitude of the injection impulse; in pseudo-arclength continuation it is often fixed or used as a continuation parameter.
  image: /logo.png
permalink: /en/glossary/orbits/departure-time/
related:
  - ref: navigation/proximity-operations
    relation: related
---

# Departure Time

## Definition

The departure time is the instant at which the spacecraft applies the departure impulse on its departure orbit, such as a low Earth parking orbit. It fixes the phase of the spacecraft relative to the Moon and the Sun at departure, so it affects whether a transfer solution exists and how large the insertion impulse is. In pseudo-arclength continuation, which takes the arc length of the continuation curve as its parameter, it is often fixed or used as the continuation parameter \cite{ZhangChenJiYuShuZhiYanTuoDeRiYueZongHeJieLiDRORuGuiCeLue2024}.

## Physical Mechanism and Engineering Value

In the circular restricted three-body problem, time enters only through phase, so the departure time is equivalent to the phase angle of the departure point. It determines the geometry between the spacecraft, the Moon, and the Sun at arrival, and hence whether the gravity assists can deliver the spacecraft near the target DRO. In an ephemeris model it is an absolute epoch. The eccentricity of the lunar orbit and the position of the Sun make the insertion cost oscillate with the departure time at roughly the lunar phase cycle, and only a slice of each cycle is affordable.

In numerical continuation, fixing the departure time isolates the geometry and lets the transfer family be continued in its other parameters, while continuing the departure time itself draws the cost against the calendar date and passes smoothly through folds thanks to the arclength constraint. The two together turn a single DRO insertion solution into a window and a transfer family.

## Related Concepts

- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Lyapunov Periodic Orbit](/en/glossary/orbits/lyapunov-orbit/)
- Deflection Angle
- [Trans-Lunar Injection (TLI)](/en/glossary/orbits/trans-lunar-injection/)
- [Insertion Phase Angle](/en/glossary/orbits/insertion-phase-angle/)
- [Transfer Family](/en/glossary/orbits/transfer-family/)
- [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
