---
title: Approach Ellipsoid (AE)
description: An ellipsoidal phase boundary centered on the target spacecraft's center of mass. Entering and exiting the ellipsoid marks the start and end of the rendezvous approach phase; the ISS heritage definition is 4 km × 2 km × 2 km with the long axis along the V-Bar.
keywords: approach ellipsoid, Approach Ellipsoid, AE, approach ellipsoid, phase boundary, rendezvous phase, transfer phase, approach phase, keep-out sphere, rendezvous and docking, IRSIS
aliases:
  - Approach Ellipsoid
  - approach ellipsoid
  - AE
  - 接近椭球
author: 天疆说
date: 2026-12-06
lastUpdated: 2026-12-06
wechatShare:
  title: Approach Ellipsoid (AE)
  desc: An ellipsoidal boundary separating the transfer and approach phases, with the ISS heritage definition of 4 km × 2 km × 2 km.
  image: /logo.png
og:
  title: Approach Ellipsoid (AE) Explained | Term Definition
  description: An ellipsoidal phase boundary centered on the target spacecraft's center of mass. Entering and exiting the ellipsoid marks the start and end of the rendezvous approach phase; the ISS heritage definition is 4 km × 2 km × 2 km with the long axis along the V-Bar.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Approach Ellipsoid (AE) Explained | Term Definition
  description: An ellipsoidal boundary separating the transfer and approach phases, with the ISS heritage definition of 4 km × 2 km × 2 km.
  image: /logo.png
permalink: /en/glossary/navigation/approach-ellipsoid/
related:
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/keep-out-sphere
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
---

# Approach Ellipsoid (AE)

## Definition

The Approach Ellipsoid (AE) is an ellipsoidal region centered on the target spacecraft's center of mass, used as a boundary between rendezvous operational phases: outside the ellipsoid the vehicle is in the transfer phase, entering the ellipsoid puts it in the approach phase, and during departure the boundary is exit from the ellipsoid. Entering and exiting the ellipsoid therefore marks the start and end of the approach phase\cite{drewienAlwaysNeverSafety2020,internationalRendezvousSystemInteroperability2019}.

The specific definition given in the International Rendezvous System Interoperability Standards (IRSIS) glossary follows International Space Station heritage document SSP 50808 Appendix B: the approach ellipsoid is $4 \times 2 \times 2$ km, centered on the International Space Station center of mass, with its long axis along the V-Bar axis, that is, the axis along the target's orbital velocity direction in the rendezvous relative motion frame\cite{internationalRendezvousSystemInteroperability2019}.

## Role in Phase Division

Sandia National Laboratories' Always/Never safety framework divides RPO and on-orbit servicing operational phases using three types of boundaries: the approach ellipsoid, the keep-out sphere, and the exclusion zone. The six phases are Transit, Approach, Docking, Service/Capture, Undocking, and Depart. The transfer phase flies outside the approach ellipsoid surrounding the space object and may include phasing. The approach phase moves inside the ellipsoid and the keep-out sphere, with final approach propulsion to meter-level contact. The departure phase ends when the vehicle exits the approach ellipsoid\cite{drewienAlwaysNeverSafety2020}.

The ellipsoid is the outermost phase boundary among the three; inward are the [keep-out sphere](/en/glossary/navigation/keep-out-sphere/) of radius on the order of 200 m and the meter-level exclusion zone. The keep-out sphere and exclusion zone can trigger the start and end of docking subsegments and are also used to determine the abort safety distance before docking\cite{drewienAlwaysNeverSafety2020}.

## Terminology Distinction

The approach ellipsoid is easily confused with two spherical regions: the ellipsoid (km scale) is a phase boundary, and entering or exiting it switches operational phases. The Approach Sphere (1 km) and the Keep-Out Sphere (200 m) are controlled spherical regions defined by IRSIS; entering the keep-out sphere requires authority to proceed and must follow the approach corridor. From outside to inside, the three form a nested structure of an ellipsoid enclosing a sphere, and a sphere enclosing a corridor\cite{internationalRendezvousSystemInteroperability2019,drewienAlwaysNeverSafety2020}.

## Related Concepts

- [International Rendezvous System Interoperability Standards (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Keep-Out Sphere (KOS)](/en/glossary/navigation/keep-out-sphere/)
- [Close-Range Rendezvous](/en/glossary/navigation/close-range-rendezvous/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)
