---
title: Approach Phase
description: A key flight phase in lunar exploration or free-return trajectory missions in which a spacecraft approaches the lunar sphere of influence from a cislunar transfer orbit and transitions to a lunar landing site or lunar orbit.
keywords: approach phase, orbit, libration point, Halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-04
wechatShare:
  title: Approach Phase
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/orbits/approach-phase/
related:
  - ref: navigation/passive-safety
    relation: related
---

# Approach Phase

## Definition

The approach phase refers to the key flight arc a spacecraft traverses when performing a soft lunar landing, lunar orbit insertion, or lunar flyby, coasting from a geocentric-dominated cislunar transfer orbit into the lunar gravitational sphere of influence until it enters lunar orbit or begins powered descent for landing \cite{DingBaiHuiZaiRenYueQiuTanCeRenWuZhuanYiGuiDaoJiYueMianZhaoLuQuPingGuFenXi2023}.

## Physical Mechanism and Engineering Value

The approach phase lies in the intense transition zone where Earth's and the Moon's gravity interact, with significantly enhanced multi-body dynamical perturbations:

1. Hybrid analytical and numerical integration modeling: In approach phase orbit design, the lunar gravity gradient increases sharply and two-body approximation errors diverge rapidly. Engineering practice usually decouples the trajectory into a geocentric-dominant elliptical arc and a pseudo-state regression arc, uses the Lambert algorithm to quickly solve initial values at the orbit insertion boundary, and then combines pseudo-state theory or high-fidelity multi-body numerical integration to accurately solve terminal states.
2. Capture and landing corridor control: The orbital inclination, perilune altitude, and velocity vector direction at the end of the approach phase directly determine the energy expenditure of the lunar orbit insertion (LOI) burn and the reachable range of the lunar landing site \cite{DingBaiHuiZaiRenYueQiuTanCeRenWuZhuanYiGuiDaoJiYueMianZhaoLuQuPingGuFenXi2023}.
3. Fault tolerance and free-return assurance: For crewed lunar landing missions, the geometry of the approach phase orbit must provide a free-return trajectory fallback, ensuring that in the event of a propulsion failure the spacecraft can rely on the Moon's natural gravity deflection to return automatically to the Earth atmosphere entry corridor.

## Related Concepts

- [Orbit Chain](/en/glossary/orbits/orbit-chain/)
- [Geocentric Segment](/en/glossary/orbits/geocentric-segment/)
- [Gravity Assist / Swingby](/en/glossary/orbits/gravity-assist-swingby/)
- [Wait Time](/en/glossary/navigation/wt/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)

## References

- Wilson C R, Howell K C. Trajectory design in the Earth-Moon system using invariant manifolds and pseudo-state theory. *Journal of Spacecraft and Rockets*, 2011, 48(4): 642-654.
