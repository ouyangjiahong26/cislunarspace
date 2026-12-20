---
title: Linearization
description: A method that expands nonlinear terms in a Taylor series around an equilibrium point of a nonlinear system and discards higher-order small terms to obtain approximate linear equations. When linearizing the relative-motion equations under CRTBP, this article assumes that the relative distance between two spacecraft is much smaller than each one's distance to the primary body and performs a Taylor expansion of the first-order term of the gravitational potential. Linearization is a prerequisite for controller design, but it is valid only for small relative distances.
keywords: linearization, Linearization, basic concepts, propulsion, orbital mechanics, navigation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-13
wechatShare:
  title: Linearization
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Linearization Explained | Term Definition
  description: A method that expands nonlinear terms in a Taylor series around an equilibrium point of a nonlinear system and discards higher-order small terms to obtain approximate linear equations. When linearizing the relative-motion equations under CRTBP, this article assumes that the relative distance between two spacecraft is much smaller than each one's distance to the primary body and performs a Taylor expansion of the first-order term of the gravitational potential. Linearization is a prerequisite for controller design, but it is valid only for small relative distances.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Linearization Explained | Term Definition
  description: A method that expands nonlinear terms in a Taylor series around an equilibrium point of a nonlinear system and discards higher-order small terms to obtain approximate linear equations. When linearizing the relative-motion equations under CRTBP, this article assumes that the relative distance between two spacecraft is much smaller than each one's distance to the primary body and performs a Taylor expansion of the first-order term of the gravitational potential. Linearization is a prerequisite for controller design, but it is valid only for small relative distances.
  image: /logo.png
permalink: /en/glossary/fundamentals/linearization/
---

# Linearization

## Definition

A method that expands nonlinear terms in a Taylor series around an equilibrium point of a nonlinear system and discards higher-order small terms to obtain approximate linear equations. When linearizing the relative-motion equations under CRTBP, this article assumes that the relative distance between two spacecraft is much smaller than each one's distance to the primary body and performs a Taylor expansion of the first-order term of the gravitational potential. Linearization is a prerequisite for controller design, but it is valid only for small relative distances \cite{WangYuYuanDiYueKongJianHangTianQiRaoFeiJieJinGenZongKongZhi2018}.

## Application Value

This control method is widely used in orbit keeping, attitude control, and rendezvous and docking. By solving for the feedback gain matrix, real-time regulation of the spacecraft state can be achieved, ensuring the precision and stability of orbital maneuvers.

## Related Concepts

- Scheduled and Pinpoint Landing
- [Surface of Section (SOS)](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
