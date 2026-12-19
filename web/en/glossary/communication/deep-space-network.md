---
title: Deep Space Network
description: A tracking, telemetry, and command communications network composed of ground deep-space stations distributed across different longitudes, providing tracking measurements for probes beyond the Moon and cislunar targets. It obtains orbit information through two-way coherent ranging and Doppler and long-baseline interferometry, and is the primary ground-based tracking and control means for cislunar missions; its capacity is limited, so related missions have developed space-based tracking and autonomous navigation.
keywords: Deep Space Network, DSN, deep-space tracking and control network, ground tracking and control, deep-space station, two-way ranging
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Deep Space Network
  desc: A deep-space tracking, telemetry, and command communications network composed of ground deep-space stations.
  image: /logo.png
og:
  title: Deep Space Network Explained | Term Definition
  description: A tracking, telemetry, and command communications network composed of ground deep-space stations, providing tracking measurement and navigation support for targets beyond the Moon and cislunar targets.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Deep Space Network Explained | Term Definition
  description: A tracking, telemetry, and command communications network composed of ground deep-space stations, providing tracking measurement and navigation support for targets beyond the Moon and cislunar targets.
  image: /logo.png
permalink: /en/glossary/communication/deep-space-network/
aliases:
  - Deep Space Network
  - DSN
  - Deep Space Tracking and Control Network
related:
  - ref: communication/space-based-tracking-station
    relation: related
  - ref: navigation/doppler-velocity-measurement
    relation: related
  - ref: navigation/deep-space-navigation-constellation
    relation: related
  - ref: navigation/laod
    relation: related
  - ref: navigation/vlbi
    relation: related
---

# Deep Space Network

> Author: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

The Deep Space Network (DSN) is a tracking, telemetry, and command communications network composed of ground deep-space stations distributed at different longitudes, providing tracking measurement and navigation support for probes beyond the Moon and cislunar targets. A single deep-space station can observe only when the target passes over it; the network stitches observations from multiple stations into continuous arcs and determines spacecraft orbits from radio measurements \cite{devraDeepSpaceNetwork2025}.

## Network Composition

NASA's Deep Space Network consists of three station sites, located at Goldstone, California, USA; Madrid, Spain; and Canberra, Australia. The three stations are spread across longitudes, Earth's rotation determines when a target passes over them, and single-station observations are also constrained by elevation thresholds; once networked, observations can be handed over between visibility arcs \cite{devraDeepSpaceNetwork2025}.

China's deep-space tracking and control network was built in phases according to a global layout, undertaking tracking, telemetry, and command communications for the lunar exploration program and subsequent planetary exploration missions \cite{WuWeiRenZhongGuoShenKongCeKongWangXianZhuangYuZhanWang2020}. In the Chang'e-4 mission, the Jiamusi and Kashi deep-space stations carried out interferometric measurements of the Queqiao relay satellite, providing angle observations for the Earth-Moon transfer phase, the Moon-to-L2 transfer phase, and the halo orbit formation phase \cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}.

## Measurement Regime

The main observables of the Deep Space Network are two-way coherent ranging and Doppler. The ground station transmits an uplink carrier, the spacecraft coherently transponds it, and the downlink signal is compared with the ground frequency reference to obtain range and range rate; the onboard clock does not enter the two-way observation \cite{nebeleckyTrackingBiasEstimation2024}.

Long-baseline interferometry supplements angle information. Two deep-space stations simultaneously receive the same signal and obtain delay and delay rate; joint solution with ranging and Doppler can constrain the orbit. In the orbit determination evaluation of the Chang'e-4 relay satellite, the root-mean-square residuals of S-band ranging, Doppler, VLBI delay, and delay rate were approximately 0.53 m, 0.37 mm/s, 1.16 ns, and 0.67 ps/s, respectively \cite{qinOrbitTrackingData2019}. In the Queqiao mission, the deep-space network delay observation precision was about 3 ns \cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}.

## Use in Cislunar Missions

The P1 probe of the ARTEMIS mission first maintained an Earth-Moon L2 Lissajous orbit and then transferred to an L1 Lissajous orbit, while the P2 probe entered an L1 Lissajous orbit; both used Deep Space Network tracking data for orbit determination and orbit maintenance \cite{woodardOrbitDeterminationSpacecraft2011}.

Orbit determination for Gateway's near-rectilinear halo orbit uses Deep Space Network tracking as its baseline. The perilune dynamics of a near-rectilinear halo orbit change rapidly, and the geometry of ranging relative to orbital motion yields low observability over some arcs, so ranging biases directly affect orbit determination accuracy \cite{nebeleckyTrackingBiasEstimation2024,newmanStationkeepingOrbitDetermination2018}. To relieve scheduling pressure on the Deep Space Network, some studies use optical measurements of lunar craters to supplement Deep Space Network tracking \cite{newmanAttitudeControlOrbit2019}.

The capacity of the Deep Space Network is one of the constraints on cislunar missions. The Deep Space Network is increasingly congested and oversubscribed in scheduling, and can support only a small number of spacecraft simultaneously \cite{volleExaminingFeasibilityRelativeonly2018,awadAutonomousSmallSatellite2023}. This constraint has driven the development of autonomous navigation and inter-satellite measurement schemes \cite{awadAutonomousSmallSatellite2023,volleExaminingFeasibilityRelativeonly2018}.

## Conceptual Distinction

The difference between the Deep Space Network and a space-based tracking station lies in where the measurement node is located. Deep Space Network ground stations are limited by Earth's rotation, weather, and elevation; space-based tracking stations place tracking equipment in orbit to supplement observations for arcs that the ground network cannot cover \cite{LiYanHuaTianJiCeKongXiTongYingYongFaZhanQuShiTanTao2012}.

The Deep Space Network and a deep-space navigation constellation are two types of facilities. The former is a ground-based tracking, telemetry, and command communications network providing tracking measurements and navigation support; the latter is a satellite constellation deployed near libration points that autonomously provides navigation services.

In terminology, "Deep Space Network" refers to the ground tracking and control network, not to a communications network formed by inter-satellite links, which is generally called a relay network.

## Related Concepts

- [Space-based Tracking Station](/en/glossary/communication/space-based-tracking-station/)
- [Doppler Velocity Measurement](/glossary/navigation/doppler-velocity-measurement/)
- [deep space navigation constellation](/glossary/navigation/deep-space-navigation-constellation/)
- [Joint Autonomous Orbit Determination](/glossary/navigation/laod/)
- [Very Long Baseline Interferometry](/glossary/navigation/vlbi/)
