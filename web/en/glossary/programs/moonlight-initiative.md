---
title: Moonlight Initiative
description: An ESA-led lunar communication and navigation service program. It first validates communication and GNSS navigation near the Moon through the Lunar Pathfinder relay, then deploys four satellites in elliptical frozen orbits to form a lunar constellation, providing data relay as well as positioning, navigation, and timing services for regions such as the lunar south pole, and interoperates with the LunaNet framework.
keywords: Moonlight Initiative, lunar communication and navigation service, LCNS, Lunar Pathfinder, integrated communication and navigation, lunar south pole, elliptical frozen orbit
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Moonlight Initiative
  desc: An ESA-led lunar communication and navigation service program covering the Lunar Pathfinder relay and a lunar communication and navigation constellation.
  image: /logo.png
og:
  title: Moonlight Initiative Explained | Terminology Definition
  description: An ESA-led lunar communication and navigation service program that first validates communication and GNSS navigation through the Lunar Pathfinder relay, then deploys a lunar constellation to provide data relay and positioning, navigation, and timing services.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Moonlight Initiative Explained | Terminology Definition
  description: An ESA-led lunar communication and navigation service program covering the Lunar Pathfinder relay and a lunar communication and navigation constellation.
  image: /logo.png
permalink: /en/glossary/programs/moonlight-initiative/
aliases:
  - Moonlight Initiative
  - Moonlight
  - 月光倡议
  - 月光计划
related:
  - ref: communication/lunar-communications-relay
    relation: related
  - ref: communication/hybrid-communication-navigation-constellation
    relation: related
  - ref: programs/lunar-segment-constellation
    relation: related
  - ref: navigation/lunar-global-positioning-satellite-constellation
    relation: related
  - ref: programs/lunar-landing-window
    relation: related
  - ref: programs/orbit-selection-evaluation
    relation: related
---

# Moonlight Initiative

## Definition

The Moonlight Initiative is a program proposed by ESA to establish a Lunar Communication and Navigation Service (Lunar Communication and Navigation Service, LCNS) system and related infrastructure, with the goal of supporting future government and commercial lunar exploration missions and cultivating the lunar economy as lunar activity grows\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}. The program plans to deploy a group of communication and navigation satellites around the Moon to provide data relay and positioning, navigation, and timing (Positioning, Navigation and Timing, PNT) services for lunar surface facilities and circumlunar spacecraft. Unlike the TT&C links carried by a single mission, such systems operate independently as infrastructure serving multiple spacecraft, which can reduce the communication and navigation terminals of user spacecraft and lower the cost and barrier of lunar exploration missions\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}.

## System Composition and Planning

Lunar Pathfinder is the precursor mission of the program. In 2018, ESA signed a commercial lunar mission support service cooperation agreement with Surrey Satellite Technology Ltd of the UK, which develops and launches the communication relay satellite; in 2021, ESA signed its first commercial lunar service contract to purchase its communication services and carry payloads on board. The satellite carries ESA's NaviMoon receiver to detect weak GPS and Galileo signals and verify GNSS navigation capability near the Moon. Lunar Pathfinder is fully incorporated into the Moonlight Initiative as a precursor mission and will later be integrated into the service network\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}.

According to the public plan of 2024, the LCNS constellation consists of four spacecraft operating in highly eccentric lunar orbits with a semi-major axis of about 9750 km, providing continuous PNT service for the lunar south pole region for at least 15 h per day. ESA plans to achieve initial operating capability in 2027, when at least one spacecraft broadcasts an augmented forward signal, and full operating capability in 2030\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}. A 2025 study describes the constellation orbit as an Elliptical Lunar Frozen Orbit (ELFO), using four satellites to cover the lunar southern hemisphere, and proposes a semi-autonomous orbit determination architecture that jointly processes GNSS pseudorange, pseudorange rate, and inter-satellite Doppler measurements; inter-satellite links improve autonomy while reducing dependence on ground TT&C for time synchronization and telemetry and telecommand\cite{tartagliaSemiautonomousNavigationLunarConstellation2025}.

## Integrated Communication and Navigation and Interoperability

The Moonlight Initiative designs communication and navigation within the same space segment and ground segment, following the integrated communication and navigation development path. NASA's LunaNet, ESA's Moonlight Initiative, and JAXA's lunar navigation satellite system together form the cooperation basis for the Lunar Augmented Navigation Service (Lunar Augmented Navigation Service, LANS); the three parties plan to conduct the first lunar PNT interoperability demonstration in 2028, and the related systems follow the LunaNet interoperability specifications\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}. On the ground segment side, Kongsberg Satellite Services, as a member of the team led by Surrey, studies the ground segment plan, planning a dedicated lunar communication ground network consisting of three stations to provide ground network support for lunar missions across all phases from launch to lunar surface operations\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}.

Unlike general [Lunar Segment Constellation](/en/glossary/programs/lunar-segment-constellation/) schemes that rely on Halo orbits around the L1 and L2 libration points, the Moonlight Initiative service constellation adopts elliptical frozen orbits, prioritizing coverage of the lunar southern hemisphere with fewer satellites, with the engineering focus on commercial delivery and interoperability of communication and navigation services.

## Related Concepts

- [Lunar Communications Relay](/en/glossary/communication/lunar-communications-relay/)
- [Hybrid Communication and Navigation Constellation](/en/glossary/communication/hybrid-communication-navigation-constellation/)
- [Lunar Segment Constellation](/en/glossary/programs/lunar-segment-constellation/)
- [Lunar Global Positioning Satellite Constellation](/en/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [Lunar Landing Window](/en/glossary/programs/lunar-landing-window/)
- [Orbit Selection Evaluation](/en/glossary/programs/orbit-selection-evaluation/)
