---
title: Nondimensionalization / Normalized Units
description: 'Scaling the variables of the equations of motion with characteristic mass, characteristic length, and characteristic time so that they take a dimensionless form. After nondimensionalization the CR3BP depends on only a single parameter: the mass ratio μ. Covers the standard convention for the Earth-Moon system (characteristic length taken as the mean distance between the two primaries, characteristic time chosen so that the mean motion n = 1, characteristic mass taken as the sum of the masses of the two primaries) and the resulting normalized units of distance, time, and velocity.'
keywords: nondimensionalization, normalized units, characteristic quantities, mass parameter, CR3BP, Earth-Moon system, dimensional analysis, canonical units
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Nondimensionalization / Normalized Units
  desc: Scaling the equations of motion with characteristic mass, length, and time reduces the CR3BP to a dimensionless form with a single parameter μ, with Earth-Moon canonical units included.
  image: /logo.png
og:
  title: Nondimensionalization / Normalized Units Explained | Term Definition
  description: 'Scaling the variables of the equations of motion with characteristic mass, characteristic length, and characteristic time so that they take a dimensionless form. After nondimensionalization the CR3BP depends on only a single parameter: the mass ratio μ. Covers the standard convention for the Earth-Moon system and the resulting normalized units of distance, time, and velocity.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Nondimensionalization / Normalized Units Explained | Term Definition
  description: 'Scaling the variables of the equations of motion with characteristic mass, characteristic length, and characteristic time so that they take a dimensionless form. After nondimensionalization the CR3BP depends on only a single parameter: the mass ratio μ. Covers the standard convention for the Earth-Moon system and the resulting normalized units of distance, time, and velocity.'
  image: /logo.png
permalink: /en/glossary/fundamentals/nondimensionalization/
---

# Nondimensionalization / Normalized Units

## Definition

Nondimensionalization is the scaling of the physical variables in the equations of motion by characteristic quantities of the same dimension, so that the new variables carry no units. In the restricted three-body problem, nondimensionalization absorbs all dimensional constants, leaving the equations with only a single dimensionless parameter: the mass ratio $\mu = m_2/(m_1 + m_2)$. The scaled set of variables is called normalized units (normalized/canonical/dimensionless units).

## Choice of Characteristic Quantities

The CR3BP convention (Szebehely 1967, §1.5)\cite{szebehelyTheoryOrbitRestricted1967}:

- Characteristic mass: $m^* = m_1 + m_2$ (the sum of the masses of the two primaries), so $\mu = m_2/m^*$.

- Characteristic length: $l^* = $ the (mean) distance between the two primaries.

- Characteristic time: chosen so that the mean motion of the secondary body around the primary equals 1, i.e. $t^* = 1/n$, where $n = \sqrt{G(m_1 + m_2)/(l^*)^3}$ is the dimensional mean motion. By Kepler's third law, $G(m_1 + m_2) t^{*2}/l^{*3} = 1$, so the gravitational constant becomes 1 in the new system of units.

After this transformation, the two primaries lie at $(-\mu, 0, 0)$ and $(1-\mu, 0, 0)$, the synodic frame has angular velocity 1, and the equations of motion take the standard CR3BP form depending explicitly only on $\mu$ (see [Equations of Motion](/en/glossary/fundamentals/eom/))\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Normalized Units for the Earth-Moon System

Taking the Earth-Moon mean distance $l^* \approx 384{,}400$ km and $\mu \approx 0.0121506$ gives:

- Unit length $l^* \approx 3.844 \times 10^5$ km.

- Unit time $t^* = 1/n \approx 3.752 \times 10^5$ s $\approx 4.342$ days (one revolution of the two primaries about each other corresponds to $2\pi$ time units).

- Unit velocity $v^* = l^*/t^* \approx 1.025$ km/s.

Values differ slightly among references, mainly because $l^*$ may be taken as the semimajor axis or the instantaneous distance, and because of the adopted Earth-Moon mass ratio. The modern DE440-based value of $\mu$ is about 0.012150585 \cite{LiXingMingDiYueZhouQiGuiDaoDuiDiYueL1YuL2FuJinHaloGuiDaoDeKeJianXingFenXi2024,ZhangChenJiYuShuZhiYanTuoDeRiYueZongHeJieLiDRORuGuiCeLue2024}.

## Why Nondimensionalize

Nondimensionalization has three benefits. (i) Universality: a single parameter $\mu$ describes every Earth-Moon-like, Sun-Earth-like, or Sun-Jupiter-like system, so results can be transferred directly by scaling. (ii) Numerical stability: with $l^*$ and $t^*$ as working units, position, velocity, and time are all $O(1)$, and floating-point cancellation in long-arc integrations is suppressed. (iii) Conceptual clarity: the relative importance of the terms in the equations of motion (Coriolis vs. gravity vs. centrifugal) can be read directly from the dimensionless form.

A common misreading: the dimensionless equations do not assume that the true distance between the two primaries is some physical unit length (Szebehely 1967, §1.5)\cite{szebehelyTheoryOrbitRestricted1967}. They hold for any physical system; only the scaling relations differ. To return to physical quantities, simply multiply back by $l^*$, $t^*$, and $v^*$.

## Related Concepts

- [Equations of Motion and State Equations](/en/glossary/fundamentals/eom/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
