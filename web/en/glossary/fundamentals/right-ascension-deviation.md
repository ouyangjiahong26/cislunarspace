---
title: Right Ascension Deviation
description: The difference in right ascension between a spacecraft and a target celestial body in the geocentric equatorial inertial coordinate system. The first layer of the hierarchical search uses near-zero right ascension deviation and declination deviation as the rendezvous condition, ensuring that the Earth-Moon transfer orbit is aimed in the direction of the Moon.
keywords: right ascension deviation, Right Ascension Deviation, basic theory, orbital mechanics, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Right Ascension Deviation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Right Ascension Deviation Explained | Term Definition
  description: The difference in right ascension between a spacecraft and a target celestial body in the geocentric equatorial inertial coordinate system. The first layer of the hierarchical search uses near-zero right ascension deviation and declination deviation as the rendezvous condition, ensuring that the Earth-Moon transfer orbit is aimed in the direction of the Moon.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Right Ascension Deviation Explained | Term Definition
  description: The difference in right ascension between a spacecraft and a target celestial body in the geocentric equatorial inertial coordinate system. The first layer of the hierarchical search uses near-zero right ascension deviation and declination deviation as the rendezvous condition, ensuring that the Earth-Moon transfer orbit is aimed in the direction of the Moon.
  image: /logo.png
permalink: /en/glossary/fundamentals/right-ascension-deviation/
---

# Right Ascension Deviation

## Definition

Right ascension deviation is the difference between the right ascension of the geocentric position vector of a spacecraft and that of the target body, usually the Moon in an Earth-Moon transfer, in the geocentric equatorial inertial frame. It measures the angular separation of the two directions along right ascension. In the first layer of the hierarchical search, near-zero right ascension and declination deviations serve as the rendezvous condition that keeps the transfer aimed at the Moon \cite{GaoYuDongDiYueKongJianFeiXingGuiDaoFenCengSouSuoSheJi2006}.

## Physical Mechanism and Engineering Value

Right ascension deviation depends only on direction, not on the range to the Moon, so it isolates the geometric question of whether the spacecraft and the Moon lie on the same line of sight from the range and velocity constraints. In the first layer of the hierarchical search, the geocentric segment from the parking orbit is propagated to the intended arrival epoch under the two-body assumption and only the right ascension and declination of the spacecraft and the Moon are compared. When both deviations vanish the spacecraft is regarded as heading toward the lunar center, which screens candidates quickly. The second layer then satisfies the real constraints such as perilune altitude and inclination near those candidates with a Lambert solution or differential correction in a higher-fidelity model. Because the right ascension of the Moon keeps changing, the deviation is a function of the arrival epoch, so the launch-window search reduces to scanning a few parameters. Right ascension is measured along the equator, and converting it into a true angular distance requires the cosine of the declination, so judging the two deviations separately controls the correction direction better than a single total angular separation.

## Related Concepts

- [Differential Correction Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- Laval Nozzle
- [Lagrange Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- Orbital Elements
- [Declination Deviation](/en/glossary/fundamentals/declination-deviation/)
- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
- [Launch Window](/en/glossary/fundamentals/launch-window/)
- [Cislunar Transfer Design Elements](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
