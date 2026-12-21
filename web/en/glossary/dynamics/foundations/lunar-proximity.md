---
title: Lunar Proximity
description: The maneuver in which a spacecraft performs a manifold insertion near the Moon, where the insertion cost is lowest and which is a key factor in low-energy transfers.
keywords: lunar proximity, Lunar Proximity
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lunar Proximity
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Lunar Proximity Explained | Term Definition
  description: The maneuver in which a spacecraft performs a manifold insertion near the Moon, where the insertion cost is lowest and which is a key factor in low-energy transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar Proximity Explained | Term Definition
  description: The maneuver in which a spacecraft performs a manifold insertion near the Moon, where the insertion cost is lowest and which is a key factor in low-energy transfers.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/lunar-proximity/
---

# Lunar Proximity

## Definition

Lunar proximity is the dynamical process in which a spacecraft passes close to the Moon during a transfer and joins the stable manifold of the target orbit there. In transfers to Earth-Moon L2 halo orbits, Gordon placed the manifold insertion maneuver near the Moon, where the insertion cost is lowest, which is a key factor in low-energy transfers \cite{gordon2008transfers}.

## Physical Mechanism and Engineering Value

The stable manifold of a halo orbit is a family of trajectories that approach the orbit asymptotically. A spacecraft leaving low Earth orbit must intersect one branch of the manifold and remove the velocity difference with a single impulse. The branches differ in geometry relative to the Earth and the Moon, and inserting on a branch far from the Moon requires a large velocity change. Flying to the Moon first lets lunar gravity turn the geocentric velocity, so the spacecraft meets the manifold near the Moon with a small velocity difference and a small insertion impulse. The transfer then consists of an arc from low Earth orbit to the vicinity of the Moon and an arc that follows the manifold to the halo orbit, patched near the Moon.

Design searches the perilune altitude, the time of the lunar pass, and the manifold insertion point, converges the state continuity by differential correction. Compared with a direct transfer, lunar proximity replaces one large insertion with a gravity turn plus a small impulse onto the manifold, lowering the total velocity increment at the cost of a longer flight time. Limits are the collision risk at low perilune, and the displacement of the manifold by solar perturbation and lunar orbit eccentricity, which must be corrected in a high-fidelity model.

## Related Concepts

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Lunar Flyby and Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/lunar-flyby/)
- [Perilune Database](/en/glossary/dynamics/foundations/perilune-database/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
