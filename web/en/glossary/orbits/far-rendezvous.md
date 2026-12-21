---
title: Far Rendezvous
description: The first phase of rendezvous, in which the chaser approaches the target orbit from tens to hundreds of kilometers with multiple impulses and establishes relative navigation.
keywords: Far Rendezvous, orbit design, orbit transfer, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Far Rendezvous
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Far Rendezvous Explained | Term Definition
  description: The first phase of rendezvous, in which the chaser approaches the target orbit from tens to hundreds of kilometers with multiple impulses and establishes relative navigation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Far Rendezvous Explained | Term Definition
  description: The first phase of rendezvous, in which the chaser approaches the target orbit from tens to hundreds of kilometers with multiple impulses and establishes relative navigation.
  image: /logo.png
permalink: /en/glossary/orbits/far-rendezvous/
related:
  - ref: navigation/proximity-operations
    relation: related
---

## Definition

Far rendezvous is the first phase of rendezvous and docking. Starting tens to hundreds of kilometers from the target, the chaser approaches to a few kilometers behind the target orbit through several impulsive maneuvers, establishing initial conditions for close-range rendezvous. This phase relies mainly on ground tracking or onboard autonomous orbit determination for the absolute state, derives the relative state from the difference of absolute states, and guides with Lambert or Clohessy-Wiltshire multi-impulse schemes \cite{lizy-destrezRendezvousStrategiesVicinity2019}.

## Physical Mechanism and Engineering Value

The core of far rendezvous is phasing and safe approach. The chaser first enters a phasing orbit slightly below the target and uses the period difference to catch up; at a suitable distance behind the target it raises the orbit so that the relative velocity decays toward zero. Two cislunar situations are special: near libration-point orbits, relative motion is governed by strongly nonlinear dynamics and the linear Clohessy-Wiltshire equations hold only over very short distances, so manifolds and nonlinear guidance are required; in lunar orbit, non-spherical lunar gravity makes relative orbits drift and phasing must account for perturbations. Far rendezvous ends when the chaser enters the range of relative-navigation sensors, after which rendezvous radar or optical cameras take over for close-range rendezvous.

## Related Concepts

- Periodic Orbit
- Libration Point Orbit
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Lambert Problem](/en/glossary/orbits/lambert-problem/)
- [Lunar Ascent Element (LAE)](/en/glossary/programs/lunar-ascent-element/)
