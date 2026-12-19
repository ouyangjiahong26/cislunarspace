---
title: L2 Near-Rectilinear Halo Orbit
description: Geometric characteristics, dynamical constraints, and lunar far-side communication applications of near-rectilinear halo orbits about the Earth-Moon L2 point.
wechatShare:
  title: L2 Near-Rectilinear Halo Orbit
  desc: Geometric characteristics, dynamical constraints, and lunar far-side communication applications of near-rectilinear halo orbits about the Earth-Moon L2 point.
  image: /logo.png
keywords: L2 NRHO, L2 halo orbit, Earth-Moon L2 point, lunar far-side communications
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/nrho/l2-nrho/
---

> Article author: 天疆说
>
> Article edit source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# L2 Near-Rectilinear Halo Orbit

## Location and Geometry

The Earth-Moon L2 libration point lies on the Earth-Moon line in the direction extending outward from the Earth-Moon barycenter, about 115% of the Earth-Moon distance from Earth, i.e., about 448,800 km. Like L1, L2 is a balance point of Earth's and Moon's gravity, but it lies on the outer side of the Moon.

The geometry of the L2 NRHO is similar to that of the L1 NRHO: the spacecraft oscillates back and forth near the L2 point along a near-rectilinear trajectory in the synodic frame. The main difference from the L1 NRHO lies in its gravitational environment: L2 is on the lunar far side, farther from Earth and closer to deep space, which directly affects its communications, tracking, and radiation environment\cite{zimovanCharacteristicsDesignStrategies2017}.

## Comparison with the L1 NRHO

| Feature | L1 NRHO | L2 NRHO |
| ------ | ---------- | ---------- |
| Distance from Earth | ~326,400 km | ~448,800 km |
| One-way communication delay | ~1.1 s | ~1.5 s |
| Lunar far-side coverage | Fair | Excellent, because it lies on the lunar far side |
| Solar radiation interference | Moderate | Higher |
| Typical use | Earth-Moon round trips, Gateway parking | Lunar far-side communications, relay |

## Dynamical Characteristics

The dynamical constraints of the L2 NRHO are basically the same as those of the L1 NRHO: conservation of the CR3BP Jacobi constant $C_J$ constrains the existence range of the orbit family. However, because L2 is farther from the Moon, its gravitational potential barrier is weaker, and the L2 NRHO is generally slightly more sensitive to perturbations than the L1 NRHO, especially showing a more pronounced response to solar gravitational perturbations.

The L2 NRHO also enjoys the polar coverage advantage brought by near-polar geometry; its stability analysis must be numerically verified using a real ephemeris model such as JPL DE440 or higher precision\cite{ZhuYanWeiXingLiMoXingXiaJiYuDuoChongDaBaPinJieDeChangQiJinZhiXianYunGuiDaoSheJiFangFa2026}.

## Design Constraints

The design constraints of the L2 NRHO are similar to those of the L1 NRHO, but additionally require consideration of:

1. Solar interference: the L2 direction is more susceptible to solar activity, and the effect of solar radiation pressure on stationkeeping must be specifically modeled
2. Communication geometry: the L2 NRHO provides better coverage of the lunar far side than L1, but Earth visibility is blocked by the Moon during some phases
3. Transfer corridor: the design of transfer corridors from the L2 NRHO to the lunar south/north pole must account for lunar surface shadow periods

## Lunar Far-Side Communication Applications

The most important application value of the L2 southern-family NRHO lies in its ability to provide communications support for lunar south pole and far-side missions. Hovering over the lunar south pole for most of each period, the spacecraft can:

- See the lunar south pole landing zone and part of the lunar far side over long periods
- Provide a relay concept reference for lunar landing missions such as Chang'e 4/6; the Queqiao relay satellite actually adopts a large-amplitude Earth-Moon L2 halo orbit, the most famous engineering application of similar geometry, whose orbit determination relies on joint long-arc tracking by the deep-space network and VLBI\cite{CaoJianFengShuangZhanGenZongMoShiXiaChangE4HaoZhongJiXingDingGuiFangZhenFenXi2019}
- Support continuous observation and communication relay of lunar surface resources
