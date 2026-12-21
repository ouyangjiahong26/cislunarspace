---
title: Libration Point Navigation Constellation
description: A navigation system that deploys multiple navigation satellites in cislunar libration-point orbits (such as L3, L4, and L5 Lyapunov or Vertical orbits) and DROs, using inter-satellite link ranging and gravitational asymmetry for autonomous orbit determination, covering the entire cislunar space with a small number of satellites.
keywords: libration point navigation constellation, Libration Point Navigation Constellation, autonomous navigation, inter-satellite ranging, orbit determination
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Libration Point Navigation Constellation
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Libration Point Navigation Constellation Explained | Term Definition
  description: A navigation system that deploys multiple navigation satellites in cislunar libration-point orbits (such as L3, L4, and L5 Lyapunov or Vertical orbits) and DROs, using inter-satellite link ranging and gravitational asymmetry for autonomous orbit determination, covering the entire cislunar space with a small number of satellites.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Libration Point Navigation Constellation Explained | Term Definition
  description: A navigation system that deploys multiple navigation satellites in cislunar libration-point orbits (such as L3, L4, and L5 Lyapunov or Vertical orbits) and DROs, using inter-satellite link ranging and gravitational asymmetry for autonomous orbit determination, covering the entire cislunar space with a small number of satellites.
  image: /logo.png
permalink: /en/glossary/navigation/libration-point-navigation-constellation/
---

# Libration Point Navigation Constellation

## Definition

A libration point navigation constellation deploys multiple navigation satellites in Earth-Moon libration-point orbits, such as Lyapunov or vertical orbits near L3, L4, and L5, and in distant retrograde orbits, and uses inter-satellite link ranging together with gravitational asymmetry for autonomous orbit determination, so that a small number of satellites cover the whole cislunar space \cite{liuNovelAutonomousNavigation2024}.

## Physical Mechanism and Engineering Value

The core of a libration point navigation constellation is to choose long-term stable orbits that need no station-keeping as platforms: the dynamical substitutes near the triangular libration points and the DROs are both long-term stable under the full force model, so satellites run for a long time after insertion and the constellation geometry does not drift. Orbit determination relies on range data from inter-satellite links: the navigation satellites range each other, and an onboard filter with the full force model as dynamical constraint jointly estimates all of their orbits. Because of the dynamical differences among the libration-point orbits and the DROs, the variation of the inter-satellite distances corresponds one to one to absolute positions, relative measurements become absolute orbits, and no ground tracking is needed. Simulations with a user on a translunar orbit show that with inter-satellite range errors from the meter level to the hundred-meter level the orbit determination accuracy reaches the level of the observation data, which verifies the navigation capability of the constellation \cite{liuNovelAutonomousNavigation2024}. Engineering concerns are that libration-point orbits are far from both Earth and Moon, with weak signals and a large geometric dilution of precision, so they must be combined with lunar orbits or Earth navigation constellations. The outline design of the constellation has to evaluate orbit selection, spatial coverage, dilution of precision, and signal transmission together \cite{MengYunHeDiYuePingDongDianDaoHangXingZuoDeGaiYaoSheJiYuXingNengFenXi2014a}, and studies of cislunar libration point navigation constellations further analyze orbit determination and timing performance for combinations of several libration-point orbit types \cite{JinShouCongDiYueKongJianPingDongDianDaoHangXingZuoSheJiYuXingNengYanJiu2025}.

## Related Concepts

- Linked, Autonomous, Interplanetary Satellite Orbit Navigation (LiAISON)
- Free Space Loss
- Flyby Phase
- Sum Linear Combination
- [Liaison Navigation](/en/glossary/navigation/liaison-navigation/)
- [Libration Point Navigation](/en/glossary/navigation/libration-point-navigation/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Triangular Libration Point](/en/glossary/dynamics/libration-point-orbits/triangular-libration-point/)
- [Vertical Lyapunov Orbit](/en/glossary/dynamics/libration-point-orbits/vertical-lyapunov-orbit/)
