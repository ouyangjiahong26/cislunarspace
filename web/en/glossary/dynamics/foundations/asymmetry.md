---
title: Asymmetry
description: A quantitative metric for gravitational asymmetry, defined as the ratio of the magnitude of the third-body perturbation acceleration to the sum of the magnitudes of all accelerations, ranging from 0 to 1; larger values indicate stronger gravitational asymmetry.
keywords: asymmetry, Asymmetry, dynamics, control, optimization, stability analysis
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Asymmetry
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Asymmetry Explained | Term Definition
  description: A quantitative metric for gravitational asymmetry, defined as the ratio of the magnitude of the third-body perturbation acceleration to the sum of the magnitudes of all accelerations, ranging from 0 to 1; larger values indicate stronger gravitational asymmetry.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Asymmetry Explained | Term Definition
  description: A quantitative metric for gravitational asymmetry, defined as the ratio of the magnitude of the third-body perturbation acceleration to the sum of the magnitudes of all accelerations, ranging from 0 to 1; larger values indicate stronger gravitational asymmetry.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/asymmetry/
---

# Asymmetry

## Definition

Asymmetry is a quantitative metric of gravitational asymmetry. It is defined as the ratio of the magnitude of the third-body perturbation acceleration to the sum of the magnitudes of all accelerations, lies between 0 and 1, and grows with the strength of the asymmetry of the field \cite{HuangYongDiYueKongJianTanCeQiXingJianCeJuZiZhuDingGui2023a}.

## Physical Mechanism and Engineering Value

Near the Earth the central gravity dominates and the perturbing accelerations from the Moon and the Sun account for a tiny share, so the asymmetry is close to 0. The field is then nearly symmetric about the center. A constellation can be translated or rotated as a whole with almost no change in inter-satellite ranges, so ranging alone cannot fix the absolute position of the constellation. This is why satellites near the Earth cannot determine their orbits autonomously from inter-satellite ranging alone. Deeper in cislunar space the accelerations due to the Earth and the Moon become comparable, the share of the third-body perturbation rises, the asymmetry moves towards 1, the symmetry is broken, and changes in inter-satellite range begin to carry information about the absolute orbit.

The metric is therefore used to screen regions suited to autonomous orbit determination from inter-satellite ranging. Regions near the libration points and the distant retrograde orbit have higher asymmetry and are candidates for cislunar navigation constellations. Simulations show that the strength of the asymmetry and the strength of the dynamical constraints are the two main factors governing orbit determination accuracy, and that meter-level ranging suffices in high-asymmetry regions. The ratio depends on the choice of central body, so values computed in the geocentric and selenocentric frames differ, and comparisons must be made in one frame.

## Related Concepts

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Coriolis Theorem](/en/glossary/dynamics/foundations/coriolis-theorem/)
- Velocity Function
- [Gravitational Asymmetry](/en/glossary/dynamics/perturbation-models/gravitational-asymmetry/)
- [Gravitational Asymmetry at Libration Points](/en/glossary/fundamentals/gravitational-asymmetry-at-libration-points/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
