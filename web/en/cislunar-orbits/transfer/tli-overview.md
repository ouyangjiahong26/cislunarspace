---
title: TLI Overview
description: The principles, launch windows, energy budget, and typical mission parameter analysis of Trans-Lunar Injection (TLI).
wechatShare:
  title: TLI Overview
  desc: The principles, launch windows, energy budget, and typical mission parameter analysis of Trans-Lunar Injection (TLI).
  image: /logo.png
keywords: TLI, Trans-Lunar Injection, launch window, C3, hyperbolic excess velocity, Apollo, Chang'e
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/transfer/tli-overview/
---

> Author: 天疆说
>
> Editing source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# TLI Overview

## Definition

TLI, Trans-Lunar Injection, is the first major maneuver of a cislunar mission, sending the spacecraft from a near-Earth parking orbit into a cislunar transfer orbit. The TLI maneuver is usually performed in a low Earth parking orbit (LEO) or a high elliptical orbit, using a rocket upper stage or the spacecraft's main engine to provide the required $\Delta V$.

Historically, missions that performed TLI maneuvers include: the Apollo crewed lunar missions, the Chang'e series lunar probes, the SLIM lunar lander, and various deep-space exploration missions \cite{genovaTransfersTLILunar2024,MengZhanFengChangEWuHaoRenWuYueDiZhuanYiGuiDaoSheJiYuShiJian2021}.

## Launch Window

The TLI launch window is determined by Earth-Moon geometry, with main considerations including:

### Lunar Phase

The optimal TLI launch window occurs when the Moon is near perigee, when the Moon is closest to Earth and the required transfer energy is lowest. The lunar phase, i.e., the angle relative to the Sun, is also an important parameter: the ideal launch timing is when the Moon's position in the sky favors observation and communication.

### Frequency of Launch Opportunities

Due to the orbital period relationship of the Earth-Moon system, suitable TLI launch windows appear about every 14-15 days, i.e., half a synodic month. This is because after each launch, one must wait for the Moon to move to a suitable position to arrive with optimal energy \cite{ChenTianJiKaoLuHuanYueJiaoHuiYueShuDeDiYueZhuanYiGuiDaoSheJi2023}.

### Cost of Window Deviation

If the launch timing deviates from the optimal window, then:

- Transfer energy $C_3$ increases, possibly reaching -0.3 km$^2$/s$^2$ or higher
- Transfer time changes, possibly extending or shortening
- The phase at lunar arrival is unfavorable, affecting rendezvous and docking or landing

## Energy Budget

TLI energy demand is characterized by the hyperbolic excess velocity $C_3$:

$$C_3 = v^2 - \frac{2\mu_E}{r}$$

Starting from a 185 km altitude circular LEO, where $v \approx 7.8$ km/s, entering a cislunar transfer orbit requires increasing velocity at perigee by about 3.1 km/s, corresponding to $C_3$ of about $-2.0$ to $-1.0$ km$^2$/s$^2$ \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}. Note that the transfer orbit does not reach escape velocity; its apogee remains within cislunar space, which is precisely the essential difference between TLI and an escape maneuver:

$$\Delta V_{TLI} \approx 3.1 \text{ km/s}$$

| Mission | LEO Parking Orbit | TLI ΔV | Remarks |
| ------ | ------------- | --------- | ------ |
| Apollo 11 | 185 km | ~3.05 km/s | Saturn V third stage |
| Chang'e-5 | 190 km | ~3.0 km/s | Orbiter + returner |
| SLIM | 190 km | ~3.1 km/s | Small lander |

## Post-Launch Path

Typical TLI launch sequence:

1. LEO insertion: the launch vehicle places the spacecraft into the parking orbit
2. Checkout and wait: perform system checks in LEO and wait for the appropriate launch window
3. TLI maneuver: the upper stage or main engine ignites, providing $\Delta V \approx 3.1$ km/s
4. Upper stage separation: the transfer stage separates from the spacecraft
5. Mid-course correction: depending on error propagation, 1-2 trajectory corrections may be performed, each with $\Delta V$ of about 1 to 50 m/s \cite{LiHaiYangZaiRenDengYueZhuanYiGuiDaoPianChaiChuanBoFenXiYuZhongTuXiuZhengFangFaGaiShu2017,ZhaoYuHuiDiYueZhuanYiGuiDaoWuChaiFenXiHeZhongTuXiuZheng2011}.
6. Lunar arrival: reach the lunar sphere of influence, about 64,000 km, and prepare for orbit insertion

## Launch Window Planning Tools

Modern mission planning uses tools such as GMAT and STK for TLI launch window optimization:

- GMAT: NASA's open-source orbit design tool supporting TLI optimization and pork-chop plot generation
- STK Satellite Tool Kit: AGI's professional orbit analysis software, providing high-precision window calculation
