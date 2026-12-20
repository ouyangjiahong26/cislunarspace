---
title: Cislunar Low-Energy Transfer Orbit Research
description: Representative literature on cislunar low-energy transfer orbit design and applications, providing an index for orbit design research
keywords: cislunar low-energy transfer orbit, low-energy transfer, Halo orbit, Lissajous orbit, orbit design
author: 天疆说
date: 2026-03-07
lastUpdated: '2026-10-01'
permalink: /en/research-frontiers/directions/orbit-design/low-energy-transfer/
wechatShare:
  title: Cislunar Low-Energy Transfer Orbit Research
  desc: Quickly understand representative literature on cislunar low-energy transfer orbit design.
  image: /logo.png
og:
  title: Cislunar Low-Energy Transfer Orbit Research
  description: Representative literature on cislunar low-energy transfer orbit design and applications, providing an index for orbit design research
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cislunar Low-Energy Transfer Orbit Research
  description: Representative literature on cislunar low-energy transfer orbit design and applications, providing an index for orbit design research
  image: /logo.png
---

## Research Background

Low-energy transfer orbits are one of the key enabling technologies for cislunar missions. A traditional Hohmann transfer requires a relatively large velocity increment of about 3.2 km/s, whereas using invariant manifold structures in three-body dynamics can significantly save fuel\cite{ZhengYueDiYueSanTiXiTongDiNengZhuanYiGuiDaoSheJiYuKongZhi2019}.

The core idea of low-energy transfer is to exploit dynamics near libration points: in the CRTBP framework, a family of periodic or quasi-periodic orbits exists around libration points, especially L1 and L2, such as halo orbits and Lissajous orbits. The stable and unstable manifolds of these orbits form tubes in phase space that naturally connect different regions\cite{ZhangHanQingLiYongPingDongDianLiuXingSheJiDiYueZhuanYiGuiDaoDeYanJiu2011}.

## Key Technologies

### Invariant Manifolds and Transfer Orbit Design

- Stable manifolds: trajectories moving along stable manifolds naturally approach the target orbit
- Unstable manifolds: trajectories moving along unstable manifolds naturally depart the current orbit
- Manifold patching: patching the unstable manifold of the departure orbit with the stable manifold of the arrival orbit enables low-energy transfer orbit design

### Lissajous Relay Station Scheme

Using Lissajous orbits as relay stations enables more flexible orbit design:

- Lissajous orbits are quasi-periodic and have a larger amplitude range than halo orbits\cite{YuHuiChangJiYuLissajousZhongZhuanZhanDeDiNengZhuanYiGuiDaoSheJiYuYingYong2025}
- The manifold network of Lissajous orbits can cover a broader range of transfer needs
- Suitable for mission scenarios such as space stations and communication relays at Earth-Moon L1/L2
- Orbit selection also extends to space astronomy missions; the survey of cislunar orbits for telescope and starshade observatories is an example\cite{genszlerSurveyingOrbitsCislunar2026}

### Orbit Optimization Methods

Low-energy transfer orbit design usually involves multi-objective optimization problems:

- Minimize total velocity increment Δv
- Minimize transfer time
- Satisfy launch window constraints
- Consider station-keeping requirements

Common methods include shooting, differential evolution, and multi-objective genetic algorithms. In cislunar L1 low-energy transfer design, Qiao Chenyuan and Yang Leping used a four-impulse optimization model to handle the large search space and numerous local extrema\cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024}. Under a real ephemeris model, long-duration mission orbits can also use multiple shooting patching to construct reference orbits covering the spacecraft lifetime\cite{ZhuYanWeiXingLiMoXingXiaJiYuDuoChongDaBaPinJieDeChangQiJinZhiXianYunGuiDaoSheJiFangFa2026}.

---

Related Links

- [Orbit Design and Optimization](./README.md): return to the direction home page
- [Orbit Parameter Characterization](./orbit-characterization.md): related sub-direction
