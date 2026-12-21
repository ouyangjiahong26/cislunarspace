---
title: Ballistic Lunar Transfer
description: A transfer scheme that uses solar perturbations and lunar gravity assists to reach a target orbit near the Moon via low-energy ballistic capture. Flight time is on the order of months, the main arc is unpowered coast, and actual missions still require trajectory correction maneuvers.
keywords: ballistic lunar transfer, Ballistic Lunar Transfer, BLT, ballistic lunar transfer orbit, low-energy transfer, solar perturbation, ballistic capture, NRHO, CAPSTONE, Earth-Moon transfer
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-21
wechatShare:
  title: Ballistic Lunar Transfer
  desc: A low-energy Earth-Moon transfer using solar perturbations and lunar gravity assists, with flight time on the order of months.
  image: /logo.png
og:
  title: Ballistic Lunar Transfer Explained | Term Definition
  description: A transfer scheme that uses solar perturbations and lunar gravity assists to reach a target orbit near the Moon via low-energy ballistic capture.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Ballistic Lunar Transfer Explained | Term Definition
  description: A transfer scheme that uses solar perturbations and lunar gravity assists to reach a target orbit near the Moon via low-energy ballistic capture.
  image: /logo.png
permalink: /en/glossary/orbits/ballistic-lunar-transfer/
aliases:
  - 弹道月球转移
  - 弹道式月球转移
  - 弹道月球转移轨道
  - Ballistic Lunar Transfer
  - BLT
related:
  - ref: orbits/low-energy-transfer
    relation: broader
  - ref: orbits/weak-stability-boundary-transfer-trajectory
    relation: related
  - ref: dynamics/foundations/ballistic-capture
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/capstone
    relation: related
  - ref: orbits/tcm
    relation: related
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
---

# Ballistic Lunar Transfer

## Definition

A ballistic lunar transfer (BLT) is a class of transfer schemes that uses solar perturbations and lunar gravity assists to reach a target orbit near the Moon in a low-energy manner. It belongs to low-energy transfers: the main transfer arc is unpowered for a long time, the flight time is on the order of months, and the departure end can be a near-Earth parking orbit \cite{parkerLowenergyBallisticLunar2007,scheuerleConstructionBallisticLunar2021a}. BLTs departing from cislunar libration point orbits such as Gateway have also been studied \cite{elankumaranLeveragingBallisticLunar2025}. The arrival end is usually ballistic capture; compared with direct transfers, a BLT trades a longer flight time for a lower perilune capture velocity increment \cite{parrishBallisticLunarTransfers2020,parrishSurveyBallisticLunar2020}.

"Ballistic" describes the unpowered coast of the main arc; it does not mean there are no maneuvers at all. BLTs are sensitive to initial values and perturbations, so actual missions must schedule trajectory correction maneuvers during the transfer and determine tracking cadence according to navigation accuracy \cite{parrishBallisticLunarTransfers2020}. See [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/).

## Dynamical Mechanism

BLTs are usually constructed in a Sun-Earth-Moon four-body model or a patched-conic model. Solar gravity continuously changes the spacecraft's geocentric orbital energy, extending the transfer arc beyond the Earth-Moon distance and lowering the multi-body energy relative to the Moon on the return leg \cite{scheuerleConstructionBallisticLunar2021a,parkerModelingLowenergyBallistic2008}. Lunar gravity assists can further change the energy and direction of the geocentric orbit and are often used to shape the geometry of the departure or arrival segment \cite{parkerLowenergyBallisticLunar2007}.

The arrival end usually relies on ballistic capture. As the spacecraft approaches the Moon, its two-body energy relative to the Moon changes from positive to negative; there is no need to remove the entire hyperbolic excess speed at perilune, and only a small orbit insertion maneuver is required to stabilize into the target orbit \cite{belbrunoSunperturbedEarthtomoonTransfers1993,topputoOptimalTwoimpulseEarth2013a}. Ballistic capture is an arrival mechanism, not a synonym for the whole transfer; see [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/).

Design methods use dynamical systems theory. A common approach is to construct manifold stitching and periodic orbit connections in the circular restricted three-body problem or the bicircular restricted four-body problem, then use differential correction to patch the stitching points into a continuous trajectory \cite{parkerModelingLowenergyBallistic2008,scheuerleConstructionBallisticLunar2021a}. Unlike invariant manifold transfers purely within the Earth-Moon system, the key to a BLT is treating solar perturbation as a design variable rather than as an error \cite{scheuerleConstructionBallisticLunar2021a}.

## Relation to Adjacent Concepts

Low-energy transfer is the broader category. A BLT is the branch of low-energy transfers that relies on solar perturbations; low-energy transfers also include invariant manifold transfers purely within the Earth-Moon system and weak stability boundary transfers \cite{parker2014low}. See [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/).

Weak stability boundary transfers overlap heavily with BLTs but are not the same concept. The WSB transfer of Belbruno and Miller flies via lunar gravity assist to the Earth's weak stability boundary, then joins a ballistic capture orbit on the lunar WSB with a near-zero maneuver \cite{belbrunoSunperturbedEarthtomoonTransfers1993}. As a category name, BLT also covers transfers constructed directly in the Sun-Earth-Moon four-body model and transfers departing from Gateway \cite{scheuerleConstructionBallisticLunar2021a,elankumaranLeveragingBallisticLunar2025}. Chinese literature sometimes uses "ballistic lunar transfer orbit" directly as an alias for WSB transfer \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}; when encountering that usage, judge from the context. See [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/).

## Mission Applications

CAPSTONE is the representative BLT mission. It used a BLT to send a CubeSat into the southern NRHO family at Earth-Moon L2, demonstrating the feasibility of this transfer for small missions \cite{agasidCapstoneMissionOverview2023}. Multiple trajectory corrections were scheduled during CAPSTONE's transfer: the first cleans up launch injection errors, and subsequent corrections progressively target the NRHO insertion state \cite{agasidCapstoneMissionOverview2023}. See [CAPSTONE Mission](/en/glossary/orbits/capstone/).

Gateway logistics and NRHO transfers are another class of BLT applications. Ikenaga et al. studied low-energy ballistic lunar transfers for Gateway logistics, and Parrish et al. evaluated maneuver placement, tracking cadence, and statistical velocity increment requirements for BLTs to NRHO together \cite{ikenagaStudyLowenergyBallistic2020,parrishBallisticLunarTransfers2020}. Elankumaran and Kawaguchi further used BLT combinations to construct an external transfer from Gateway to NRHO \cite{elankumaranLeveragingBallisticLunar2025}.

The survey by Parrish et al. organizes the design space of BLTs to NRHO \cite{parrishSurveyBallisticLunar2020}. The main trade-off in choosing a BLT is flight time versus velocity increment: the longer the flight time, the heavier the navigation and tracking constraints \cite{parrishBallisticLunarTransfers2020}.

## Related Concepts

- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)
- [Near Rectilinear Halo Orbit](/en/glossary/orbits/nrho/)
- [CAPSTONE Mission](/en/glossary/orbits/capstone/)
- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)
- [Earth-Moon Transfer Orbit](/en/glossary/orbits/earth-moon-transfer-orbit/)
