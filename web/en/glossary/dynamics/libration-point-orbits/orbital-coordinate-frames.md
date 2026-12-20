---
title: Spacecraft Local Orbital Coordinate Frames
description: 'A local Cartesian coordinate frame with the spacecraft as the origin that moves with its orbital motion: RSW (radial-transverse-normal, also called RTN/LVLH), NTW, VNC (velocity-normal-conormal), and the Hill/Euler-Hill frame, and their relationship to the Clohessy-Wiltshire equations, covering degenerate cases, formation relative motion, and the distinction of coordinate frames near libration points.'
keywords: RSW, RTN, LVLH, NTW, VNC, VNC coordinate frame, velocity-normal-conormal, conormal, Hill frame, Euler-Hill frame, local orbital frame, relative motion, Clohessy-Wiltshire, formation flying, radial-transverse-normal
aliases:
  - LVLH frame
  - VNC frame
  - VNC coordinate frame
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: Spacecraft Local Orbital Coordinate Frames (RSW/LVLH/VNC/Hill)
  desc: Definitions and comparison of the RSW, NTW, VNC, and Hill/Euler-Hill local orbital frames.
  image: /logo.png
og:
  title: Spacecraft Local Orbital Coordinate Frames Explained | Term Definition
  description: 'A local Cartesian coordinate frame with the spacecraft as the origin: RSW (RTN/LVLH), NTW, VNC, and the Hill/Euler-Hill frame, and their relationship to the Clohessy-Wiltshire equations.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Spacecraft Local Orbital Coordinate Frames Explained | Term Definition
  description: Definitions and comparison of the RSW, NTW, VNC, and Hill/Euler-Hill local orbital frames.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/
related:
  - ref: dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics
    relation: related
  - ref: navigation/sun-referenced-lvlh
    relation: related
---

# Spacecraft Local Orbital Coordinate Frames (RSW / LVLH / VNC / Hill / Euler-Hill Frame)

## Definition

A local orbital coordinate frame is a Cartesian coordinate frame whose origin is at the spacecraft and which moves with its orbital motion, used to decompose relative motion, thrust direction, and measurement errors into intuitive radial/transverse/normal components. Different names (RSW, RTN, LVLH, VNC, Hill, Euler-Hill) refer to the same family of frames, but their axis definitions differ in convention and must be confirmed before reading equations\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## RSW (RTN / LVLH)

The three axes of the RSW (radial-transverse-normal) frame:

- R axis: along the position vector from the central body to the spacecraft (radial).

- S axis: in the orbital plane perpendicular to R, pointing in the spacecraft's direction of motion (transverse); note that S coincides with the velocity vector only on circular orbits (or at the apses of elliptic orbits).

- W axis: along the orbital angular momentum direction (normal).

RSW is also called the Gaussian coordinate frame, with aliases RTN (radial, transverse, normal) or LVLH (local vertical, local horizontal). Spherical control variables for thrust direction are often mapped to Cartesian components in RSW: the basis vectors are computed in real time from the spacecraft position and velocity relative to the central body. When position and velocity are collinear, R and S degenerate (radial and transverse are no longer orthogonally distinguishable), and Cartesian control variables must be used instead\cite{azizHybridDifferentialDynamic2019}. Note that axis definitions of LVLH are not consistent across organizations: some take the primary axis perpendicular to the position vector, so always check the paper's own definition first.

## NTW, VNC and PQW

- NTW (radial-tangent-normal): the T axis always follows the velocity vector (tangent), the N axis is in the orbital plane perpendicular to T, and W is along the angular momentum direction. NTW is used in drag analysis (drag is always opposite to velocity), and its tangential displacement differs in meaning from the transverse displacement of RSW.

- VNC (velocity-normal-conormal): the V axis follows the spacecraft velocity relative to the central body, the N axis follows the orbital angular momentum direction (perpendicular to the orbital plane, the same as the W axis of RSW), and the C axis is the vector product of V and N, completing the set by the right-hand rule; called co-normal in the literature, it is often used to define maneuver direction components, and a complete definition must specify the central body\cite{foltaAstrodynamicsConventionModeling2022}. Note that the N of VNC differs in meaning from the N of NTW: the former is the orbital plane normal, while the latter is perpendicular to velocity in the orbital plane. The C axis is perpendicular to velocity in the orbital plane; on elliptic orbits it coincides with radial only at the apses, and on circular orbits it is always radial.

