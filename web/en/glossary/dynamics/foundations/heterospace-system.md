---
title: Heterospace System
description: 'A three-body system composed of different primary bodies, such as the Sun-Earth system and the Earth-Moon system. The two can be described independently, yet manifold patching can relate their orbits.'
keywords: heterospace system, Heterospace System, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Heterospace System
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Heterospace System Explained | Term Definition
  description: 'A three-body system composed of different primary bodies, such as the Sun-Earth system and the Earth-Moon system. The two can be described independently, yet manifold patching can relate their orbits.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Heterospace System Explained | Term Definition
  description: 'A three-body system composed of different primary bodies, such as the Sun-Earth system and the Earth-Moon system. The two can be described independently, yet manifold patching can relate their orbits.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/heterospace-system/
---

# Heterospace System

## Definition

A heterospace system is a three-body system made of different primary bodies, such as the Sun-Earth system and the Earth-Moon system. Each is its own restricted three-body problem with its own mass parameter, libration points, and units. Transfers between Sun-Earth and Earth-Moon space, however, rely on manifold patching to relate the orbits of the two systems \cite{LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}.

## Physical Mechanism and Engineering Value

The patched three-body systems approach extends the unstable manifold of a Sun-Earth L1 or L2 libration point orbit toward Earth and the stable manifold of an Earth-Moon libration point orbit toward Earth as well. Where the two match in position and velocity near Earth they can be joined, and the velocity difference at the join is the maneuver cost. The two systems use different length and time units, so states are converted from one nondimensional set to the other before patching. The Sun direction barely changes during the days to weeks a Sun-Earth manifold spends near Earth, so the near-Earth segment of a Sun-Earth manifold can be used as a stable manifold in the Earth-Moon system and vice versa. The coupling can be described by patching the Sun-Earth and Earth-Moon circular restricted three-body problems \cite{koonHeteroclinicConnectionsPeriodic2000}, or handled uniformly in a bicircular or four-body model.

For a Sun-Earth libration point spacecraft entering cislunar space or a cislunar spacecraft returning cheaply, heterospace patching offers a low-energy path: leave along the manifold of one system, make a small impulse near Earth to join the manifold of the other, and end in ballistic lunar capture or an Earth-Moon libration point orbit. The design generates manifolds and Poincaré sections in both systems, matches them on a near-Earth section, measures the mismatch as a velocity increment, and optimizes the patch point \cite{canaliasComputingNaturalTransfers2008}. Patching ignores the gravity of the other system and the combined perturbations, so differential correction in a four-body or ephemeris model follows, and the Sun-Earth manifold geometry varies with the Sun-Earth-Moon phase, so windows are phase constrained.

## Related Concepts

- [System Translation](/en/glossary/dynamics/foundations/system-translation/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Patch Point](/en/glossary/dynamics/foundations/patch-point/)
- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)
- [Inertial Reference Frames](/en/glossary/fundamentals/inertial-reference-frames/)
- [Operational Orbit Library](/en/glossary/orbits/operational-orbit-library/)
