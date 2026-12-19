---
title: Space-based Tracking Station
description: A tracking, telemetry, and command (TT&C) node deployed in orbit that provides tracking and orbit measurement, telemetry, and command transmission for other spacecraft. It can be built on relay satellites, low-Earth-orbit satellites, or cislunar libration-point orbit satellites, supplementing the arcs that ground-based TT&C networks cannot cover for cislunar spacecraft, and supporting orbit determination, time synchronization, and target cataloging.
keywords: space-based TT&C station, space-based tracking station, Space-based Tracking Station, space-based TT&C, relay satellite, inter-satellite measurement link, TT&C coverage
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Space-based Tracking Station
  desc: A TT&C node on an orbital platform that handles tracking and orbit measurement, telemetry, and command transmission.
  image: /logo.png
og:
  title: Space-based Tracking Station Explained | Term Definition
  description: A tracking, telemetry, and command (TT&C) node deployed in orbit that provides tracking and orbit measurement, telemetry, and command transmission for other spacecraft.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Space-based Tracking Station Explained | Term Definition
  description: A tracking, telemetry, and command (TT&C) node deployed in orbit that provides tracking and orbit measurement, telemetry, and command transmission for other spacecraft.
  image: /logo.png
permalink: /en/glossary/communication/space-based-tracking-station/
aliases:
  - Space-based Tracking Station
  - Space-based Tracking Station
related:
  - ref: communication/relay-communication
    relation: related
  - ref: communication/l2-point-relay-communication
    relation: related
  - ref: navigation/aod
    relation: related
  - ref: observation/dynamics-based-statistical-orbit-determination
    relation: related
  - ref: communication/deep-space-network
    relation: related
---

# Space-based Tracking Station

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

A tracking, telemetry, and command (TT&C) node deployed in orbit that provides tracking and orbit measurement, telemetry, and command transmission for other spacecraft, usually consisting of one satellite or a group of satellites. It moves TT&C equipment from the ground to a space platform, so that the TT&C link is no longer limited by Earth's curvature, atmospheric attenuation, or ground-station placement. The English name Space-based Tracking Station emphasizes the tracking and measurement function, while the Chinese term 测控 (tracking, telemetry, and command) covers both telemetry and command transmission\cite{LiYanHuaTianJiCeKongXiTongYingYongFaZhanQuShiTanTao2012}.

## Physical Mechanism and Engineering Value

The platform of a space-based tracking station can be a relay satellite in geostationary orbit, a low-Earth-orbit satellite, or a satellite in a cislunar libration-point orbit or in a periodic orbit such as a distant retrograde orbit or a near-rectilinear halo orbit. Relay satellites forward TT&C signals through space-ground links; after multiple relay satellites are networked, they can cover most arcs of low-Earth-orbit spacecraft. When a low-Earth-orbit platform serves as a space-based tracking station, it first receives GNSS navigation signals to complete its own real-time orbit determination and time service, then establishes an inter-satellite ranging link with a cislunar spacecraft and uses its own high-precision state to solve the target orbit\cite{jinghuiSpacebasedOrbitDetermination2023}. A libration-point orbit platform can serve both the lunar far side and cislunar targets, and can combine inter-satellite links with observations such as X-ray pulsar timing to achieve autonomous time synchronization\cite{tengAutonomousTimeSynchronization2025}.

Compared with ground stations, the measurement link of a space-based tracking station does not pass through the atmosphere and is unaffected by tropospheric delay and ionospheric disturbance; the invisible intervals for cislunar targets are shorter and the measurement geometry changes faster, which helps improve the convergence speed and accuracy of orbit determination. After multiple space-based tracking stations are networked, they can carry out space-based optical observation and dynamic statistical orbit determination of non-cooperative targets for cislunar target cataloging and situational awareness\cite{chenResearchObservationMechanism2025}. Development directions of space-based TT&C systems include anti-jamming and anti-interception, higher code-rate transmission, and multi-user networking\cite{LiYanHuaTianJiCeKongXiTongYingYongFaZhanQuShiTanTao2012}.

## Use in Cislunar Missions

Lunar far-side landing missions rely on relay satellites deployed near the Earth-Moon L2 point as space-based tracking stations to provide Earth-facing TT&C and data forwarding for landers and rovers; the Chang'e-4 mission used the Queqiao-1 relay satellite for this role\cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}. In mission planning for crewed lunar landing and lunar research stations, space-based tracking stations are used to fill the coverage gaps of the ground deep-space TT&C network on the lunar far side and to provide continuous links for lunar surface facilities and circumlunar spacecraft.

Low-Earth-orbit space-based tracking stations can provide rapid orbit determination and time synchronization for cislunar spacecraft; libration-point platforms can undertake autonomous time synchronization for navigation constellations; and distant retrograde orbit and near-rectilinear halo orbit platforms can undertake cislunar target cataloging. The three types of platforms are combined according to mission coverage requirements to form an integrated space-ground TT&C network.

## Related Concepts

- [Relay Communication](/en/glossary/communication/relay-communication/)
- [L2 Point Relay Communication](/en/glossary/communication/l2-point-relay-communication/)
- [Autonomous Orbit Determination](/glossary/navigation/aod/)
- [Dynamics-Based Statistical Orbit Determination](/glossary/observation/dynamics-based-statistical-orbit-determination/)
- [Deep Space Network](/en/glossary/communication/deep-space-network/)
