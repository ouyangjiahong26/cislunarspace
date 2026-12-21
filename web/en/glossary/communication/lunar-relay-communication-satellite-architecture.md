---
title: Lunar Relay Communication Satellite Architecture
description: A communication network composed of multiple satellites operating in Earth-Moon libration-point orbits, intended to provide continuous communication coverage for the lunar south pole.
keywords: Lunar Relay Communication Satellite Architecture, communication, signal, link
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lunar Relay Communication Satellite Architecture
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lunar Relay Communication Satellite Architecture Explained | Term Definition
  description: A communication network composed of multiple satellites operating in Earth-Moon libration-point orbits, intended to provide continuous communication coverage for the lunar south pole.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar Relay Communication Satellite Architecture Explained | Term Definition
  description: A communication network composed of multiple satellites operating in Earth-Moon libration-point orbits, intended to provide continuous communication coverage for the lunar south pole.
  image: /logo.png
permalink: /en/glossary/communication/lunar-relay-communication-satellite-architecture/
---

# Lunar Relay Communication Satellite Architecture

## Definition

A lunar relay communication satellite architecture is a communication network made up of several satellites in Earth-Moon libration-point orbits, intended to provide continuous communication coverage for the lunar south pole.

## Physical Mechanism and Engineering Value

The lunar south pole lies near the limb of the Moon as seen from Earth. Landing sites and rovers deep inside polar craters are blocked by terrain and often cannot see Earth, and a single relay in Earth orbit cannot cover them for long. Halo or Lissajous orbits near Earth-Moon L2 suspend a relay on the far side, so that it sees the far side and the south polar rim together with Earth, which makes them the basic orbit family for relay constellations. The orbit amplitude sets how far the relay can sit off the Earth-Moon line, both to avoid interference when the Earth and Sun directions coincide and to keep enough elevation toward the south pole. A single L2 relay leaves gaps in south pole coverage, so the architecture uses several satellites complementary in amplitude or phase, or combines libration-point orbits with large elliptical frozen orbits, to raise availability and lower the age of information \cite{zhangDevelopmentProspectChinese2021,yuanAgeCislunarCommunication2024}.

Architecture design fixes the number of satellites, orbit family and amplitude, phasing, the split between inter-satellite and ground links, data rate, and availability targets. The link budget is dominated by free-space propagation loss, the range changes with orbital phase, and the antenna beam width must cover the whole service area. Designing an orbital infrastructure that guarantees continuous communication to the lunar south pole region is the direct goal of such architectures \cite{trabacchinDesignOrbitalInfrastructure2025}, and orbit analysis and design for Earth-Moon L2 relay satellites give concrete amplitude, phase, and keeping strategies \cite{GaoShanDiYueLaGeLangRiL2DianZhongJiXingGuiDaoFenXiYuSheJi2017}. Libration-point orbits can serve as long-term parking points and relay platforms in lunar exploration, and relay satellites reach them by low-energy or low-thrust transfers \cite{ozimekLowthrustTransfersEarthmoon2010}.

## Related Concepts

- Free-space Propagation Loss
- Scheduling Strategy
- [Earth-Halo-Moon Relay Path (EHM Path)](/en/glossary/communication/ehm/)
- [Far Side Communication](/en/glossary/communication/far-side-communication/)
- [L2 Point Relay Communication](/en/glossary/communication/l2-point-relay-communication/)
- [Heterogeneous Relay Constellation](/en/glossary/communication/heterogeneous-relay-constellation/)
- [Lunar Communications Relay](/en/glossary/communication/lunar-communications-relay/)
