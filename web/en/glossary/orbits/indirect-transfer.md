---
title: Indirect Transfer
description: Earth-to-Near-Rectilinear-Halo-Orbit transfer scheme completed via trans-lunar injection, powered lunar swingby, and NRHO insertion; flight time about 5.8 days, total velocity increment about 593 m/s including TLI. JAXA papers write it as In-Direct Transfer (IDT).
keywords: indirect transfer, Indirect Transfer, In-Direct Transfer, IDT, Earth-Moon transfer, NRHO, orbits
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Indirect Transfer
  desc: A short-period Earth-to-Near-Rectilinear-Halo-Orbit transfer scheme via powered lunar swingby.
  image: /logo.png
og:
  title: Indirect Transfer Explained | Term Definition
  description: Earth-to-Near-Rectilinear-Halo-Orbit transfer scheme completed via trans-lunar injection, powered lunar swingby, and NRHO insertion; flight time about 5.8 days, total velocity increment about 593 m/s including TLI.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Indirect Transfer Explained | Term Definition
  description: Earth-to-Near-Rectilinear-Halo-Orbit transfer scheme completed via trans-lunar injection, powered lunar swingby, and NRHO insertion; flight time about 5.8 days, total velocity increment about 593 m/s including TLI.
  image: /logo.png
permalink: /en/glossary/orbits/indirect-transfer/
aliases:
  - 间接转移
  - Indirect Transfer
  - In-Direct Transfer
  - IDT
related:
  - ref: orbits/direct-transfer
    relation: related
  - ref: orbits/eprm
    relation: related
  - ref: orbits/weak-stability-boundary-transfer-trajectory
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/plsb
    relation: related
  - ref: dynamics/relative-guidance-control/nrhoi
    relation: related
  - ref: orbits/tcm
    relation: related
---

# Indirect Transfer

## Definition

Indirect Transfer (IDT) is a class of Earth-to-Near-Rectilinear-Halo-Orbit (NRHO) transfer schemes. The spacecraft enters a trans-lunar trajectory via trans-lunar injection (TLI), performs a powered lunar swingby (PLSB) near the Moon, and then applies an NRHO insertion maneuver (NRHOI) at the end of the transfer to enter the target NRHO. The whole flight takes about 5.8 days, with a total velocity increment of about 593 m/s including TLI \cite{kikuchiComparisonTransferTrajectory2024,matsumotoEfficientSearchScheme2022}. The abstract of the same paper gives summary values of about 7 days and greater than 400 m/s, while the transfer-scheme comparison gives 5.8 days and 593 m/s including TLI.

JAXA papers write this scheme as In-Direct Transfer, abbreviated IDT. This article uses the common spelling Indirect Transfer; both spellings point to this entry when searching.

## Transfer Process

The departure leg of an indirect transfer is trans-lunar injection. After the launch vehicle places the spacecraft into a low Earth parking orbit, TLI raises the perigee velocity to the value required for trans-lunar transfer, and the spacecraft flies toward the Moon along the trans-lunar trajectory \cite{kikuchiComparisonTransferTrajectory2024}. Upon approaching the Moon, the spacecraft performs PLSB near perilune, using one impulse to change the hyperbolic excess velocity relative to the Moon and relying on lunar gravity to alter its geocentric orbit \cite{matsumotoEfficientSearchScheme2022}.

NRHOI is applied at the end of the transfer. Unlike the perilune rendezvous method, which inserts along the velocity direction at perilune, the NRHOI of an indirect transfer is applied at true anomaly 160°; the impulse has a large component off the velocity direction to adjust both speed and direction simultaneously, with a velocity increment of about 240 m/s \cite{kikuchiComparisonTransferTrajectory2024}. The component along the velocity direction accounts for only part of it, which is the source of the relatively high insertion cost of an indirect transfer.

The transfer time of an indirect transfer is spent mainly in the trans-lunar leg and the lunar flyby leg; only about one day remains between PLSB and NRHOI, and trajectory correction maneuvers must fall within this window \cite{kikuchiOffNominalTrajectoryDesign2024}. A short window means corrections rely more heavily on orbit determination at the end of the transfer, and lengthening the correction interval rapidly raises the required velocity increment.

