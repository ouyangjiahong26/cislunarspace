---
title: Third-Body Perturbation
description: The perturbation of a spacecraft's orbit caused by the gravitational attraction of a third body (such as the Sun or Moon) other than the central body and the spacecraft. In the text, the parking orbit segment accounts for the third-body perturbations of the Sun and Moon, and the Earth-Moon segment likewise includes their effects; this is a necessary term in precision orbit calculation.
keywords: orbit, dynamics, control, stability
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Third-Body Perturbation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Third-Body Perturbation Explained | Term Definition
  description: The perturbation of a spacecraft's orbit caused by the gravitational attraction of a third body (such as the Sun or Moon) other than the central body and the spacecraft. In the text, the parking orbit segment accounts for the third-body perturbations of the Sun and Moon, and the Earth-Moon segment likewise includes their effects; this is a necessary term in precision orbit calculation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Third-Body Perturbation Explained | Term Definition
  description: The perturbation of a spacecraft's orbit caused by the gravitational attraction of a third body (such as the Sun or Moon) other than the central body and the spacecraft. In the text, the parking orbit segment accounts for the third-body perturbations of the Sun and Moon, and the Earth-Moon segment likewise includes their effects; this is a necessary term in precision orbit calculation.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/third-body-perturbation/
---

# Third-Body Perturbation

## Definition

A third-body perturbation is the gravitational perturbation on a spacecraft's orbit caused by a body other than the central body and the spacecraft, such as the Sun or the Moon. In cislunar orbit design the parking-orbit segment includes the third-body perturbations of the Sun and the Moon, the Earth-Moon transfer segment likewise includes them, and they are necessary terms in precision orbit computation and long-term evolution analysis \cite{GaoYuDongDiYueKongJianFeiXingGuiDaoFenCengSouSuoSheJi2006}.

## Physical Mechanism and Engineering Value

The relative acceleration from a third body is the difference between a direct term, the third body's pull on the spacecraft, and an indirect term, its pull on the central body, which must be subtracted because the orbit is described relative to the central body. The magnitude scales with the ratio of the spacecraft's distance from the central body to the third body's distance. For near-Earth orbits the Moon and the Sun are the main third bodies, for lunar orbits the Earth and the Sun, while in the middle of cislunar space no central body dominates and three- or four-body models are used instead of perturbation expansions.

In engineering, numerical integration takes third-body positions from planetary ephemerides and adds them as point masses to the force model, and the dynamics of the perturbed Lambert problem must likewise carry this term \cite{criscolaApplicationTheoryFunctional2024}. For long-term analysis, averaging turns the perturbation into secular rates of the orbital elements used to evaluate eccentricity and inclination evolution, orbit lifetime, and stability boundaries \cite{nieSemianalyticalModelThirdbody2019}. Solar perturbation also markedly alters motion near the Earth-Moon collinear points \cite{nicholsonEffectSolarPerturbation1967}, turning the periodic orbits of the circular model into quasi-periodic ones, one reason libration point orbits must be differentially corrected and station-kept in an ephemeris model.

## Related Concepts

- [L4](/en/glossary/dynamics/foundations/l4/)
- In-Plane Component
- Hill's Equations
- [Jacobi Energy](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Indirect Gravitational Perturbation](/en/glossary/dynamics/perturbation-models/indirect-gravitational-perturbation/)
- [Solar Gravity](/en/glossary/dynamics/perturbation-models/solar-gravity/)
- [Full Force Model](/en/glossary/dynamics/perturbation-models/full-force-model/)
- [Jacobi Decomposition](/en/glossary/dynamics/libration-point-orbits/jacobi-decomposition/)
