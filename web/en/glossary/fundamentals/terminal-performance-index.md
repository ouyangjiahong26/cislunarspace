---
title: Terminal Performance Index
description: A weighted objective function measuring the quality of the terminal state in soft landing. The paper defines Omega as the weighted sum of the absolute values of the terminal velocity components and the absolute values of position deviations in each direction (k1|VxL(tf)|+k2|VyL(tf)|+k3|VzL(tf)|+k4|xL(tf)-xLr|+k5|yL(tf)-yLr|+k6|zL(tf)-zLr|). During the sweep method solution process, this function is optimized by minimizing it with the initial values of the costate variables as parameters.
keywords: terminal performance index, Terminal Performance Index, celestial mechanics, coordinate system, orbital elements
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Terminal Performance Index
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Terminal Performance Index Explained | Term Definition
  description: A weighted objective function measuring the quality of the terminal state in soft landing. The paper defines Omega as the weighted sum of the absolute values of the terminal velocity components and the absolute values of position deviations in each direction (k1|VxL(tf)|+k2|VyL(tf)|+k3|VzL(tf)|+k4|xL(tf)-xLr|+k5|yL(tf)-yLr|+k6|zL(tf)-zLr|). During the sweep method solution process, this function is optimized by minimizing it with the initial values of the costate variables as parameters.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Terminal Performance Index Explained | Term Definition
  description: A weighted objective function measuring the quality of the terminal state in soft landing. The paper defines Omega as the weighted sum of the absolute values of the terminal velocity components and the absolute values of position deviations in each direction (k1|VxL(tf)|+k2|VyL(tf)|+k3|VzL(tf)|+k4|xL(tf)-xLr|+k5|yL(tf)-yLr|+k6|zL(tf)-zLr|). During the sweep method solution process, this function is optimized by minimizing it with the initial values of the costate variables as parameters.
  image: /logo.png
permalink: /en/glossary/fundamentals/terminal-performance-index/
---

# Terminal Performance Index

## Definition

A weighted objective function measuring the quality of the terminal state in soft landing. The paper defines Omega as the weighted sum of the absolute values of the terminal velocity components and the absolute values of position deviations in each direction (k1|VxL(tf)|+k2|VyL(tf)|+k3|VzL(tf)|+k4|xL(tf)-xLr|+k5|yL(tf)-yLr|+k6|zL(tf)-zLr|). During the sweep method solution process, this function is minimized with the initial values of the costate variables as parameters, thereby obtaining the optimal solution satisfying the terminal constraints. The weighting coefficients ki reflect the relative importance of each terminal error term \cite{ZhouJingYangYueQiuTanCeQiRuanZhaoLuJingQueJianMoJiZuiYouGuiDaoSheJi2007}.

## Application Value

This fundamental concept is a theoretical basis for cislunar orbital mechanics and mission analysis. A correct understanding of its meaning is important for orbit design, mission planning, and performance evaluation.

## Related Concepts

- Analytic Hierarchy Process
- [Costate Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Delta-v](/en/glossary/fundamentals/delta-v/)
- Continued Fraction
