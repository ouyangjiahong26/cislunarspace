---
title: Ground-Space Joint Orbit Determination
description: An orbit determination approach that simultaneously uses ground station observations and space-based observations to solve for spacecraft orbits. Ground stations provide absolute position and time references, while inter-satellite links, onboard GNSS, and space-based TT&C supplement observation geometry and valid arcs.
keywords: Ground-Space Joint Orbit Determination, joint orbit determination, inter-satellite link, ground station, precise orbit determination, navigation
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-13
wechatShare:
  title: Ground-Space Joint Orbit Determination
  desc: An orbit determination approach that jointly solves orbits from ground station and space-based observations.
  image: /logo.png
og:
  title: Ground-Space Joint Orbit Determination Explained | Term Definition
  description: The definition, observation data, and joint solution approach of ground-space joint orbit determination, and its difference from joint autonomous orbit determination.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Ground-Space Joint Orbit Determination Explained | Term Definition
  description: The definition, observation data, and joint solution approach of ground-space joint orbit determination, and its difference from joint autonomous orbit determination.
  image: /logo.png
permalink: /en/glossary/navigation/ground-space-joint-orbit-determination/
aliases:
  - Ground-Space Joint Orbit Determination
  - ground-space joint orbit determination
  - 星地联合精密定轨
related:
  - ref: navigation/laod
    relation: related
  - ref: navigation/cislunar-space-satellite-navigation-system
    relation: related
  - ref: navigation/deficient-rank
    relation: related
  - ref: navigation/inter-satellite-ranging
    relation: related
  - ref: navigation/orbital-amplitude
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# Ground-Space Joint Orbit Determination

## Definition

Ground-space joint orbit determination is an orbit determination approach that simultaneously uses ground station observations and space-based observations to solve for spacecraft orbits. Ground stations provide ranging, range-rate, or angle data, and space-based observations include inter-satellite links, onboard GNSS, and space-based TT&C. The two data types enter the same estimation process to jointly estimate orbital states and observation model parameters; it belongs to multi-source observation fusion orbit determination methods\cite{YangLeiKongJianMuBiaoBianMuDingGuiLiLunYuJiShuJinZhan2023}. Ground-to-space links and inter-satellite links in cislunar space are both modeled as one-way measurements, requiring clock-bias cancellation and relativistic corrections\cite{CaoJianFengDiYueKongJianDanChengCeLiangGuanCeJianMoYuSuanFaShiXian2025a}.

## Observation Data and Joint Solution

Ground stations use known station coordinates as a reference: ranging and range-rate directly constrain range and range rate along the line of sight, angle measurements constrain the line-of-sight direction, and multi-station observations can also determine the absolute position of the spacecraft in the inertial frame. Ground-based orbit determination for cislunar spacecraft commonly uses two-station tracking, and the orbit determination simulation for the Chang'e-4 relay satellite adopts this mode\cite{CaoJianFengShuangZhanGenZongMoShiXiaChangE4HaoZhongJiXingDingGuiFangZhenFenXi2019}.

Space-based observations are not limited by ground station visibility. Inter-satellite link measurements can independently support orbit computation: using only the inter-satellite link between a distant retrograde orbit satellite and a resonant orbit satellite requires an arc longer than 10 days to obtain absolute orbit accuracy better than 100 m. Adding low Earth orbit satellites shortens the arc to 5 days. Fusing the self-positioning data of low Earth orbit satellites shortens it further to 1 day\cite{CaoJianFengDiYueKongJianTanCeQiXingJianLianLuDingGuiNengLiFenXi2025}.

The two observation types are jointly processed in a unified space-time reference frame and observation model, solved by batch least squares or sequential filtering\cite{WangXiaoYaDaoHangWeiXingJingMiDingGuiJiShu2017}. Ground data anchor the solution to the Earth reference frame, while space-based data improve observation geometry, extend valid arcs, and constrain the orbit during periods when ground stations cannot see the spacecraft.

## Difference from Joint Autonomous Orbit Determination

Joint autonomous orbit determination relies only on inter-satellite measurements and orbit dynamics, without depending on the ground TT&C network; its goal is for the constellation to maintain its orbit when ground support is lost. Ground-space joint orbit determination does not presuppose independence from the ground: ground stations always provide the absolute reference, and space-based observations enhance geometry and arcs. They are two operating modes under the same measurement system, not different names for the same concept.

When only inter-satellite ranging is used, the rotational symmetry of the central body's gravitational field causes the observation information matrix to be rank-deficient, and the three orbit orientation parameters cannot be uniquely determined; see [Deficient Rank](/en/glossary/navigation/deficient-rank/). Ground ranging and range-rate from known station sites provide observation geometry asymmetric with respect to inter-satellite links, supplementing this information. Conversely, the deep-space TT&C network can support only a limited number of spacecraft simultaneously, and as cislunar missions grow, ground-based means alone cannot meet all orbit determination needs\cite{awadAutonomousSmallSatellite2023}.

## Applications in Cislunar Space

Cislunar targets are distant and ground station visible arcs are short, so ground-based tracking alone can hardly meet accuracy and timeliness requirements simultaneously. Ground-space joint orbit determination combines ground station data, inter-satellite link data, and space-based TT&C data in a joint solution, which has direct application value in cislunar precise orbit determination. Cislunar navigation constellation designs typically use inter-satellite link autonomous orbit determination to reduce ground dependence; see [Cislunar Space Satellite Navigation System](/en/glossary/navigation/cislunar-space-satellite-navigation-system/). When ground stations participate, joint orbit determination provides the absolute reference and accuracy verification.

## Related Concepts

- [Joint Autonomous Orbit Determination](/en/glossary/navigation/laod/)
- [Cislunar Space Satellite Navigation System](/en/glossary/navigation/cislunar-space-satellite-navigation-system/)
- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
- [Deficient Rank](/en/glossary/navigation/deficient-rank/)
- [Orbital Amplitude](/en/glossary/navigation/orbital-amplitude/)
- [Close-Range Rendezvous](/en/glossary/navigation/close-range-rendezvous/)
- [Reduced-Dynamic Orbit Determination](/en/glossary/navigation/reduced-dynamic-orbit-determination/)
- [Kinematic Orbit Determination](/en/glossary/navigation/kinematic-orbit-determination/)
