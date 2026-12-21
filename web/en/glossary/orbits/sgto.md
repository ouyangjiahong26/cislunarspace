---
title: Super-Geostationary Transfer Orbit (sGTO)
description: A highly elliptical transfer orbit whose apogee is far above geostationary altitude (usually several times the geostationary orbit radius or more). In cislunar missions, sGTO is often used as the departure orbit for low-thrust transfers; its apogee approaches or exceeds the boundary of Earth's gravitational sphere of influence, facilitating low-energy Earth-Moon transfer using invariant manifolds.
keywords: super-geostationary transfer orbit, Super-Geostationary Transfer Orbit, sGTO, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Super-Geostationary Transfer Orbit (sGTO)
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Super-Geostationary Transfer Orbit Explained | Term Definition
  description: A highly elliptical transfer orbit whose apogee is far above geostationary altitude (usually several times the geostationary orbit radius or more). In cislunar missions, sGTO is often used as the departure orbit for low-thrust transfers; its apogee approaches or exceeds the boundary of Earth's gravitational sphere of influence, facilitating low-energy Earth-Moon transfer using invariant manifolds.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Super-Geostationary Transfer Orbit Explained | Term Definition
  description: A highly elliptical transfer orbit whose apogee is far above geostationary altitude (usually several times the geostationary orbit radius or more). In cislunar missions, sGTO is often used as the departure orbit for low-thrust transfers; its apogee approaches or exceeds the boundary of Earth's gravitational sphere of influence, facilitating low-energy Earth-Moon transfer using invariant manifolds.
  image: /logo.png
permalink: /en/glossary/orbits/sgto/
related:
  - ref: other/geo
    relation: related
---

# Super-Geostationary Transfer Orbit (sGTO)

## Definition

A super-geostationary transfer orbit is a highly elliptical transfer orbit whose apogee lies far above geostationary altitude, usually several times the geostationary orbit radius. In cislunar missions sGTO often serves as the departure orbit for low-thrust transfers. Its apogee approaches the neck region near Earth-Moon L1, which lets invariant manifolds be used for a low-energy Earth-Moon transfer \cite{singhLowthrustTransfersSouthern2021}.

## Physical Mechanism and Engineering Value

In two-body terms sGTO has a larger semi-major axis than a geostationary transfer orbit and a low apogee speed. A low-thrust spacecraft changes orbital energy most efficiently near apogee, so the spiral raise is concentrated in the apogee arcs. Once the apogee approaches the neck region near Earth-Moon L1, the motion is governed by the combined gravity of Earth, Moon, and Sun and can be connected to the unstable and stable manifolds of Earth-Moon L1 or L2. The manifold carries the spacecraft toward the target libration point orbit, and low thrust is needed only to push the apogee onto the manifold and to insert at the target \cite{singhLowthrustTransfersSouthern2021}.

In practice sGTO is the intermediate orbit for spacecraft ridesharing to geostationary transfer orbit on their way to cislunar space: a higher apogee lowers the low-thrust delta-v but lengthens the flight and the time spent crossing the radiation belts. The design variables are apogee altitude, inclination, and right ascension of the ascending node, which set where and when the manifold hand-over occurs and must match the launch window and the Sun-Earth-Moon phase. The many long thrust arcs are usually optimized with multiple-shooting or collocation methods.

## Related Concepts

- Libration Point Orbit (LPO)
- [Minimum Parking Orbit (MPO)](/en/glossary/orbits/mpo/)
- Deployment Trajectory
- [Halo Orbit Insertion (HOI)](/en/glossary/orbits/hoi/)
- [Geostationary Orbit (GEO)](/en/glossary/other/geo/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Stable Manifold Insertion (MOI)](/en/glossary/orbits/moi/)
