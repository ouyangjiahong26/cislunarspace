---
title: DRO Engineering Applications
description: Engineering applications and ΔV budget analysis of distant retrograde orbits in scenarios such as contingency return, relay communication, and formation flying.
wechatShare:
  title: DRO Engineering Applications
  desc: Engineering applications and ΔV budget analysis of distant retrograde orbits in scenarios such as contingency return, relay communication, and formation flying.
  image: /logo.png
keywords: DRO applications, contingency return, relay communication, formation flying, CAPSTONE, Artemis
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-15
permalink: /en/cislunar-orbits/dro/applications/
---

> Author of this article: 天疆说
>
> Editing source of this article: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# DRO Engineering Applications

## Contingency Return Orbit

A unique application of DRO is as a contingency return orbit (Contingency Return Orbit). In cislunar space missions, if a spacecraft malfunctions and needs to return to Earth urgently, DRO provides a low-ΔV return corridor \cite{zhangTransfersDistantRetrograde2020,BaoYinHeXiDiYueKongJianDROHangBanHuaWangFanZhuanYiDuoMaiChongGuiJiYouHua2025}.

The typical ΔV budget from DRO to atmospheric reentry is about 400-600 m/s, lower than the 600-900 m/s required to return from NRHO. This is because DRO itself is closer to Earth than the L1 NRHO, and its orbital geometry makes the return transfer more direct.

## Relay and Communication

DRO has relay communication advantages for certain specific missions:

- Large field-of-view coverage: DRO's high orbital position enables it to simultaneously see a relatively large area of Earth and the Moon \cite{kechichianSolarSurveillanceZone2005}
- Continuous visibility: for certain specific geometric configurations, DRO can provide continuous visibility of polar regions
- Low-interference environment: compared with LEO, DRO is less affected by Earth's shadow

However, DRO's coverage of the lunar far side is inferior to that of L2 NRHO, which limits its application as a lunar far-side relay.

## Formation and Constellations

Multi-spacecraft cooperation is another application direction of DRO. Multiple spacecraft operating on DRO can:

- Use DRO's inherent stability to reduce the ΔV required for formation maintenance \cite{YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023}.
- Realize formation flying missions, such as synthetic aperture radar and gravitational wave detection
- Form constellation structures to improve coverage or redundancy \cite{JiaoRongChangJiYuDROLEOXingZuoDeBeiDouWeiXingZiZhuDingGuiYuShouShi2026}.

The DRO-A/B twin satellites of the Chinese Academy of Sciences (CAS) Strategic Priority Program adopt this approach: after launch and insertion in March 2024, the two satellites separated into a formation in August of the same year to verify formation flying and measurement technologies on Earth-Moon DRO \cite{ZhangRuYueDiYueKongJianDROJinJuChiBianDuiXingJianCeLiangXiangDuiDingGui2025}.

## Typical Mission Cases

### Artemis I

NASA's Artemis I was carried out in 2022 and is the most direct example of a DRO engineering application: the uncrewed Orion spacecraft flew around the Moon for 25.5 days on a distant retrograde-like orbit, setting the record for the farthest deep-space flight of a crew-rated spacecraft. This mission directly verified the operational characteristics of such orbits in the real ephemeris environment.

### CAS DRO-A/B Twin Satellites

The DRO-A/B twin satellites of the Chinese Academy of Sciences Strategic Priority Program were launched in March 2024. During launch, the upper stage malfunctioned; the satellites entered their planned orbits after ground-assisted orbit-raising maneuvers. In August of the same year, the two satellites separated into a formation and are still operating in orbit. This is China's first batch of on-orbit verification missions on Earth-Moon DRO orbits \cite{fengDetectorPerformanceGammaray2024}.

## Trade-offs with the NRHO Option

During the Gateway planning phase, the DRO and NRHO options were compared \cite{PengQiBoYueQiuKongJianZhanTingBoGuiDaoXuanZeFenXi2022}. DRO wins on inherent stability and lower maintenance cost. NRHO wins on polar accessibility: its low perilune and the fact that it hovers over the lunar south pole for most of each period make it suitable for crewed lunar landing transit. NASA ultimately selected NRHO for Gateway. Artemis I used a DRO-like orbit around the Moon; the two have distinct roles rather than being simple substitutes for each other.
