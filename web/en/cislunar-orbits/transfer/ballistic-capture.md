---
title: Ballistic Capture
description: Principles of ballistic capture, comparison with propulsive capture, its role in low-energy transfers, and analysis of advantages and limitations.
wechatShare:
  title: Ballistic Capture
  desc: Principles of ballistic capture, comparison with propulsive capture, its role in low-energy transfers, and analysis of advantages and limitations.
  image: /logo.png
keywords: ballistic capture, Ballistic Capture, low-energy transfer, WSB, weak stability boundary, lunar gravity assist
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/transfer/ballistic-capture/
---

> Article author: 天疆说
>
> Article edit source: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# Ballistic Capture

## Principle

Ballistic Capture is a technique that uses lunar gravity assist to achieve Earth-Moon transfer. Its core idea is to let the spacecraft be "naturally captured" by the Moon's gravity without performing a propulsive deceleration.

Traditional Earth-Moon transfers use propulsive capture, which requires a deceleration maneuver as the spacecraft approaches the Moon so that the spacecraft enters a lunar captured orbit. Ballistic capture, by contrast, exploits the dynamical characteristics of the lunar orbit: if the spacecraft is precisely aimed at the Moon's position at some future moment at launch, then when the spacecraft arrives at that position, lunar gravity will naturally pull it into a relatively stable orbit even without deceleration \cite{belbrunoSunperturbedEarthtomoonTransfers1993}.

## Ballistic Capture vs Propulsive Capture

| Feature | Ballistic capture | Propulsive capture |
| ------ | ---------- | ---------- |
| Propulsion near the Moon | Not required | Required, $\Delta V \sim 0.8-1.0$ km/s |
| Launch timing requirement | Very precise, narrow window | Relatively relaxed |
| Transfer time | Long, about 2 to 4 months | Short, 3-5 days |
| Fuel efficiency | High | Moderate |
| Mission applicability | Small probes, CubeSats | Crewed, cargo, emergency missions |

## Role in Low-Energy Transfers

Ballistic capture is the core implementation approach of the weak stability boundary (Weak Stability Boundary, WSB) transfer theory \cite{belbrunoWeakStabilityBoundary2010}.

The WSB theory was proposed by Belbruno in the late 1980s, and together with Miller he systematically presented in 1993 a transfer design method using solar gravitational perturbation to achieve Earth-Moon ballistic capture \cite{belbrunoSunperturbedEarthtomoonTransfers1993}. The specific process is:

1. Aim at a point in front of the Moon rather than at the Moon itself at launch
2. Exploit the interaction of solar gravitational perturbation and lunar gravity
3. Naturally enter the lunar capture region upon arriving near the Moon
4. Perform a small maneuver to enter the target orbit, $\Delta V \sim 50-100$ m/s

Japan's lunar probe Hiten was the first to demonstrate WSB ballistic capture transfer in 1991 \cite{griesemerAutomatedGenerationOptimization2009}. NASA's GRAIL mission also adopted a similar low-energy transfer strategy.

## Advantages and Limitations

### Advantages

1. Fuel savings: the launch energy of ballistic capture is comparable to that of direct transfer, with a difference within tens of m/s; the main savings occur in the capture braking phase upon arrival at the Moon, on the order of hundreds of m/s \cite{fuLowenergyEarthmoonTransfers2025}
2. Relaxed launch window: although precise timing is needed, the optimal window can be chosen through advance planning
3. Suitable for small satellites: for small probes with tight $\Delta V$ budgets, ballistic capture offers a feasible transfer solution \cite{pengLowenergyTransfersLunar2024}

### Limitations

1. Long transfer time: the transfer time of ballistic capture is typically 1-3 months, far longer than direct transfer; researchers have therefore developed fast ballistic capture transfer schemes under the patched three-body model \cite{sousa-silvaFastEarthMoon2018}
2. Narrow launch window: high precision in launch timing is required, and deviating from the optimal window significantly increases $C_3$
3. Communication constraints: a long transfer time means the spacecraft experiences long communication blackouts en route
4. Mission scheduling: ballistic capture is not applicable to missions requiring rapid response, such as crewed missions

## Related Concepts

The dynamical basis of ballistic capture involves the restricted three-body problem CR3BP and weak stability boundary theory, the latter appearing mathematically as a fractal boundary formed by a family of Cantor sets under infinitely many revolutions \cite{belbrunoCantorSetStructure2024}; the algorithmically weakly stable boundary-associated set within the lunar sphere of influence has also been systematically dynamically characterized \cite{sousasilvaApplicabilityDynamicalCharacterization2012}. See:

- [Restricted Three-Body Problem](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Weak Stability Boundary](/glossary/)
