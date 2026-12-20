---
title: Parameter Vector
description: 'The set of parameters to be solved in direct shooting optimization. The parameter vector of a two-impulse transfer is [θf, ΔVf, tf], where θf is the polar angle at the terminal time, ΔVf is the terminal impulse velocity increment, and tf is the transfer time. A three-impulse transfer adds the intermediate impulse parameter ΔV1 and intermediate time t1. The parameter vector uniquely determines a transfer orbit.'
keywords: parameter vector, Parameter Vector, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-03
wechatShare:
  title: Parameter Vector
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Parameter Vector Explained | Term Definition
  description: 'The set of parameters to be solved in direct shooting optimization. The parameter vector of a two-impulse transfer is [θf, ΔVf, tf], where θf is the polar angle at the terminal time, ΔVf is the terminal impulse velocity increment, and tf is the transfer time. A three-impulse transfer adds the intermediate impulse parameter ΔV1 and intermediate time t1. The parameter vector uniquely determines a transfer orbit.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Parameter Vector Explained | Term Definition
  description: 'The set of parameters to be solved in direct shooting optimization. The parameter vector of a two-impulse transfer is [θf, ΔVf, tf], where θf is the polar angle at the terminal time, ΔVf is the terminal impulse velocity increment, and tf is the transfer time. A three-impulse transfer adds the intermediate impulse parameter ΔV1 and intermediate time t1. The parameter vector uniquely determines a transfer orbit.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/parameter-vector/
---

# Parameter Vector

## Definition

The set of parameters to be solved in direct shooting optimization. The parameter vector of a two-impulse transfer is [θf, ΔVf, tf], where θf is the polar angle at the terminal time, ΔVf is the terminal impulse velocity increment, and tf is the transfer time. A three-impulse transfer adds the intermediate impulse parameter ΔV1 and intermediate time t1. The parameter vector uniquely determines a transfer orbit.

## Application Value

In the analysis of the parameter vector, it can be used for orbit propagation and maneuver design, helping engineers evaluate the motion characteristics of spacecraft in different dynamical environments.
This concept provides a theoretical basis for cislunar mission design, and is especially valuable in libration point orbit design and low-energy transfer analysis\cite{demeyerTransferDistantRetrograde2007}.
Trajectory optimization using the parameter vector can effectively reduce mission fuel consumption and improve mission cost-effectiveness.
In mission design, analysis of the parameter vector helps to understand the behavior of spacecraft in complex gravitational fields and guides the formulation of station-keeping strategies.

## Related Concepts

- Differential Algebra (DA)
- Plume Impingement
- Momentum Integral (MI)
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/)
