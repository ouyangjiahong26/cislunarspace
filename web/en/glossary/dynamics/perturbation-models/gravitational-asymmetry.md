---
title: Gravitational Asymmetry
description: The ratio of the third-body perturbation acceleration at the probe's position to the sum of all accelerations. It is a key factor determining whether inter-satellite ranging can achieve autonomous orbit determination.
keywords: gravitational asymmetry, Gravitational Asymmetry, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Gravitational Asymmetry
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Gravitational Asymmetry Explained | Term Definition
  description: The ratio of the third-body perturbation acceleration at the probe's position to the sum of all accelerations. It is a key factor determining whether inter-satellite ranging can achieve autonomous orbit determination.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Gravitational Asymmetry Explained | Term Definition
  description: The ratio of the third-body perturbation acceleration at the probe's position to the sum of all accelerations. It is a key factor determining whether inter-satellite ranging can achieve autonomous orbit determination.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/gravitational-asymmetry/
---

# Gravitational Asymmetry

## Definition

Gravitational asymmetry is the ratio of the third-body perturbation acceleration at the probe's position to the sum of all accelerations. It measures how much dynamical information is present in inter-satellite ranging and is a key factor that decides whether autonomous orbit determination can be achieved from ranging alone \cite{HuangYongDiYueKongJianTanCeQiXingJianCeJuZiZhuDingGui2023a}.

## Physical Mechanism and Engineering Value

Inter-satellite ranging gives only the distance between two spacecraft and is blind to any acceleration they share: if both feel the same acceleration, the range change carries no dynamical information. What enters the observation is the difference between the third-body perturbation accelerations on the two spacecraft projected on the line of sight, and its fraction of the total acceleration, which is dominated by the primary's gravity, sets how sensitive the range is to the orbital state. That fraction is the gravitational asymmetry. A larger ratio means the range responds more clearly to the state and the observability of autonomous orbit determination is better. A small ratio leaves the ranging equations close to rank deficient and a ranging-only solution drifts.

In cislunar space the asymmetry varies greatly with orbit. In low Earth orbit and low lunar orbit the primary's gravity dominates and third-body perturbations are tiny by comparison, so ranging-only autonomous orbit determination barely converges. On distant retrograde orbits, libration-point orbits, and Earth-Moon transfers the pulls of Earth, Moon, and Sun have comparable weight and the asymmetry rises markedly. Analyses of ranging-based autonomous orbit determination therefore treat orbit selection and constellation geometry first, placing the two ends of a link where their asymmetries differ most, for example one spacecraft near Earth and one near the Moon, or a pair on different orbit families \cite{HuangYongDiYueKongJianTanCeQiXingJianCeJuZiZhuDingGui2023a}. The same ratio is one criterion in assessing orbit determination capability from inter-satellite links \cite{CaoJianFengDiYueKongJianTanCeQiXingJianLianLuDingGuiNengLiFenXi2025}.

## Related Concepts

- [Geocentric Celestial Reference Frame](/en/glossary/fundamentals/inertial-reference-frames/)
- Maneuver Reconstruction
- [Inner Frequencies](/en/glossary/dynamics/foundations/inner-frequencies/)
- Theory of Functional Connections
- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
- [Dynamics-Based Statistical Orbit Determination](/en/glossary/observation/dynamics-based-statistical-orbit-determination/)
