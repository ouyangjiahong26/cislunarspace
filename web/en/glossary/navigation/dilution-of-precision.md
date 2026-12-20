---
title: Dilution of Precision (DOP)
description: A dimensionless factor in satellite navigation positioning that measures how much the spatial geometry of observed satellites amplifies positioning error, defined by the diagonal elements of the inverse normal matrix of the observation matrix and categorized by estimated component into geometric, position, horizontal, vertical, and time dilution of precision.
keywords: dilution of precision, DOP, Dilution of Precision, geometric dilution of precision, GDOP, position dilution of precision, PDOP, navigation, constellation coverage
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-13
wechatShare:
  title: Dilution of Precision (DOP)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Dilution of Precision Explained | Term Definition
  description: A dimensionless factor in satellite navigation positioning that measures how much the spatial geometry of observed satellites amplifies positioning error, defined by the diagonal elements of the inverse normal matrix of the observation matrix and categorized by estimated component into geometric, position, horizontal, vertical, and time dilution of precision.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Dilution of Precision Explained | Term Definition
  description: A dimensionless factor in satellite navigation positioning that measures how much the spatial geometry of observed satellites amplifies positioning error, defined by the diagonal elements of the inverse normal matrix of the observation matrix and categorized by estimated component into geometric, position, horizontal, vertical, and time dilution of precision.
  image: /logo.png
permalink: /en/glossary/navigation/dilution-of-precision/
aliases:
  - 精度衰减因子
  - 精度因子
  - Dilution of Precision
  - DOP
  - 几何精度因子
  - 几何精度衰减因子
  - Geometric Dilution of Precision
  - GDOP
  - 位置精度因子
  - Position Dilution of Precision
  - PDOP
  - 水平精度因子
  - Horizontal Dilution of Precision
  - HDOP
  - 垂直精度因子
  - Vertical Dilution of Precision
  - VDOP
  - 时间精度因子
  - Time Dilution of Precision
  - TDOP
related:
  - ref: navigation/grid-division-method
    relation: related
  - ref: navigation/navigation-constellation
    relation: related
  - ref: navigation/lgps
    relation: related
  - ref: navigation/pnt
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# Dilution of Precision (DOP)

## Definition

Dilution of precision (DOP) is a dimensionless factor in satellite navigation positioning that measures how much the spatial geometry of observed satellites amplifies positioning error. After linearizing pseudorange observations at the user position,

$$y = Hx + \varepsilon,$$

where $x$ is the position and receiver clock bias to be estimated, $y$ is the pseudorange residual, each row of $H$ consists of the unit line-of-sight vector from the user to one satellite and the clock-bias coefficient, and $\varepsilon$ is ranging noise. The covariance of the equal-weight least-squares solution is

$$\operatorname{Cov}(\hat{x}) = \sigma^2 (H^{\mathrm{T}}H)^{-1},$$

where $\sigma$ is the standard deviation of the user equivalent range error (UERE)\cite{kaplanUnderstandingGPSPrinciples2006,teunissenSpringerHandbookGlobal2017}. The square matrix $Q=(H^{\mathrm{T}}H)^{-1}$ depends only on the geometric distribution of satellites relative to the user, not on ranging accuracy. DOP is the square root of the corresponding diagonal elements of $Q$, and positioning error equals the corresponding DOP multiplied by ranging error. The worse the satellite geometry, the larger the diagonal elements of $Q$, and the same ranging accuracy yields larger positioning error.

## Component Composition

According to the state components involved in the inversion, DOP is divided into geometric, position, horizontal, vertical, and time dilution of precision. Let the diagonal elements of the position block of $Q$ be $q_{xx}$, $q_{yy}$, $q_{zz}$, and the clock-bias diagonal element be $q_{tt}$; then

$$\mathrm{GDOP}=\sqrt{q_{xx}+q_{yy}+q_{zz}+q_{tt}},$$

$$\mathrm{PDOP}=\sqrt{q_{xx}+q_{yy}+q_{zz}},$$

$$\mathrm{TDOP}=\sqrt{q_{tt}}.$$