## Comparison with Other Transfer Schemes

Earth-to-NRHO transfer schemes trade off flight time against velocity increment, and the indirect transfer lies at the shortest-time end \cite{kikuchiComparisonTransferTrajectory2024}.

| Scheme | Flight Time | Velocity Increment | NRHOI Characteristics |
| :--- | :--- | :--- | :--- |
| Indirect Transfer (IDT) | About 5.8 days | About 593 m/s (including TLI) | Applied at true anomaly 160°, with off-velocity-direction component, about 240 m/s |
| Perilune Rendezvous Method (PRM) | About 18.3 days | About 545 m/s | Along the velocity direction at perilune, about 55 m/s |
| Extended Perilune Rendezvous Method (EPRM) | 19 to 37 days | Minimum about 260 m/s (excluding TLI) | Insertion at perilune after multiple low-thrust maneuvers |
| Weak Stability Boundary Transfer (WSB) | More than 100 days | Less than 100 m/s | Low-energy transfer with the lowest insertion cost |

In the table, the times and velocity increments for IDT, PRM, and WSB come from the comparison by Kikuchi et al. \cite{kikuchiComparisonTransferTrajectory2024}; the IDT values include TLI, while the abstract separately gives summary values of about 7 days and greater than 400 m/s. The EPRM values come from the extended perilune rendezvous paper \cite{kikuchiExtendedPeriluneRendezvous2024}, where 260 m/s is the transfer-leg value and excludes TLI. The NRHOI values of 240 m/s and 55 m/s are the insertions-maneuver comparison between the two schemes \cite{kikuchiComparisonTransferTrajectory2024}.

## Applicable Missions

Indirect transfers suit time-sensitive missions such as crewed flights and cargo missions requiring rapid resupply. Their flight time is the shortest among the compared Earth-to-NRHO schemes, but the insertion maneuver has a large direction deviation and the highest velocity-increment cost \cite{kikuchiComparisonTransferTrajectory2024}. For cargo missions with less stringent timeliness requirements, the perilune rendezvous method and the extended perilune rendezvous method trade longer flight time for lower cost, and weak stability boundary transfers extend the time beyond 100 days with a further reduced cost.

The short window of an indirect transfer also imposes operational constraints. Only about one day remains between PLSB and NRHOI, and both trajectory corrections and navigation updates must be completed within this window \cite{kikuchiOffNominalTrajectoryDesign2024}. The shorter the window, the more corrections depend on pre-insertion orbit determination, and the smaller the error a single correction can absorb.

## Conceptual Distinctions

Indirect transfer and direct transfer are not the same concept. This site's [Direct Transfer](/en/glossary/orbits/direct-transfer/) entry refers to a scheme departing from a low Earth parking orbit and reaching a distant retrograde orbit via two maneuvers, with a flight time of 5 to 9 days \cite{welchMissionConsiderationsTransfers2015a}. An indirect transfer targets an NRHO, with a path that includes a lunar swingby and an NRHOI applied at true anomaly 160°; the target orbits and maneuver structures of the two differ.

The difference between an indirect transfer and the perilune rendezvous method lies in the insertion geometry. The perilune rendezvous method first uses PLSB to brake into a long elliptical lunar orbit, waits about two weeks for the orbital plane to align with the NRHO, and then applies NRHOI along the velocity direction at perilune, reducing the insertion cost to about 55 m/s \cite{kikuchiPeriluneRendezvousMethod2022}. An indirect transfer does not insert at perilune; its NRHOI has a large off-velocity-direction component, giving a higher cost but shorter wait time. The extended perilune rendezvous method extends the wait on the basis of the perilune rendezvous method, adds low-thrust maneuvers, and brings the cost between the two \cite{kikuchiExtendedPeriluneRendezvous2024}.

## Related Concepts

- [Direct Transfer](/en/glossary/orbits/direct-transfer/)
- [Extended Perilune Rendezvous Method](/en/glossary/orbits/eprm/)
- [Powered Lunar Swingby](/en/glossary/orbits/plsb/)
- [NRHO Insertion](/en/glossary/dynamics/relative-guidance-control/nrhoi/)
- [Near-Rectilinear Halo Orbit](/en/glossary/orbits/nrho/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)
