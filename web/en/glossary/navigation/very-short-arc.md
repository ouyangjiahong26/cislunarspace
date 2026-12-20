---
title: Very Short Arc (VSA)
description: An observation condition in which the observation arc is extremely short and observational information is severely insufficient. Under optical observation only azimuth and elevation and their rates can be obtained directly, while slant range and range rate cannot be measured directly; classical initial orbit determination methods fail and the solution space must be constrained by methods such as the admissible region before searching for initial values.
keywords: Very Short Arc, VSA, short arc, initial orbit determination, admissible region, space object surveillance
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-12-19
wechatShare:
  title: Very Short Arc (VSA)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Very Short Arc (VSA) Explained | Term Definition
  description: An observation condition in which the observation arc is extremely short and observational information is severely insufficient. Under optical observation only azimuth and elevation and their rates can be obtained directly, while slant range and range rate cannot be measured directly; classical initial orbit determination methods fail and the solution space must be constrained by methods such as the admissible region before searching for initial values.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Very Short Arc (VSA) Explained | Term Definition
  description: An observation condition in which the observation arc is extremely short and observational information is severely insufficient. Under optical observation only azimuth and elevation and their rates can be obtained directly, while slant range and range rate cannot be measured directly; classical initial orbit determination methods fail and the solution space must be constrained by methods such as the admissible region before searching for initial values.
  image: /logo.png
permalink: /en/glossary/navigation/very-short-arc/
aliases:
  - VSA
  - Very Short Arc (VSA)
  - 甚短弧
related:
  - ref: navigation/multiple-solutions-phenomenon
    relation: related
  - ref: fundamentals/lamberts-problem
    relation: related
  - ref: navigation/variable-range-pointing-vector
    relation: related
---

# Very Short Arc (VSA)

## Definition

A Very Short Arc (VSA) refers to an observation condition in which the observation arc is extremely short. The target sweeps only a tiny patch of sky during the observation arc; optical observation directly provides only four quantities—azimuth $\alpha$, elevation $\beta$, and their rates $\dot{\alpha}$, $\dot{\beta}$—while slant range $\rho$ and range rate $\dot{\rho}$ cannot be directly measured and must be estimated using constraint methods such as the admissible region \cite{qiuDroInitialOrbit2025}. Observational information degrades severely as the arc shortens, and initial orbit determination under very short arcs is one of the fundamental challenges in space object surveillance and cislunar space situational awareness.

## Observation Model and Loss of Observability

Taking the observing station as the reference point, the target state at the observation epoch has six degrees of freedom. Angles-only observation constrains only the two-dimensional line-of-sight direction at each instant; when the arc is extremely short, the angular change is tiny, and even with angular rates the observation is equivalent to only a four-dimensional constraint on line-of-sight direction and its derivative. The missing two dimensions of slant range and range rate make the corresponding normal equations severely ill-conditioned: classical initial orbit determination methods such as the Gauss and Laplace methods rely on three direction observations spanning a sufficiently long arc, and are unstable under very short arc conditions \cite{qiuDroInitialOrbit2025}.

## Relationship with the Admissible Region Method

Because direct solution is infeasible, very short arc initial orbit determination is usually transformed into a constrained search problem in the slant range–range rate plane. The admissible region method trims the $(\rho, \dot{\rho})$ parameter plane with physical conditions (the target being in a bound orbit, reasonable ranges of energy or the Jacobi constant, etc.) to obtain a subregion into which the solution must fall, and then searches for initial values inside the region using optimization or sampling algorithms. For cislunar DRO targets, Qiu et al. construct two-level admissible regions successively in the inertial and rotating frames using orbital characteristic parameters, compress the solution space level by level, and search for the initial orbit in the final region by minimizing observation residuals, reducing the reliance of traditional methods on orbit extrapolation \cite{qiuDroInitialOrbit2025}.

## Application Scenarios

- Space object surveillance and cataloging: ground-based optical surveys often obtain only very short arcs for newly discovered targets, and very short arc initial orbit determination is the entry link of the cataloging chain.
- Cislunar space situational awareness: for cislunar orbit targets such as DROs, traditional initial orbit determination methods are unstable under very short arc conditions, and fast, accurate very short arc initial orbit determination schemes become a key step in cislunar space situational awareness \cite{qiuDroInitialOrbit2025}.

## Related Concepts

- [Multiple Solutions Phenomenon](/en/glossary/navigation/multiple-solutions-phenomenon/)
- [Lambert's Problem](/en/glossary/fundamentals/lamberts-problem/)
- [Variable Range Pointing Vector (VRPV)](/en/glossary/navigation/variable-range-pointing-vector/)
