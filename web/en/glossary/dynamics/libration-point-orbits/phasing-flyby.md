---
title: Phasing Flyby
description: A strategy that uses repeated flybys assisted by a body's gravity to adjust orbital phase. In cislunar transfers with a high Jacobi constant (low energy), the phasing flyby is one of the main means of connecting Earth and the Moon. The flyby body can be Earth or the Moon, and repeated close passes gradually change the orbit shape.
keywords: Phasing Flyby, Phasing Flyby, orbital dynamics, multibody problem, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Phasing Flyby
  desc: A one-stop learning resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Phasing Flyby Explained | Term Definition
  description: A strategy that uses repeated flybys assisted by a body's gravity to adjust orbital phase. In cislunar transfers with a high Jacobi constant (low energy), the phasing flyby is one of the main means of connecting Earth and the Moon. The flyby body can be Earth or the Moon, and repeated close passes gradually change the orbit shape.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Phasing Flyby Explained | Term Definition
  description: A strategy that uses repeated flybys assisted by a body's gravity to adjust orbital phase. In cislunar transfers with a high Jacobi constant (low energy), the phasing flyby is one of the main means of connecting Earth and the Moon. The flyby body can be Earth or the Moon, and repeated close passes gradually change the orbit shape.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/phasing-flyby/
---

# Phasing Flyby

## Definition

A phasing flyby is a strategy that uses one or more close flybys under a body's gravity to adjust orbital phase. In cislunar transfers with a high Jacobi constant (low energy) it is one of the main means of connecting Earth and the Moon: the flyby body can be Earth or the Moon, and repeated close passes gradually change the orbital period and shape until the spacecraft meets the Moon at the right time \cite{andersonSurveyBallisticTransfers2012}.

## Physical Mechanism and Engineering Value

A spacecraft on a low-energy transfer has a small velocity relative to the Moon, so a flyby changes its geocentric orbital energy only modestly but shifts the orbital period enough to matter. Accumulated over a few revolutions the shift moves the time at which the spacecraft returns to the Moon's vicinity forward or backward, which is what phasing means. In design, the perilune altitude and B-plane angle at the flyby are the search variables, forward and backward integration checks whether the arcs before and after the flyby satisfy the departure and arrival constraints, and multiple flybys are patched at the flyby points \cite{gonzalez-franquesaMultilunarflybyTrajectoriesUsing2021}.

In engineering a phasing flyby connects a low-energy Earth-departure arc to a lunar capture arc without an extra impulse and can adjust the perilune position and inclination before arrival. The price is a flight time that grows by whole revolutions, a launch window more sensitive to the Sun-Earth-Moon phase, and amplified errors near the flyby, which demands accurate navigation. In the survey of ballistic transfers to the lunar surface such flybys link the low-energy transfer to the required surface arrival conditions \cite{andersonSurveyBallisticTransfers2012}.

## Related Concepts

- Lunar Fly-by Method
- Maximum-Energy Escape Trajectory
- [Backward Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/solar-perturbation-lga/)
- [Lunar Flyby and Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/lunar-flyby/)
- [Gravity Assist / Swingby](/en/glossary/orbits/gravity-assist-swingby/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
