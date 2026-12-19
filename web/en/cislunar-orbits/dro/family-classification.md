---
title: DRO Family Classification
description: Single-parameter family structure, period-amplitude characteristics, planar family and vertical self-resonant three-dimensional bridging families of distant retrograde orbits.
wechatShare:
  title: DRO Family Classification
  desc: L1/L2 classification, period-amplitude characteristics, common-origin branch relationships and north-south symmetry of distant retrograde orbits.
  image: /logo.png
keywords: DRO classification, vertical self-resonance, bridging families, Lyapunov orbit, DRO parameters
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-10-01
permalink: /en/cislunar-orbits/dro/family-classification/
---

> Author of this article: 天疆说
>
> Editing source of this article: [CislunarSpace](https://cislunarspace.cn)
>
> Source: <https://cislunarspace.cn>

# DRO Family Classification

## A Single Retrograde Family Around the Moon

First, a common misunderstanding must be clarified: DRO does not move around a libration point; it is a retrograde periodic orbit moving around the Moon. In the Earth-Moon rotating coordinate system, DRO closes around the Moon, and its orbital scale is much larger than the Moon's sphere of influence. In the geocentric inertial frame it also exhibits a large elliptical encircling form. The occasional references to L1 DRO and L2 DRO in the literature have no basis; the positions x ≈ 0.836 and 1.166 belong to the L1/L2 libration points themselves, not to the geometric center of a DRO \cite{perozziDistantRetrogradeOrbits2017}.

In CR3BP, the retrograde periodic solutions around the Moon constitute a single-parameter family: continuously continued from small-amplitude members hugging the Moon to large-amplitude members approaching the Earth-Moon distance scale, with the period growing monotonically with amplitude \cite{ChenGuanHuaDiYueKongJianDeYuanJuChiNiXingGuiDaoZuJiQiFenChaYanJiu2022}. The medium- and large-amplitude members of engineering interest typically have amplitudes on the order of 40,000 to 100,000 km, corresponding to periods of about two weeks. China's CAS Strategic Priority Program DRO-A/B twin satellites use a 2:1 synodic resonant DRO with a period of about 14 days \cite{wangFamily212024}.

| Parameter | Typical Range |
| ------ | -------- |
| Amplitude | 40,000–100,000 km |
| Typical period | About 10–16 days, lengthening as amplitude increases |
| Jacobi constant | Close to 3.0, varying slightly with amplitude |

> The specific values of period and amplitude depend on the dynamical model used, i.e., CR3BP, ER3BP or ephemeris; the table above gives the order of magnitude commonly used in mission design.

## Planar Family and Three-Dimensional Bridging Families

The classical DRO lies in the Earth-Moon rotating plane of the rotating coordinate system and is a purely planar periodic orbit family; naturally there is no distinction between "southern" and "northern" families, and reflecting the planar orbit from z to −z still yields the orbit itself.

A notable structural feature comes from bifurcations: during continuation along the family, the DRO successively passes through period-doubling bifurcations that produce derived families such as Butterfly, and the Vertical Self-Resonant Bifurcation \cite{asanoAnalysisPeriodmultiplyingBifurcations2022,aydinExplorationVerticalSelfresonant2025}. Beyond the vertical self-resonance point, a series of bridging families appears between the planar family and spatial families, connecting planar retrograde orbits with three-dimensional prograde spatial orbits, forming high-inclination polar-like shapes such as Dragonfly and Hoverfly. This series of bridging families provides a design entry from the stable planar family for station-keeping and observation missions requiring large-inclination coverage \cite{aydinExplorationVerticalSelfresonant2025}.

## Relationship with Lyapunov Orbits

Early literature often described the origin of DRO from the perspective of the bifurcation chain of periodic orbits at the L1/L2 libration points: as energy varies, some branches are linked to the Lyapunov/Halo families through bifurcation relationships such as period doubling. Geometrically, however, DRO is always centered on the Moon and should not be described as an "orbit located near the L1 or L2 point".

## Orbit Family Diagram

![DRO orbit schematic](../../../glossary/figures/dro/barycentric-frame-and-dro-schematic.png)

The figure above shows the DRO orbit shape in the Earth-Moon rotating coordinate system, clearly displaying its retrograde characteristics, i.e., motion opposite to the rotation of the rotating coordinate system.
