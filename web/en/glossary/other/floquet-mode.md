---
title: Floquet Mode Method
description: A detailed explanation of the definition, basic principles, and application of the Floquet mode method to libration point orbit maintenance
keywords: Floquet mode method, Floquet Mode, orbit maintenance, unstable mode, libration point orbit, cislunar space
author: 天疆说
date: 2026-04-29
lastUpdated: 2026-10-01
wechatShare:
  title: Floquet Mode Method
  desc: One-stop learning of cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Floquet Mode Method Explained | Dynamics-Based Orbit Maintenance
  description: A detailed explanation of the definition, basic principles, and application of the Floquet mode method to libration point orbit maintenance
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Floquet Mode Method Explained | Dynamics-Based Orbit Maintenance
  description: A detailed explanation of the definition, basic principles, and application of the Floquet mode method to libration point orbit maintenance
  image: /logo.png
permalink: /en/glossary/other/floquet-mode/
---

# Floquet Mode Method

## Definition

The Floquet mode method (Floquet Mode Method) is an orbit maintenance strategy based on the special dynamical properties near libration points, proposed by Gomez et al.\cite{gomezDynamicsMissionDesign2001Vol1}. The method achieves orbit maintenance by eliminating the unstable Floquet modes associated with the reference orbit.

## Core Elements

### Basic Concepts

The Floquet mode method is based on Floquet theory and decomposes the state transition matrix of a periodic orbit into stable and unstable modes. By selectively eliminating the unstable Floquet mode component in the orbit deviation, it maintains orbit stability at minimum control cost.

### Technical Characteristics

Floquet theory decomposes the state transition matrix as $\Phi(t+T, t) = P(t) e^{Rt} P^{-1}$, where the Floquet multipliers (eigenvalues of $e^{Rt}$) determine orbit stability. Multipliers with modulus greater than 1 correspond to unstable modes, whose growth rate is quantified by the stability index. The method exploits dynamical structure information and is computationally more efficient than general optimal control methods.

### Implementation

The implementation steps include: (1) computing the monodromy matrix of the reference orbit and solving for the Floquet multipliers and modes; (2) identifying the unstable mode direction; (3) designing a control law so that the component of the orbit deviation along the unstable mode direction tends to zero; (4) applying impulsive control at specific points of each orbit period.

## Basic Principles

For a linear periodic system, Floquet theory decomposes the state transition matrix as:

$$\Phi(t+T, t) = P(t) e^{Rt} P^{-1}$$

where $R$ is a constant matrix whose eigenvalues (Floquet multipliers) determine the stability of the orbit. Unstable Floquet modes correspond to eigenvalues with modulus greater than 1 and cause orbit deviations to grow exponentially.

The core idea of the Floquet mode method is to eliminate the unstable component in the orbit deviation by applying control maneuvers, thereby preventing orbit divergence.

## Comparison with Other Methods

| Method | Design Idea | Characteristics |
| :--- | :--- | :--- |
| Floquet mode method | Eliminate the unstable component | Exploits dynamical characteristics; high computational efficiency |
| Target point method | Minimize weighted sum of deviation and control | General applicability; controllable fuel consumption |
| LQR | Optimal control theory | Requires an accurate model |

## Application Value

The Floquet mode method has important application value in libration point orbit maintenance. Compared with general control methods such as the target point method and LQR, the Floquet mode method makes full use of the dynamical structure information of periodic orbits and can significantly reduce fuel consumption while ensuring orbit stability. The method has been successfully applied to orbit maintenance design for Sun-Earth L1/L2 missions such as SOHO and Genesis.

## Related Concepts

- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- Orbit maintenance
- Stability index
- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