Geometric dilution of precision (GDOP) accounts for both three-dimensional position and receiver clock bias, reflecting the overall geometric amplification of the positioning solution. Position dilution of precision (PDOP) accounts only for three-dimensional position, and time dilution of precision (TDOP) only for clock bias. Rotating the position covariance into the local east-north-up frame with diagonal elements $q_{EE}$, $q_{NN}$, $q_{UU}$ yields horizontal dilution of precision (HDOP) and vertical dilution of precision (VDOP):

$$\mathrm{HDOP}=\sqrt{q_{EE}+q_{NN}}, \qquad \mathrm{VDOP}=\sqrt{q_{UU}}.$$

The corresponding error relations are $\sigma_{3D}=\mathrm{PDOP}\cdot\sigma$, $\sigma_{H}=\mathrm{HDOP}\cdot\sigma$, $\sigma_{V}=\mathrm{VDOP}\cdot\sigma$, and $\sigma_{t}=\mathrm{TDOP}\cdot\sigma$. With four unknowns (three-dimensional position and clock bias), at least four satellites are required. If the user and four satellites are coplanar, or the four line-of-sight directions are nearly collinear, the observation matrix approaches singularity, the diagonal elements of $Q$ grow sharply, and DOP diverges. For four-satellite positioning, GDOP increases as the volume of the tetrahedron formed by the endpoints of the four line-of-sight unit vectors decreases, so configuration optimization seeks line-of-sight directions spread uniformly in space.

## Use in Cislunar Space Missions

The navigation geometry in cislunar space differs from near-Earth GNSS. When receiving Earth GNSS signals directly, visible satellites are concentrated within a narrow angular cone in the Earth direction, and users on transfer arcs see fewer satellites, so DOP is noticeably larger for the same ranging accuracy. Constellation configuration design therefore takes DOP as a core evaluation metric.

First, constellation coverage assessment. The grid division method statistically counts visible multiplicity and DOP time series at discrete cislunar grid points over time, uses the time fraction of GDOP or PDOP against a threshold to judge whether a configuration meets navigation requirements, and then optimizes orbit types, satellite numbers, and phase distribution accordingly\cite{JinShouCongDiYueKongJianPingDongDianDaoHangXingZuoSheJiYuXingNengYanJiu2025}. Resonant-orbit constellation design likewise first builds DOP and spatial zoning models, then screens resonant-orbit combinations by orbit type, and evaluates the navigation performance of each combination with DOP\cite{heDesignCislunarNavigation2025}.

Second, configuration comparison. An NRHO-based Lunar Global Positioning System achieves GDOP within 3 in lunar high-latitude and polar regions, with continuous coverage and positioning accuracy superior to Halo-orbit constellations of the same scale\cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}. The construction route for near-Moon space constellations uses fourfold lunar surface coverage and the GDOP time fraction as navigation performance criteria; the final 21-satellite configuration keeps GDOP no greater than 5 for at least 72% of the time at any point on the lunar surface\cite{chenOrbitDesignMethod2024}.

Third, enhancement of observation geometry. When receiving GNSS signals directly in cislunar space, visible satellites have poor geometric distribution and DOP degrades; [highly elliptical orbits (HEO)](/en/glossary/other/heo/) can enhance the constellation and improve observation geometry\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}. In sequential estimation such as extended Kalman filtering, the compression of position covariance by the measurement update is likewise determined jointly by observation matrix geometry and ranging noise, so DOP can serve as a quick indicator of measurement geometry quality.

## Related Concepts

- [Grid Division Method](/en/glossary/navigation/grid-division-method/)
- [Navigation Constellation](/en/glossary/navigation/navigation-constellation/)
- [Lunar Global Positioning System (LGPS)](/en/glossary/navigation/lgps/)
- [Positioning, Navigation and Timing (PNT)](/en/glossary/navigation/pnt/)
- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
- [Reduced-Dynamic Orbit Determination](/en/glossary/navigation/reduced-dynamic-orbit-determination/)
- [Kinematic Orbit Determination](/en/glossary/navigation/kinematic-orbit-determination/)
