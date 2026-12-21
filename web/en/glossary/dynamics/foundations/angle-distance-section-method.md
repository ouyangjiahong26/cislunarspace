---
title: Angle-Distance Section Method
description: A method that uses angular and distance quantities as Poincaré section coordinates; the section coordinates do not fail as the section inclination angle changes, and are more geometrically meaningful than traditional coordinate representations.
keywords: angle-distance section method, Angle-Distance Section Method, , orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Angle-Distance Section Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Angle-Distance Section Method Explained | Term Definition
  description: A method that uses angular and distance quantities as Poincaré section coordinates; the section coordinates do not fail as the section inclination angle changes, and are more geometrically meaningful than traditional coordinate representations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Angle-Distance Section Method Explained | Term Definition
  description: A method that uses angular and distance quantities as Poincaré section coordinates; the section coordinates do not fail as the section inclination angle changes, and are more geometrically meaningful than traditional coordinate representations.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/angle-distance-section-method/
---

# Angle-Distance Section Method

## Definition

The angle-distance section method is a way of choosing Poincaré section coordinates. It labels the intersection of an orbit with the section by an angular quantity and a distance instead of two Cartesian components. The resulting coordinates do not fail when the inclination of the section changes and carry more geometric meaning than conventional coordinates \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}.

## Physical Mechanism and Engineering Value

A Poincaré section is a hypersurface transverse to the flow. The states at which an orbit crosses the section form a discrete Poincaré map, and in the planar problem two coordinates are needed to label a crossing. Conventional choices take two position components or a mix of position and velocity components. Such pairs degenerate when the section is inclined or when a crossing lies near a singular direction of the axes, and sections with different inclinations cannot be compared directly. With an angle and a distance, the angle gives the bearing of the crossing relative to a reference direction and the distance gives how far it lies from the primary or the libration point. Both are independent of how the section is placed, and the geometric meaning of a crossing is immediate.

In low-energy Earth-Moon transfer design the method displays invariant manifolds on a section, helps select manifold patch points, and classifies trajectories that fly past the Moon. When the section is placed near the Moon, the angle maps onto the bearing of the perilune and the distance maps onto the perilune selenocentric distance, so the method works with a perilune database to decide whether a flyby leads to escape, capture, or a return towards the Earth.

## Related Concepts

- Asymptotic Solution
- [Perilune Database](/en/glossary/dynamics/foundations/perilune-database/)
- [Libration Point Orbit Cataloging](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet Modal Method](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [θ-r Section Method](/en/glossary/dynamics/foundations/r-section-method/)
