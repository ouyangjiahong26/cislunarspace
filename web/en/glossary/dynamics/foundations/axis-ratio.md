---
title: Axis Ratio
description: The ratio of the semi-major axis to the semi-minor axis of an elliptic orbit near a libration point. Near a triangular libration point, the axis ratio is about 16/3 for long-period motion and about 2 for short-period motion. This ratio determines formation feasibility and the degree of stretching of in-plane motion.
keywords: Axis Ratio, three-body problem, dynamical bifurcation, elliptic axis ratio, orbital mechanics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Axis Ratio
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Axis Ratio Explained | Term Definition
  description: The ratio of the semi-major axis to the semi-minor axis of an elliptic orbit near a libration point. Near a triangular libration point, the axis ratio is about 16/3 for long-period motion and about 2 for short-period motion. This ratio determines formation feasibility and the degree of stretching of in-plane motion.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Axis Ratio Explained | Term Definition
  description: The ratio of the semi-major axis to the semi-minor axis of an elliptic orbit near a libration point. Near a triangular libration point, the axis ratio is about 16/3 for long-period motion and about 2 for short-period motion. This ratio determines formation feasibility and the degree of stretching of in-plane motion.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/axis-ratio/
---

# Axis Ratio

## Definition

The axis ratio is the ratio of the semi-major axis to the semi-minor axis of an elliptic orbit near a libration point. Near a triangular libration point the linearized motion splits into long-period and short-period elliptic motions, with an axis ratio of about 16/3 for the long-period motion and about 2 for the short-period motion \cite{catlinEarthmoonTriangularLibration2007}. The ratio determines formation feasibility and the degree of stretching of in-plane motion.

## Physical Mechanism and Engineering Value

Linearizing the equations of motion at a triangular libration point yields two frequencies, one for the short-period motion and one for the long-period motion. Each frequency gives an ellipse with fixed axis directions. The axis ratio is a function of the frequencies and the mass parameter, independent of amplitude. A real orbit superposes the two ellipses, and the long-period component carries the spacecraft farther along its major axis. The smaller the mass parameter the lower the long-period frequency and the larger the long-period axis ratio, and the two frequencies merge as the mass parameter approaches its critical value, where the linearization loses stability.

The axis ratio fixes the geometric scale relations of orbits near libration points. For formations near a triangular point, two spacecraft moving on the same elliptic mode see their relative distance stretched by the axis ratio. The long-period component stretches relative motion severely along its major axis, so a formation is hard to keep in that direction, and Catlin and McLaughlin discussed formations built on the short-period motion for that reason \cite{catlinRelativeMotionTwo2004}. Near collinear points the in-plane axis ratio is likewise fixed by the frequency at first order, which lets the in-plane projection of Lissajous and halo orbits be approximated by an ellipse. The ratio is a first-order result, nonlinear terms reshape the ellipse at large amplitude, and solar perturbation and lunar eccentricity affect the long-term motion near triangular points \cite{gomezDynamicsMissionDesign2001Vol2}.

## Related Concepts

- [L4 (L4)](/en/glossary/dynamics/foundations/l4/)
- [L5 (L5)](/en/glossary/dynamics/foundations/l5/)
- [Focal Distance](/en/glossary/dynamics/foundations/focal-distance/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
