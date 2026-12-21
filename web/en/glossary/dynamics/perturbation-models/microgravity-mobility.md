---
title: Microgravity Mobility
description: Movement techniques in a microgravity environment, where microgravity can be exploited (such as hopping platforms) and also poses challenges (such as the limited mobility of conventional wheeled or legged locomotion).
keywords: Microgravity Mobility, orbital dynamics, many-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Microgravity Mobility
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Microgravity Mobility Explained | Term Definition
  description: Movement techniques in a microgravity environment, where microgravity can be exploited (such as hopping platforms) and also poses challenges (such as the limited mobility of conventional wheeled or legged locomotion).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Microgravity Mobility Explained | Term Definition
  description: Movement techniques in a microgravity environment, where microgravity can be exploited (such as hopping platforms) and also poses challenges (such as the limited mobility of conventional wheeled or legged locomotion).
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/microgravity-mobility/
---

# Microgravity Mobility

## Definition

Microgravity mobility is the set of techniques for moving a platform on or near the surface of a small body in a microgravity environment. Microgravity can be exploited, for example by letting a hopping platform make long ballistic flights, and it also poses challenges, because wheeled locomotion that relies on normal force and legged locomotion that needs anchoring are both limited \cite{starekSpacecraftAutonomyChallenges2016}.

## Physical Mechanism and Engineering Value

The surface gravity of asteroids and comets is several orders of magnitude lower than the Moon's, so a rover's weight is tiny, the friction traction between wheel and ground shrinks, wheels slip or even push the platform off the surface, and legged locomotion needs anchoring and may stir up dust at every contact. A hopping platform stores energy in a spring or flywheel and releases it at once, so the platform leaves the surface at low speed, flies a long ballistic arc in the weak gravity field, lands, and repeats. During flight reaction wheels or thrusters adjust the attitude so that the landing attitude and site stay controllable. Free flyers and tethered winch crawlers are two other approaches.

The engineering trade is among terrain, energy, and autonomy. In weak gravity a single hop lasts a long time, so the platform must choose its landing site and correct its attitude on its own while the ground cannot close the loop because of light-time delay. Solar input, actuator life, and dust adhesion set how often it can move. In the cislunar context lunar surface gravity, about one sixth of Earth's, is still workable for wheeled rovers, whereas exploring and sampling small bodies that pass through cislunar space must rely on microgravity mobility. It is listed among the priority technologies for next-generation mission autonomy, with the difficulties centered on uncertain contact dynamics and autonomous navigation \cite{starekSpacecraftAutonomyChallenges2016}.

## Related Concepts

- Libration Point Orbit
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- Impulsive Maneuver
- Halo Orbit
