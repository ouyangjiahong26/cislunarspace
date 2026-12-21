---
title: Phasing Loop Transfer
description: A transfer strategy that splits the Earth-Moon departure energy into several small burns separated by Earth orbits, reducing gravity loss per burn.
keywords: Phasing Loop Transfer, orbit, periodic orbit, transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Phasing Loop Transfer
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Phasing Loop Transfer Explained | Terminology Definition
  description: A transfer strategy that splits the Earth-Moon departure energy into several small burns separated by Earth orbits, reducing gravity loss per burn.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Phasing Loop Transfer Explained | Terminology Definition
  description: A transfer strategy that splits the Earth-Moon departure energy into several small burns separated by Earth orbits, reducing gravity loss per burn.
  image: /logo.png
permalink: /en/glossary/orbits/phasing-loop-transfer/
---

## Definition

A phasing loop transfer splits the energy needed for an Earth-Moon transfer into several small-thrust burns applied while the spacecraft orbits Earth. After each burn the spacecraft flies several revolutions before the next burn, until the apogee is raised to the lunar orbit. Compared with a single large direct-transfer impulse, it trades longer flight time for lower gravity loss and smaller individual burns \cite{CaoPengFeiChangEWuHaoTanCeQiDuoQuanDiaoXiangDiYueZhuanYiYingJiGuiDaoSheJiYuFenXi2022}.

## Physical Mechanism and Engineering Value

Gravity loss is approximately $\Delta v_{loss}\approx\dfrac{1}{2}g_0\tau\sin^2\gamma$, depending on burn duration $\tau$ and flight-path angle $\gamma$. Splitting one large impulse into several short burns near perigee keeps gravity loss small, and the total velocity increment approaches the ideal value. The cost is a transfer time extended by days to weeks and the navigation and control error introduced by each burn. Chang'e 5 used a phasing transfer with multiple burns to enter the Earth-Moon transfer orbit, an engineering precedent for multi-revolution staged burns. Design trades the number of revolutions, burn locations, and flight time.

## Related Concepts

- Planar Distant Retrograde Orbit
- Periselene
- [Axial Resonant Orbit](/en/glossary/orbits/axial-orbit/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Earth-Moon Transfer Orbit](/en/glossary/orbits/earth-moon-transfer-orbit/)
- [Tsiolkovsky Rocket Equation](/en/glossary/fundamentals/tsiolkovsky-rocket-equation/)
