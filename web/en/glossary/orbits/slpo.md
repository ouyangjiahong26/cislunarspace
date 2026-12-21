---
title: Special Long-Period Orbit (SLPO)
description: A three-body dynamical orbit formed by patching libration-point invariant manifolds, composed of two L1 Halo orbits and their low-energy transfer orbits, with a period of about 79 days, covering the entire cislunar space.
keywords: special long-period orbit, Special Long-Period Orbit, SLPO, cislunar space, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Special Long-Period Orbit (SLPO)
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Special Long-Period Orbit (SLPO) Explained | Term Definition
  description: A three-body dynamical orbit formed by patching libration-point invariant manifolds, composed of two L1 Halo orbits and their low-energy transfer orbits, with a period of about 79 days, covering the entire cislunar space.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Special Long-Period Orbit (SLPO) Explained | Term Definition
  description: A three-body dynamical orbit formed by patching libration-point invariant manifolds, composed of two L1 Halo orbits and their low-energy transfer orbits, with a period of about 79 days, covering the entire cislunar space.
  image: /logo.png
permalink: /en/glossary/orbits/slpo/
---

# Special Long-Period Orbit (SLPO)

## Definition

A special long-period orbit is a three-body dynamical orbit built by patching libration-point invariant manifolds: two L1 halo orbits connected by a low-energy transfer arc between them. Its period is about 79 days, and its extent covers the entire cislunar space \cite{tengAutonomousOrbitDetermination2025}.

## Physical Mechanism and Engineering Value

A single halo orbit is confined to the neighborhood of L1. When the unstable manifold of one halo orbit is patched to the stable manifold of another at a point where energy and phase match, the spacecraft travels along a low-energy arc between the two orbits, and closing the loop yields a long-period orbit whose period is the sum of its segments. Because the patched arcs reach from near the Earth to beyond the Moon, the orbit sweeps most of the cislunar region, which is why it is called special long-period. The long period and large scale also make it sensitive to errors at the patching points, so closure must be maintained by differential correction in an ephemeris model.

For navigation, several satellites spread along the orbit at different phases form very long inter-satellite baselines, so the constellation can determine its own orbits and keep time autonomously through inter-satellite ranging with less reliance on ground stations. The wide coverage also serves both Earth users and lunar users.

## Related Concepts

- State Transition Matrix
- Six-Degree-of-Freedom
- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Circular Non-linear Equations of Relative Motion](/en/glossary/dynamics/relative-guidance-control/cnerm/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Heteroclinic Orbit Transfer](/en/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
- [Stationkeeping](/en/glossary/orbits/stationkeeping/)
