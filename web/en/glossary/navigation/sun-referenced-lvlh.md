---
title: Sun-Referenced LVLH Frame
description: A local vertical local horizontal coordinate system with its origin at the target spacecraft's center of mass and its Z axis pointing toward the Sun; it is the primary coordinate system used by the International Rendezvous System Interoperability Standards (IRSIS) to express relative motion telemetry.
keywords: Sun-Referenced LVLH, Sun Referenced LVLH, target-centered Sun-Referenced LVLH frame, LVLH, relative motion, rendezvous and docking, IRSIS, telemetry coordinate system, NRHO
aliases:
  - Sun Referenced LVLH
  - Sun-Referenced LVLH
  - sun-referenced local vertical local horizontal
  - 目标器质心太阳参考 LVLH 系
  - 太阳参考 LVLH
author: 天疆说
date: 2026-12-05
lastUpdated: 2026-12-05
wechatShare:
  title: Sun-Referenced LVLH Frame
  desc: A local vertical local horizontal frame with its Z axis pointing toward the Sun; the primary coordinate system for IRSIS relative motion telemetry.
  image: /logo.png
og:
  title: Sun-Referenced LVLH Frame Explained | Term Definition
  description: A local vertical local horizontal coordinate system with its origin at the target spacecraft's center of mass and its Z axis pointing toward the Sun; it is the primary coordinate system used by the International Rendezvous System Interoperability Standards (IRSIS) to express relative motion telemetry.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sun-Referenced LVLH Frame Explained | Term Definition
  description: A local vertical local horizontal frame with its Z axis pointing toward the Sun; the primary coordinate system for IRSIS relative motion telemetry.
  image: /logo.png
permalink: /en/glossary/navigation/sun-referenced-lvlh/
related:
  - ref: dynamics/libration-point-orbits/orbital-coordinate-frames
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
---

# Sun-Referenced LVLH Frame

## Definition

The Sun-Referenced LVLH frame is a relative motion coordinate system defined by the International Rendezvous System Interoperability Standards (IRSIS): the origin is the target spacecraft's center of mass, the Z axis points toward the center of the Sun (that is, opposite the target's heliocentric radius vector), the Y axis is perpendicular to the target's instantaneous orbital plane along the negative instantaneous angular momentum vector, and the X axis completes the right-handed orthogonal frame\cite{internationalRendezvousSystemInteroperability2019}.

The baseline does not state around which body the instantaneous orbital plane and angular momentum here are taken, and the two readings lead to different conclusions for the two additional descriptions of the X axis (lying in the orbital plane and pointing in the direction of motion). Read as a heliocentric orbital plane, the Sun-pointing Z axis lies in the orbital plane, and the X axis completing the right-handed frame lies in the orbital plane perpendicular to the heliocentric radius vector, which for a near-circular heliocentric orbit is along the direction of motion; the two descriptions are approximately self-consistent. Read in the NRHO context as a lunar-centered orbital plane, the Sun direction is generally not in that plane, and the three-axis conditions exceed what an orthogonal frame requires, necessitating an orthonormalization convention not given in the baseline. This definition is marked to be reviewed (TBR) in the baseline; when citing it, the axis convention must be confirmed against the baseline figures\cite{internationalRendezvousSystemInteroperability2019}.

The standard designates it as the primary coordinate system for expressing relative motion dynamics and kinematics, using the same coordinate system for rendezvous and docking, and it is valid for the Near-Rectilinear Halo Orbit (NRHO) with an instantaneous orbital plane definable relative to the Synodic Rotating Frame (SRF)\cite{internationalRendezvousSystemInteroperability2019}.

## Differences from the General LVLH Frame

The LVLH in the [spacecraft local orbital coordinate frames](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/) entry is a collective term for a family of named variants, whose vertical axis is along the spacecraft's radial direction relative to the central body and whose horizontal axis is along the orbital motion direction, used for low Earth orbit relative motion and formation flying. The Sun-Referenced LVLH retains the LVLH skeleton with one axis as the vertical axis, but changes the vertical axis from the central-body radial direction to the direction toward the Sun; the Sun direction is always the +Z axis in this frame. The standard designates this frame as the primary expression frame for relative motion dynamics and kinematics and requires rendezvous and docking to share the same coordinate system\cite{internationalRendezvousSystemInteroperability2019}.

The two must not be confused: before reading relative motion data, one must confirm whether its LVLH vertical axis points toward the central body or toward the Sun.

## Use in IRSIS Telemetry

IRSIS requires that, in the minimum telemetry data set exchanged bidirectionally over the inter-spacecraft link during rendezvous, the relative position and velocity between the chaser and target (the set between centers of mass) be expressed in the target-centered Sun-Referenced LVLH frame. The docking or berthing coordinate system carries only the set of relative data between mechanical interfaces, with attitude in quaternions and angular velocity expressed in the body frame. Once the telemetry format is unified, crew displays, training, and flight software can be reused across vehicles\cite{internationalRendezvousSystemInteroperability2019}.

The Synodic Rotating Frame (SRF, also called the Earth-Moon Rotational, EM-ROT frame) defined alongside the standard is the reference and definition basis for other coordinate systems. The baseline places its origin at the Earth-Moon Lagrange point on the Earth-Moon line, with the X axis along the Earth-Moon line from Earth toward the Moon, the Y axis completing the right-handed frame within the lunar orbital plane, and the Z axis along the north side of the lunar orbital plane normal. The baseline text gives this normal as the celestial north pole direction, whereas the lunar orbital plane normal points near the ecliptic pole and does not coincide with the celestial north pole; when citing, the baseline text prevails\cite{internationalRendezvousSystemInteroperability2019}. It and the [synodic frame](/en/glossary/fundamentals/synodic-frame/) both belong to Earth-Moon rotating reference frames; the latter is the standard CR3BP reference frame with its origin at the Earth-Moon barycenter, so the two have different origins\cite{internationalRendezvousSystemInteroperability2019}.

## Related Concepts

- [Spacecraft Local Orbital Coordinate Frames (RSW / LVLH / VNC / Hill / Euler-Hill Frame)](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [International Rendezvous System Interoperability Standards (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Synodic Frame / Rotating Frame](/en/glossary/fundamentals/synodic-frame/)
- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)