- PQW (perifocal): origin at the body center, fundamental plane the orbital plane, P axis pointing to periapsis. Used for two-body orbital treatment.

- EQW (equinoctial): with the orbital plane as the fundamental plane, the E axis determined by the rotation from the vernal equinox through the ascending node, avoiding circular/equatorial orbit singularities.

## Hill / Euler-Hill Coordinate Frame and CW Equations

The Hill coordinate frame (Euler-Hill frame) is a local frame with the reference spacecraft (target) as origin: x along radial (positive away from the central body), y along-track, z perpendicular to the orbital plane. When the distance between the two spacecraft is much smaller than the orbital radius and the reference orbit is near-circular, relative motion can be described linearly by the Clohessy-Wiltshire (CW) equations, commonly called Hill's equations\cite{clohessy1960terminal,hillResearchesLunarTheory1878}:

$\ddot{x} - 3n^2 x - 2n \dot{y} = f_x$, $\ddot{y} + 2n \dot{x} = f_y$, $\ddot{z} + n^2 z = f_z$

where $n$ is the mean motion angular velocity of the reference orbit. The CW equations are the basis of short-range rendezvous and docking and formation relative motion analysis. Note two limitations: first, the linearization assumption (distance much smaller than orbital radius). Second, the reference orbit is treated as circular, so the S/y axis coincides with velocity only on circular orbits. For non-Keplerian orbits such as Halo, the classical Hill frame no longer applies, and a libration-point-based rotating coordinate frame must be used instead (see [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)).

## Related Variants and Comparisons

- Formation fixed relative to inertial frame: the relative position and orientation of the chief and deputy spacecraft remain constant in the inertial frame, opposite to the description in the orbit-rotating Hill frame, and used to analyze long-term evolution near libration points\cite{marchandControlStrategiesFormation2005,heritierDynamicalEvolutionNatural2014}.

- Inertial-frame relative motion equations: writing relative motion equations directly in the inertial frame more directly reflects the true dynamics in the multi-body environment and avoids confusion from centrifugal/Coriolis terms in rotating frames.

- Orbital coordinate frame (thrust direction): some papers take the probe center of mass as origin, with one axis from the central body to the probe and one axis along the direction of motion, and describe the thrust direction with in-plane/out-of-plane angles\cite{ZhouJingYangYueQiuTanCeQiRuanZhaoLuJingQueJianMoJiZuiYouGuiDaoSheJi2007}; this is essentially a variant of RSW.

- Principal-axis coordinate frame: centered at the libration point (or primary), with coordinate axes aligned with the principal axes of the nearby elliptic motion, obtained by rotating the synodic frame about a specific axis, decoupling the in-plane motion into two independent directions and simplifying the linear equations near libration points\cite{catlinEarthmoonTriangularLibration2007}.

## Application Points

The local orbital frame is a standard tool for relative navigation, formation keeping, rendezvous and docking, thrust modeling, and perturbation equations (Gauss variational equations decompose perturbation forces into R/S/W components). When selecting a frame, be clear: RSW suits describing along-track errors and maneuvers, NTW suits velocity-direction thrust/drag, VNC is often used in deep-space orbit control to give three-axis maneuver components, and Hill/Euler-Hill suits linearized short-range relative motion.

## Related Concepts

- [Synodic Frame / Rotating Frame](/en/glossary/fundamentals/synodic-frame/)

- [Inertial Reference Frames](/en/glossary/fundamentals/inertial-reference-frames/)

- [Relative Motion](/en/glossary/dynamics/relative-guidance-control/relative-motion/)

- [Formation Fixed Relative to Inertial Frame](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)

- [Coupled Attitude-Orbit Dynamics](/en/glossary/dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics/)
- [Sun-Referenced LVLH Frame](/en/glossary/navigation/sun-referenced-lvlh/)
- [Clohessy-Wiltshire Equations](/en/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/)
