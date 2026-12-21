---
title: Stable Manifold Insertion (MOI)
description: An insertion method in which the spacecraft's last maneuver is performed on the stable manifold of a halo orbit and the spacecraft then evolves naturally along the manifold into the halo orbit. The target is a surface obtained by backward-integrating the stable manifold from the halo orbit; the parameter space is larger than halo orbit insertion and optimization is harder, but it is potentially more fuel-efficient because the manifold itself provides a zero-cost approach path .
keywords: stable manifold insertion, Stable Manifold Insertion, MOI, MOI, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Stable Manifold Insertion (MOI)
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Stable Manifold Insertion (MOI) Explained | Term Definition
  description: An insertion method in which the spacecraft's last maneuver is performed on the stable manifold of a halo orbit and the spacecraft then evolves naturally along the manifold into the halo orbit. The target is a surface obtained by backward-integrating the stable manifold from the halo orbit; the parameter space is larger than halo orbit insertion and optimization is harder, but it is potentially more fuel-efficient because the manifold itself provides a zero-cost approach path .
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Stable Manifold Insertion (MOI) Explained | Term Definition
  description: An insertion method in which the spacecraft's last maneuver is performed on the stable manifold of a halo orbit and the spacecraft then evolves naturally along the manifold into the halo orbit. The target is a surface obtained by backward-integrating the stable manifold from the halo orbit; the parameter space is larger than halo orbit insertion and optimization is harder, but it is potentially more fuel-efficient because the manifold itself provides a zero-cost approach path .
  image: /logo.png
permalink: /en/glossary/orbits/moi/
---

# Stable Manifold Insertion (MOI)

## Definition

Stable manifold insertion is an insertion method in which the spacecraft's last maneuver is performed on the stable manifold of the target halo orbit and the spacecraft then evolves naturally along the manifold into the halo orbit. The target is a surface obtained by backward-integrating the stable manifold from the halo orbit. The parameter space is larger than for direct halo orbit insertion and optimization is harder, but it is potentially more fuel-efficient because the manifold itself provides a zero-cost approach path \cite{serbanHaloOrbitMission2002}.

## Physical Mechanism and Engineering Value

Points on the stable manifold approach the halo orbit indefinitely under forward integration, so once the post-burn state lies exactly on the manifold no further maneuver is needed. The manifold fans out from the halo orbit as its backbone: close to the orbit the tube is thin, the velocity change needed to reach it is small, but the arrival state must be precise. Far from the orbit the tube is wide, many positions are available, and the insertion impulse is larger. In practice a point on the manifold is chosen so that the difference between the transfer-arc end velocity and the manifold velocity there is minimal \cite{howellApplicationDynamicalSystems1997}.

Compared with halo orbit insertion, whose target is the curve of the orbit itself with few variables and good convergence, MOI targets a surface. It must fix the insertion point's position on the manifold, usually parametrized by the halo orbit phase and an integration time along the manifold, as well as the arrival time, so the search space is larger but the arrival conditions are looser, leaving margin for launch windows and mid-course corrections. The Genesis libration point orbit insertion used manifold insertion, with optimal control unifying correction maneuvers and insertion \cite{serbanHaloOrbitMission2002}.

## Related Concepts

- Libration Point Orbit (LPO)
- [Minimum Parking Orbit (MPO)](/en/glossary/orbits/mpo/)
- [Super-Geostationary Transfer Orbit (sGTO)](/en/glossary/orbits/sgto/)
- Deployment Trajectory
- [Halo Orbit Insertion (HOI)](/en/glossary/orbits/hoi/)
- [Manifold Insertion](/en/glossary/orbits/vmi/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
