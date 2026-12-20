---
title: Error Dynamics
description: "Evolution equations describing the deviation between a spacecraft's actual flight trajectory and its nominal orbit. They are obtained by substituting the difference delta_X between the actual trajectory X_A and the nominal Halo orbit X_H into the CR3BP dynamical equations and performing a first-order Taylor expansion about the nominal orbit. After the first-order approximation, the error dynamics equations form a linear periodic system: dot{delta_X} = A(t) delta_X + BU, where A(t) = df/dX|_{X_H(t)} is the periodic matrix of partial derivatives evaluated along the nominal orbit. This is the starting point for the controller design in the paper."
keywords: error dynamics, Error Dynamics, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Error Dynamics
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Error Dynamics Explained | Term Definition
  description: "Evolution equations describing the deviation between a spacecraft's actual flight trajectory and its nominal orbit. They are obtained by substituting the difference delta_X between the actual trajectory X_A and the nominal Halo orbit X_H into the CR3BP dynamical equations and performing a first-order Taylor expansion about the nominal orbit. After the first-order approximation, the error dynamics equations form a linear periodic system: dot{delta_X} = A(t) delta_X + BU, where A(t) = df/dX|_{X_H(t)} is the periodic matrix of partial derivatives evaluated along the nominal orbit. This is the starting point for the controller design in the paper."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Error Dynamics Explained | Term Definition
  description: "Evolution equations describing the deviation between a spacecraft's actual flight trajectory and its nominal orbit. They are obtained by substituting the difference delta_X between the actual trajectory X_A and the nominal Halo orbit X_H into the CR3BP dynamical equations and performing a first-order Taylor expansion about the nominal orbit. After the first-order approximation, the error dynamics equations form a linear periodic system: dot{delta_X} = A(t) delta_X + BU, where A(t) = df/dX|_{X_H(t)} is the periodic matrix of partial derivatives evaluated along the nominal orbit. This is the starting point for the controller design in the paper."
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/error-dynamics/
---

# Error Dynamics

## Definition

Evolution equations describing the deviation between a spacecraft's actual flight trajectory and its nominal orbit. They are obtained by substituting the difference delta_X between the actual trajectory X_A and the nominal Halo orbit X_H into the CR3BP dynamical equations and performing a first-order Taylor expansion about the nominal orbit. After the first-order approximation, the error dynamics equations form a linear periodic system: dot{delta_X} = A(t) delta_X + BU, where A(t) = df/dX|_{X_H(t)} is the periodic matrix of partial derivatives evaluated along the nominal orbit. This is the starting point for the controller design in the paper\cite{XuMingHaloGuiDaoWeiChiDeXianXingZhouQiKongZhiCeLue2008}.

## Application Value

In the orbit design phase, this orbit type can be used to construct a candidate orbit pool, providing a reference for constellation deployment and mission orbit selection. During on-orbit operation, its orbital characteristics can be used to design orbit maintenance strategies and reduce propellant consumption. In orbit transfer planning, its stable manifold structure can guide the search for low-energy transfer corridors.

## Related Concepts

- [Geocentric Celestial Reference Frame](/en/glossary/fundamentals/inertial-reference-frames/)
- [Operational Orbit Library](/en/glossary/orbits/operational-orbit-library/)
- Lunar Free-Return Orbit (LFO)
- Critical Orbit
