---
title: Multi-Conic Method
description: A fast orbit propagation method that divides the transfer time into several equal segments, approximates the orbital arc within each segment with a conic section, and corrects it by superposing the average perturbing acceleration of the Moon and the Sun. It is more accurate than the patched-conic method and far more computationally efficient than full numerical integration. On this basis, this article introduces an Earth oblateness (J2 term) correction, switching to J2 model extrapolation when the probe is close to Earth's center, which further improves accuracy on near-Earth arcs.
keywords: multi-conic method, Multi-Conic Method, orbital mechanics, basic concepts, reference frames
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Multi-Conic Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Multi-Conic Method Explained | Term Definition
  description: A fast orbit propagation method that divides the transfer time into several equal segments, approximates the orbital arc within each segment with a conic section, and corrects it by superposing the average perturbing acceleration of the Moon and the Sun. It is more accurate than the patched-conic method and far more computationally efficient than full numerical integration. On this basis, this article introduces an Earth oblateness (J2 term) correction, switching to J2 model extrapolation when the probe is close to Earth's center, which further improves accuracy on near-Earth arcs.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multi-Conic Method Explained | Term Definition
  description: A fast orbit propagation method that divides the transfer time into several equal segments, approximates the orbital arc within each segment with a conic section, and corrects it by superposing the average perturbing acceleration of the Moon and the Sun. It is more accurate than the patched-conic method and far more computationally efficient than full numerical integration. On this basis, this article introduces an Earth oblateness (J2 term) correction, switching to J2 model extrapolation when the probe is close to Earth's center, which further improves accuracy on near-Earth arcs.
  image: /logo.png
permalink: /en/glossary/fundamentals/multi-conic-method/
---

# Multi-Conic Method

## Definition

A fast orbit propagation method that divides the transfer time into several equal segments, approximates the orbital arc within each segment with a conic section, and corrects it by superposing the average perturbing acceleration of the Moon and the Sun. It is more accurate than the patched-conic method and far more computationally efficient than full numerical integration. On this basis, this article introduces an Earth oblateness (J2 term) correction, switching to J2 model extrapolation when the probe is close to Earth's center, which further improves accuracy on near-Earth arcs \cite{LuLinZaiRenYueQiuJiDiTanCeDiYueZhuanYiGuiDaoSheJi2021}.

## Application Value

This orbit design method can be used in cislunar missions for transfer orbit design, orbit maintenance, and mission planning, improving spacecraft performance and mission flexibility.

## Related Concepts

- Moon-Centered Rotating Frame
- [Effective Pseudo-Potential](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- Specific Impulse
- Two-Body Energy with Respect to the Moon
