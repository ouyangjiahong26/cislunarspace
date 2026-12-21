---
title: Dimensionality Reduction
description: In spatial CR3BP two-impulse transfer design, by fixing the initial velocity magnitude and varying the velocity direction angle, the projection point closest to the Moon is searched on the section, thereby simplifying the coupled solution problem of three unknown parameters (initial velocity, velocity direction angle, flight time) into an estimation problem of two parameters.
keywords: dimensionality reduction, Dimensionality Reduction, orbital mechanics, basic concepts, reference frame
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Dimensionality Reduction
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Dimensionality Reduction Explained | Term Definition
  description: In spatial CR3BP two-impulse transfer design, by fixing the initial velocity magnitude and varying the velocity direction angle, the projection point closest to the Moon is searched on the section, thereby simplifying the coupled solution problem of three unknown parameters (initial velocity, velocity direction angle, flight time) into an estimation problem of two parameters.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Dimensionality Reduction Explained | Term Definition
  description: In spatial CR3BP two-impulse transfer design, by fixing the initial velocity magnitude and varying the velocity direction angle, the projection point closest to the Moon is searched on the section, thereby simplifying the coupled solution problem of three unknown parameters (initial velocity, velocity direction angle, flight time) into an estimation problem of two parameters.
  image: /logo.png
permalink: /en/glossary/fundamentals/dimensionality-reduction/
---

# Dimensionality Reduction

## Definition

In spatial circular restricted three-body problem design of a two-impulse Earth-Moon transfer, the unknowns are the initial velocity magnitude, the velocity direction angles, and the flight time. Dimensionality reduction fixes the initial velocity magnitude, varies only the direction angles, propagates the orbit to a section near the Moon, and searches the section for the projected point closest to the Moon, which turns the coupled three-parameter problem into an estimation problem in two parameters, the in-plane and out-of-plane direction angles, with the flight time read off at the closest point \cite{ZhangKeYuanXingXianZhiXingSanTiWenTiZhongShuangMaiChongDiYueZhuanYiGuiDaoSheJiYanJiu2015}.

## Physical Mechanism and Engineering Value

In a two-impulse transfer from a parking orbit, the first impulse places the spacecraft on the Earth-Moon transfer and the second brakes it near the Moon. The departure speed fixes the energy of the geocentric segment and hence how far the transfer can reach. The direction angles fix the tilt of the transfer plane relative to the lunar orbit and the position of the transfer arc relative to the Moon. The flight time decides whether the phasing of the spacecraft and the Moon matches at arrival. All three couple with the terminal constraints, so a direct three-dimensional search is expensive and the initial guess is hard to choose. Once the speed is fixed, every direction angle corresponds to one definite transfer. Integrating along the orbit to the section containing the lunar orbit and recording the closest distance to the lunar center and its epoch turns the flight time from an independent variable into a function of the direction angles, and the search space drops by one dimension. The direction-angle combinations whose closest distance approaches the lunar radius are the initial guesses for the second-stage differential correction. Initial guess generation thus becomes a scan over two angles instead of guessing a whole orbit: repeating the process for a set of speed values maps the transfer delta-v as a function of flight time and direction angle, which supports launch-window screening and comparison of transfer families at different energies.

## Related Concepts

- Moon-Centered Rotating Frame
- [Effective Pseudo-Potential](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- Specific Impulse
- Two-Body Energy with Respect to the Moon
- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
- [Grid Search](/en/glossary/fundamentals/grid-search/)
- [Cislunar Transfer Design Elements](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [Earth-Moon Transfer Orbit](/en/glossary/orbits/earth-moon-transfer-orbit/)
