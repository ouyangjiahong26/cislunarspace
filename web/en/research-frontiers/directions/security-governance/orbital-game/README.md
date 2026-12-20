---
title: Orbital Games
description: Problem definition, research content, and representative literature of cislunar orbital games
keywords: orbital game, pursuit-evasion game, differential game, cislunar security, reachable set, reinforcement learning
author: 天疆说
date: 2026-03-07
lastUpdated: 2026-12-19
permalink: /en/research-frontiers/directions/security-governance/orbital-game/
wechatShare:
  title: Cislunar Space Research Directions and Frontier Hotspots | Orbital Games
  desc: Problem definition, research content, and representative literature of cislunar orbital games.
  image: /logo.png
og:
  title: Cislunar Space Research Directions and Frontier Hotspots | Orbital Games
  description: Problem definition, research content, and representative literature of cislunar orbital games.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cislunar Space Research Directions and Frontier Hotspots | Orbital Games
  description: Problem definition, research content, and representative literature of cislunar orbital games.
  image: /logo.png
---

# Introduction

Cislunar orbital games study competitive orbital maneuvers and information-based decision problems of multiple actors in the cislunar multibody gravitational environment. Unlike relative motion in near-Earth orbit, spacecraft in cislunar space can use libration points, near-rectilinear halo orbits, and low-energy transfer channels for large-range maneuvers. The action space, timescales, and observability of both sides are constrained by strongly nonlinear dynamics. This page summarizes the problem background, research content, and organized pages of this direction.

## Research Background

Strategic orbital positions in cislunar space are scarce. Regions near Earth-Moon L1 and L2 can cover communication and surveillance lines of sight between Earth and the Moon; near-rectilinear halo orbits suit long-duration relay and gateway facilities; distant retrograde orbits provide stable platforms at lower station-keeping cost. Approaching, accompanying inspection, occupying, and defending these positions may create new competitive scenarios\cite{fotiadisAdversarialPursuits2025}.

The core question of game research is how to describe each side's reachable set, response strategies, and payoffs when orbital capabilities, sensor coverage, and decision information differ. Long propagation times and multiple orbit solutions in cislunar dynamics require re-examining conclusions from traditional two-body relative-motion pursuit-evasion.

## Main Research Content

- Reachable set and occupying region analysis: compute the set of orbits a spacecraft can reach under given time and velocity increment constraints, and evaluate its coverage of key orbits and communication links.
- Differential games and pursuit-evasion: establish state equations and terminal conditions for pursuer and evader, solve saddle-point or safety strategies, and analyze how capture radius, evasion capability, and fuel constraints affect equilibrium outcomes\cite{boMultiplepursuerOneevaderOrbital2021}.
- Learning-based online decision-making: use deep reinforcement learning to learn pursuit-evasion or interception strategies in complex multibody environments, and compare scalability and robustness with traditional differential game methods\cite{chenPursuitevasionGameOnline2025}.
- Rendezvous and accompanying inspection: study rendezvous trajectories, observation geometry, and safety-distance control near non-cooperative targets, providing trajectory foundations for situational awareness and on-orbit inspection missions\cite{bucchioniRendezvousCislunarHalo2023}.

## Representative Literature

[1] Fotiadis F, et al. Adversarial Pursuits in Cislunar Space, 2025.

[2] Pang B, et al. Multiple-Pursuer/One-Evader Orbital Pursuit-Evasion Game Based on Reachable Set Method, 2021.

[3] Chen Y, et al. Pursuit-Evasion Game with Online Planning Using Deep Reinforcement Learning, 2025.

## Organized Pages

- [Cislunar Orbital Games: Non-Cooperative Games and Accompanying Inspection](/en/research-frontiers/directions/security-governance/orbital-game/orbital-game-inspection/)
- [Artemis Program](/en/research-frontiers/directions/security-governance/orbital-game/artemis/)

## Related Directions

- [Security and Governance](/en/research-frontiers/directions/security-governance/)
- [Space Situational Awareness](/en/research-frontiers/directions/ssa/)
- [Research Directions Overview](/en/research-frontiers/directions/)
