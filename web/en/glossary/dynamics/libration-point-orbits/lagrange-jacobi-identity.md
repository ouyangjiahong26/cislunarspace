---
title: Lagrange-Jacobi Identity
description: The identity relating the second derivative of the moment of inertia in a three-body system to twice the kinetic energy plus the potential energy, a basis of qualitative analysis.
keywords: Lagrange-Jacobi Identity, Lagrange-Jacobi identity, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Lagrange-Jacobi Identity
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lagrange-Jacobi Identity Explained | Term Definition
  description: The identity relating the second derivative of the moment of inertia in a three-body system to twice the kinetic energy plus the potential energy, a basis of qualitative analysis.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lagrange-Jacobi Identity Explained | Term Definition
  description: The identity relating the second derivative of the moment of inertia in a three-body system to twice the kinetic energy plus the potential energy, a basis of qualitative analysis.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/lagrange-jacobi-identity/
---

## Definition

The Lagrange-Jacobi identity relates the moment of inertia $I=\tfrac{1}{2}\sum m_i r_i^2$ of a three-body system, with $r_i$ measured from the center of mass, to its kinetic energy $T$ and potential energy $V$: $\ddot{I}=2T+V=2E-V$, where $E=T+V$ is the total energy and $V$ is negative. If the moment of inertia is defined as $\sum m_i r_i^2$, the right-hand side becomes $4T+2V$. The identity follows by differentiating the moment of inertia twice using Newton's equations and is a foundational result of the qualitative theory of the three-body problem \cite{marchalThreebodyProblem1990}.

## Physical Mechanism and Engineering Value

Two corollaries follow. When the total energy $E<0$ the system cannot disperse: if $I$ grew without bound the mutual distances would tend to infinity and $V$ to zero, so the identity would force $T$ toward $E<0$, contradicting $T\ge 0$; hence $I$ is bounded above and the motion stays in a bounded region. When $E>0$ the moment of inertia can grow without limit and the system may disrupt. The second derivative also gives the averaged virial theorem $2\langle T\rangle=-\langle V\rangle$. In Earth-Moon dynamics the identity is used to judge the long-term behavior of three-body configurations, to derive Sundman's inequality, and to provide a conserved quantity for consistency checks of numerical integration.

## Related Concepts

- [Geocentric Celestial Reference Frame](/en/glossary/fundamentals/inertial-reference-frames/)
- [Operational Orbit Library](/en/glossary/orbits/operational-orbit-library/)
- [Global Search](/en/glossary/fundamentals/global-search/)
- Attitude Determination and Control System
- [Lagrange Stability](/en/glossary/dynamics/libration-point-orbits/lagrange-stability/)
- [Conservative System](/en/glossary/dynamics/foundations/conservative-system/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
