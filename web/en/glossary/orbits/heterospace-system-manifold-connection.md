---
title: Heterospace-system Manifold Connection
description: Connecting the invariant manifolds of the Sun-Earth system and the Earth-Moon system on a Poincaré section to achieve low-energy orbit transfers across three-body systems.
keywords: heterospace-system manifold connection, Heterospace-system Manifold Connection, periodic orbit, orbit transfer, Halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Heterospace-system Manifold Connection
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Heterospace-system Manifold Connection Explained | Term Definition
  description: Connecting the invariant manifolds of the Sun-Earth system and the Earth-Moon system on a Poincaré section to achieve low-energy orbit transfers across three-body systems.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Heterospace-system Manifold Connection Explained | Term Definition
  description: Connecting the invariant manifolds of the Sun-Earth system and the Earth-Moon system on a Poincaré section to achieve low-energy orbit transfers across three-body systems.
  image: /logo.png
permalink: /en/glossary/orbits/heterospace-system-manifold-connection/
---

# Heterospace-system Manifold Connection

## Definition

A heterospace-system manifold connection joins the invariant manifolds of two different three-body systems, such as the Sun-Earth and Earth-Moon systems, on a chosen Poincaré section, so that a spacecraft can leave a periodic orbit in one system and enter a target orbit through the manifold of the other, achieving a low-energy transfer across systems \cite{canaliasComputingNaturalTransfers2008}.

## Physical Mechanism and Engineering Value

Each three-body system has its own periodic orbits and asymptotic manifolds, which are tube-like sets in phase space. Project the unstable manifold of a Sun-Earth L1 or L2 periodic orbit and the stable manifold of an Earth-Moon periodic orbit onto the same Poincaré section. Wherever the two section curves intersect, the intersection is a zero-impulse transfer point. The two systems cannot hold exactly at once, so the computation is done in a Sun-Earth-Moon four-body model or a patched three-body model, and differential correction drives the section mismatch to zero \cite{koonHeteroclinicConnectionsPeriodic2000}.

The overlap is set by the Jacobi constants at both ends and by the relative phase. The Sun-Earth energy scale is much larger than the Earth-Moon one, so the usable pieces are the part of the Sun-Earth manifold near the Moon's orbit and the outer part of the Earth-Moon manifolds. A larger overlap allows more departure epochs. Flight time runs from months to over a year and depends on ephemeris phase, so the connection has to be designed together with the launch window. Typical uses are low-energy transfers from the Sun-Earth libration points to the Moon and the outer leg of ballistic lunar transfers.

## Related Concepts

- [Geocentric Celestial Reference Frame](/en/glossary/fundamentals/inertial-reference-frames/)
- [Operational Orbit Library](/en/glossary/orbits/operational-orbit-library/)
- Lunar Free-Return Orbit (LFO)
- Critical Orbit
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
