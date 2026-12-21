---
title: Quasi-Periodic Orbit (QPO)
description: An orbit formed by superposing several incommensurate frequencies and tracing a torus in phase space, which replaces the triangular libration point as the nominal spacecraft orbit in a quasi-periodic model.
keywords: Quasi-Periodic Orbit, QPO, orbit design, transfer orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Quasi-Periodic Orbit (QPO)
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Quasi-Periodic Orbit (QPO) Explained | Terminology Definition
  description: An orbit formed by superposing several incommensurate frequencies and tracing a torus in phase space, which replaces the triangular libration point as the nominal spacecraft orbit in a quasi-periodic model.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Quasi-Periodic Orbit (QPO) Explained | Terminology Definition
  description: An orbit formed by superposing several incommensurate frequencies and tracing a torus in phase space, which replaces the triangular libration point as the nominal spacecraft orbit in a quasi-periodic model.
  image: /logo.png
permalink: /en/glossary/orbits/qpo/
---

# Quasi-Periodic Orbit (QPO)

## Definition

A quasi-periodic orbit is an orbit formed by superposing several mutually incommensurate frequencies. Its image in phase space is a torus rather than a closed curve. In quasi-periodic models such as the bicircular restricted four-body problem or an ephemeris model, the triangular libration points are no longer equilibrium points, and quasi-periodic orbits replace them as the nominal orbits of a spacecraft \cite{gomezDynamicsMissionDesign2001Vol4}.

## Physical Mechanism and Engineering Value

Incommensurate frequencies mean the orbit never repeats exactly yet winds densely on its torus, so its spatial extent is bounded and predictable. Computationally, the solution is obtained by the Lindstedt-Poincaré perturbation method or a Fourier series expansion, writing it as a trigonometric series in the basic frequencies and satisfying the equilibrium conditions order by order. Alternatively the invariant tori are computed directly by numerical continuation. The frequency introduced by the Sun is incommensurate with the period of the Moon, which is the source of quasi-periodic solutions in the Earth-Moon and Sun-Earth systems. Lissajous orbits and quasi-halo orbits near the collinear points are quasi-periodic as well.

In engineering, quasi-periodic orbits serve as nominal orbits in high-fidelity models: libration-point periodic orbits have no exact solution in an ephemeris model, so a mission either targets a quasi-periodic orbit or accepts periodic station-keeping maneuvers. Their amplitudes and frequencies are controlled continuously by family parameters, which lets a member be chosen to meet communication, observation, and eclipse constraints.

## Related Concepts

- Earth-Moon L1 Halo Orbit
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
- [Weak Stability Region](/en/glossary/dynamics/libration-point-orbits/wsb/)
- [Triangular Libration Points](/en/glossary/dynamics/libration-point-orbits/l4-l5/)
- [Expansion Maps](/en/glossary/dynamics/foundations/expansion-maps/)
- [Dynamical Substitute](/en/glossary/orbits/dynamical-substitute/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Quasi-Halo Orbit](/en/glossary/orbits/quasi-halo-orbit/)
- [Periodic Orbit Family at Triangular Libration Point](/en/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/)
