---
title: Quasi-Halo Orbit
description: A quasi-periodic libration-point orbit that librates around a halo orbit, belonging to the Lissajous-type solutions and maintaining an exclusion zone like halo orbits. In the circular restricted three-body problem it can be computed with a semi-analytical Lindstedt-Poincaré method and continued to the ephemeris model, offering a more flexible design space for libration-point missions than periodic halo orbits.
keywords: quasi-halo orbit, quasi-halo, halo orbit, Lissajous orbit, quasi-periodic orbit, libration point
author: 天疆说
date: 2026-10-01
lastUpdated: 2026-12-15
wechatShare:
  title: Quasi-Halo Orbit
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Quasi-Halo Orbit Explained | Terminology Definition
  description: A quasi-periodic libration-point orbit that librates around a halo orbit, belonging to the Lissajous-type solutions and maintaining an exclusion zone like halo orbits. It can be computed with a semi-analytical Lindstedt-Poincaré method and continued to the ephemeris model, offering a more flexible design space for libration-point missions than periodic halo orbits.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Quasi-Halo Orbit Explained | Terminology Definition
  description: A quasi-periodic libration-point orbit that librates around a halo orbit, belonging to the Lissajous-type solutions and maintaining an exclusion zone like halo orbits. It can be computed with a semi-analytical Lindstedt-Poincaré method and continued to the ephemeris model, offering a more flexible design space for libration-point missions than periodic halo orbits.
  image: /logo.png
permalink: /en/glossary/orbits/quasi-halo-orbit/
aliases:
  - quasi-halo orbit
  - quasi-halo 轨道
  - 拟晕轨道
  - 准晕轨道
  - quasi-halo
related:
  - ref: orbits/halo-orbit
    relation: broader
  - ref: orbits/lissajous-orbit
    relation: related
  - ref: orbits/qpo
    relation: related
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
  - ref: orbits/dynamical-substitute
    relation: related
  - ref: dynamics/foundations/expansion-maps
    relation: related
---

# Quasi-Halo Orbit

## Definition

A quasi-halo orbit is a quasi-periodic orbit near a collinear libration point that librates around a halo orbit and belongs to the Lissajous-type solutions \cite{gomezQuasihaloOrbitsAssociated1998}. Like a halo orbit, it maintains an exclusion zone, meaning that the orbit always avoids the region near the primary bodies in the rotating frame and thus inherits the occultation-avoidance property of halo orbits. At the same time, it is a quasi-periodic motion whose state is not strictly repeating but densely distributed on invariant tori surrounding the halo orbit \cite{gomezQuasihaloOrbitsAssociated1998}.

## Family and Computation

In the circular restricted three-body problem, Gómez, Masdemont, and Simó systematically computed the quasi-halo orbits of the collinear libration-point families with a semi-analytical Lindstedt-Poincaré method, discussed the practical convergence of the method, and continued the solutions to the JPL ephemeris model \cite{gomezQuasihaloOrbitsAssociated1998}. In the solution space near the libration points, the quasi-halo orbit family lies between periodic halo orbits and more general Lissajous tori. Mastering these orbits gives collinear libration-point mission analysis a more flexible design space than using periodic orbits alone, and can serve libration-point missions for any pair of primary bodies in the solar system \cite{gomezQuasihaloOrbitsAssociated1998}.

## Applications

- Mission orbit candidates: in cislunar trajectory design, quasi-periodic orbit families including quasi-halo orbits are systematically used for transfer and mission orbit design \cite{mccarthyLeveragingQuasiperiodicOrbits2021}.
- Orbit design methods: Neelakantan and Ramanan design quasi-halo orbits in different Sun-Earth frames using differential evolution algorithms and solve optimal transfers from Earth to such orbits \cite{neelakantanDesignAnalysisQuasihalo2023}.

## Related Concepts

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Quasi-Periodic Orbit](/en/glossary/orbits/qpo/)
- [Expansion Maps](/en/glossary/dynamics/foundations/expansion-maps/)
- [Multiple Poincaré Sections](/en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)
- [Dynamical Substitute](/en/glossary/orbits/dynamical-substitute/)
