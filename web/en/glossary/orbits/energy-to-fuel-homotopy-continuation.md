---
title: Energy-to-Fuel Homotopy Continuation
description: A numerical strategy for solving low-thrust fuel-optimal problems. First solve the easier-to-converge minimum-energy problem (ε=1), then gradually decrease the homotopy parameter ε to 0 to smoothly transition the solution to the fuel-optimal problem. The role of the homotopy parameter ε is to introduce a regularization term εu(1-u) into the objective function, gradually shrinking the throttle factor from continuous values to bang-bang 0 or 1.
keywords: energy-to-fuel homotopy continuation, periodic orbit, orbit transfer, halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Energy-to-Fuel Homotopy Continuation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Energy-to-Fuel Homotopy Continuation Explained | Term Definition
  description: A numerical strategy for solving low-thrust fuel-optimal problems. First solve the easier-to-converge minimum-energy problem (ε=1), then gradually decrease the homotopy parameter ε to 0 to smoothly transition the solution to the fuel-optimal problem. The role of the homotopy parameter ε is to introduce a regularization term εu(1-u) into the objective function, gradually shrinking the throttle factor from continuous values to bang-bang 0 or 1.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Energy-to-Fuel Homotopy Continuation Explained | Term Definition
  description: A numerical strategy for solving low-thrust fuel-optimal problems. First solve the easier-to-converge minimum-energy problem (ε=1), then gradually decrease the homotopy parameter ε to 0 to smoothly transition the solution to the fuel-optimal problem. The role of the homotopy parameter ε is to introduce a regularization term εu(1-u) into the objective function, gradually shrinking the throttle factor from continuous values to bang-bang 0 or 1.
  image: /logo.png
permalink: /en/glossary/orbits/energy-to-fuel-homotopy-continuation/
---

# Energy-to-Fuel Homotopy Continuation

## Definition

A numerical strategy for solving low-thrust fuel-optimal problems. First solve the easier-to-converge minimum-energy problem (ε=1), then gradually decrease the homotopy parameter ε to 0 to smoothly transition the solution to the fuel-optimal problem \cite{zhangLowthrustMinimumfuelOptimization2015,jiangPracticalTechniquesLowThrust2012a}. The role of the homotopy parameter ε is to introduce a regularization term εu(1-u) into the objective function, gradually shrinking the throttle factor from continuous values to bang-bang 0 or 1 \cite{jiangPracticalTechniquesLowThrust2012a}.

## Application Value

In orbital mechanics analysis and mission design, this concept provides a theoretical basis for orbit characteristic evaluation and option comparison, helping optimize orbit design parameters and improve mission economy.

## Related Concepts

- [Operational Orbit Library](/en/glossary/orbits/operational-orbit-library/)
- Lunar Free-Return Orbit (LFO)
- Critical Orbit
