---
title: Keep-Out Sphere (KOS)
description: A no-entry safety zone centered on the target spacecraft's center of mass, with an IRSIS baseline radius of 200 m; entry requires passing through the approach corridor and obtaining authority to proceed.
keywords: keep-out sphere, Keep-Out Sphere, KOS, keep-out sphere, forbidden sphere, rendezvous sphere, approach sphere, approach corridor, departure corridor, passive safety, rendezvous and docking, IRSIS, trajectory safety
aliases:
  - Keep-Out Sphere
  - keep-out sphere
  - KOS
  - 安全球
author: 天疆说
date: 2026-12-05
lastUpdated: 2026-12-06
wechatShare:
  title: Keep-Out Sphere (KOS)
  desc: A no-entry safety zone around the target, with an IRSIS baseline radius of 200 m; entry is permitted via the approach corridor with authorization.
  image: /logo.png
og:
  title: Keep-Out Sphere (KOS) Explained | Term Definition
  description: A no-entry safety zone centered on the target spacecraft's center of mass, with an IRSIS baseline radius of 200 m; entry requires passing through the approach corridor and obtaining authority to proceed.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Keep-Out Sphere (KOS) Explained | Term Definition
  description: A no-entry safety zone around the target, with an IRSIS baseline radius of 200 m; entry is permitted via the approach corridor with authorization.
  image: /logo.png
permalink: /en/glossary/navigation/keep-out-sphere/
related:
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/automatic-abort-corridor
    relation: related
  - ref: navigation/approach-ellipsoid
    relation: related
---

# Keep-Out Sphere (KOS)

## Definition

The Keep-Out Sphere (KOS) is a no-entry safety zone defined around the target spacecraft by the International Rendezvous System Interoperability Standards (IRSIS): a sphere centered on the target's center of mass with a baseline radius of 200 m. The chaser spacecraft may enter the keep-out sphere only through the approach corridor after obtaining authority to proceed (ATP); circumnavigation within the keep-out sphere likewise proceeds along predefined corridors that have been analyzed and authorized in advance\cite{internationalRendezvousSystemInteroperability2019}.

The 200 m value is the standard initial design point, marked as to be confirmed (TBC), and the actual size is tailored to the chaser's capability and the mission objective. The approach and departure corridors are centered on the docking port axis with an opening angle of $\pm 10^\circ$; they lie within the keep-out sphere and are the only controlled passages into and out of it\cite{internationalRendezvousSystemInteroperability2019}.

## Position in the Rendezvous Safety Zone Hierarchy

IRSIS defines three concentric spheres around the target in descending order of radius. The Rendezvous Sphere (RS) has a radius of 10 km and is used to determine the rendezvous entry decision. The Approach Sphere (AS) has a radius of 1 km. The Keep-Out Sphere has a radius of 200 m and is the innermost layer. The three spheres divide the final rendezvous phase into successively shrinking controlled segments; all sizes are initial design points marked TBC and are tailored to the chaser's capability and the mission objective\cite{internationalRendezvousSystemInteroperability2019}.

## Relation to the Passive Safety Criterion

[Passive safety](/en/glossary/navigation/passive-safety/) requires that after any planned maneuver fails, the chaser's 24 h free-drift trajectory must not enter the approach sphere or the keep-out sphere. Here the keep-out sphere serves as the inner boundary of the forbidden set: once the chaser loses control, it must naturally remain outside the keep-out sphere without relying on post-failure avoidance maneuvers. The trajectory safety provisions of IRSIS write this criterion into the trajectory requirements before approach initiation, and the 24 h duration is likewise marked TBC\cite{internationalRendezvousSystemInteroperability2019}.

## Application Points

The keep-out sphere and the corridors together form the trajectory safety skeleton of cislunar rendezvous. Sandia National Laboratories' Always/Never safety framework uses three types of boundaries—the approach ellipsoid, the keep-out sphere, and the exclusion zone—to divide the operational phases of RPO and on-orbit servicing. The transfer phase refers to flying outside the approach ellipsoid surrounding the space object and may include phasing. After entering the approach ellipsoid comes the approach phase, where subsequent motion occurs inside the approach ellipsoid and the keep-out sphere, and final approach proceeds to meter-level contact. In the report's illustration, the approach ellipsoid is 4 km × 2 km × 2 km and the keep-out sphere radius is 200 m\cite{drewienAlwaysNeverSafety2020}. Under IRSIS, entering the keep-out sphere requires authority to proceed (ATP) along the approach corridor\cite{internationalRendezvousSystemInteroperability2019}. Artemis Gateway resupply rendezvous designs its trajectory according to this set of zones and corridors, with zones…

## Related Concepts

- [International Rendezvous System Interoperability Standards (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)
- [Close-Range Rendezvous](/en/glossary/navigation/close-range-rendezvous/)
- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)
- [Automatic Abort Corridor (AAC)](/en/glossary/navigation/automatic-abort-corridor/)
- [Approach Ellipsoid (AE)](/en/glossary/navigation/approach-ellipsoid/)
