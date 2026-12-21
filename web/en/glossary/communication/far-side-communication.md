---
title: Far Side Communication
description: Direct communication between the lunar far side and Earth achieved through an Earth-Moon L2 halo-orbit relay satellite.
keywords: Far Side Communication, communication, inter-satellite link, navigation signal
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Far Side Communication
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Far Side Communication Explained | Term Definition
  description: Direct communication between the lunar far side and Earth achieved through an Earth-Moon L2 halo-orbit relay satellite.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Far Side Communication Explained | Term Definition
  description: Direct communication between the lunar far side and Earth achieved through an Earth-Moon L2 halo-orbit relay satellite.
  image: /logo.png
permalink: /en/glossary/communication/far-side-communication/
---

# Far Side Communication

## Definition

Far side communication is the link between the lunar far side and Earth achieved through a relay satellite on an Earth-Moon L2 halo orbit: the far side never faces Earth, ground stations cannot see it directly, and a relay on the far side must forward the signals \cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}.

## Physical Mechanism and Engineering Value

The Moon is tidally locked to Earth, so its far side never turns toward Earth. Radio waves travel in straight lines and the Moon's body blocks the line of sight between the far side and Earth, so ground stations can neither see nor track far-side landers and rovers. The remedy is to place a relay satellite beyond the Moon on the far side, near Earth-Moon L2 on the extension of the Earth-Moon line: from there it sees both the far surface and Earth, amplifies the lander's signal, and forwards it to the ground. A halo orbit is chosen rather than hovering at L2 itself, first because L2 is unstable and cannot be held, and second because the orbit's amplitude keeps the satellite off the Earth-Moon line and avoids interference on the space-Earth link when the Sun lies near the Earth direction. Station-keeping is essential or the satellite drifts away along the unstable direction.

The link is usually a bent-pipe forward from lander to relay and relay to ground station, though the relay may also demodulate and re-modulate. The relay provides measurements as well: its Doppler and ranging can position far-side targets, which gives bent-pipe navigation \cite{LeiWenYingDiYueL2ZhongJiXingDanXingDuoYuanZhuanFaYueQiuBeiMianWanGuanDaoHang2020}. Chang'e-4 soft-landed on the lunar far side and relied on the Queqiao relay satellite for communication with Earth. Its mission design gives the overall relay orbit and link scheme \cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017,Wang2020}. Engineering weighs coverage duty cycle, link budget, antenna pointing, solar-conjunction interruption, and relay lifetime. The development and prospect of Chinese lunar relay communication satellites extend the technique to constellations that combine communication, navigation, and measurement \cite{zhangDevelopmentProspectChinese2021}.

## Related Concepts

- Beam Width Angle
- Inter-Satellite Link
- Age of Information
- Newton's Law of Gravitation
- [Lunar Relay Communication Satellite Architecture](/en/glossary/communication/lunar-relay-communication-satellite-architecture/)
- [L2 Point Relay Communication](/en/glossary/communication/l2-point-relay-communication/)
- [Chang'e 4](/en/glossary/programs/change-4/)
