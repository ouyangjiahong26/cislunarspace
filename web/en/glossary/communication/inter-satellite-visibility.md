---
title: Inter-Satellite Visibility
description: The line-of-sight geometric connectivity state between two space vehicles that is free of celestial-body occlusion and satisfies antenna pointing limits.
keywords: Inter-Satellite Visibility, line-of-sight geometry, inter-satellite link, occlusion analysis
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-13
wechatShare:
  title: Inter-Satellite Visibility Geometry Analysis
  desc: Satellite line-of-sight visibility and link windows under multi-body motion in cislunar space.
  image: /logo.png
permalink: /en/glossary/communication/inter-satellite-visibility/
---

# Inter-Satellite Visibility

## Definition

At a given spatial coordinate frame and epoch, the geometric condition in which the line-of-sight vector between two vehicles is not occluded by the physical cross-sections of Earth, the Moon, or other celestial bodies, and the relative bearing satisfies the onboard antenna field of view and angular rate limits \cite{DuLanYuanXingXianZhiXingSanTiWenTiXiaHaloRaoYueGuiDaoDeXingJianCeJuDingGui2013}.

## Physical Mechanism and Engineering Value

Satellites in cislunar space mostly reside in large-scale non-Keplerian three-body orbits, and their orbital geometric configurations vary drastically. Computing inter-satellite visibility windows requires jointly solving the numerical three-body dynamics and celestial cross-section collision equations. Visibility analysis is the basic input for constructing inter-satellite ranging networks, autonomous time synchronization, and distributed inter-satellite tracking and control, directly determining the update frequency of relay routing topology and communication protocol design \cite{xingmingliVisibilityAnalysisCislunar2024}.

## Related Concepts

- [Inter-Satellite Link](/en/glossary/communication/relay-communication/)
- [Access Time](/en/glossary/observation/access-time/)
- [Hybrid Communication-Navigation Constellation](/en/glossary/communication/hybrid-communication-navigation-constellation/)
