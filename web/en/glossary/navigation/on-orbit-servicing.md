---
title: On-Orbit Servicing, OOS
description: Space activities in which a servicing spacecraft is placed and maintained near a target or in an attached state to perform inspection, capture, repair, maintenance, refueling, deorbit and disposal, etc.; the Always/Never safety framework models RPO and on-orbit servicing safety together.
keywords: On-Orbit Servicing, OOS, on-orbit servicing, on-orbit repair, on-orbit refueling, deorbit and disposal, rendezvous and proximity operations, RPO, life extension, cislunar space
aliases:
  - On-Orbit Servicing
  - on-orbit servicing
  - OOS
  - 在轨服务
  - 在轨维修
author: 天疆说
date: 2026-12-06
lastUpdated: 2026-12-06
wechatShare:
  title: On-Orbit Servicing, OOS
  desc: Space operations that perform inspection, repair, refueling, and deorbit while near or attached to a target.
  image: /logo.png
og:
  title: On-Orbit Servicing, OOS Explained | Term Definition
  description: Placing and maintaining a servicing spacecraft near a target or in an attached state to perform inspection, capture, repair, maintenance, refueling, deorbit and disposal, and other space activities.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: On-Orbit Servicing, OOS Explained | Term Definition
  description: Space operations that perform inspection, repair, refueling, and deorbit while near or attached to a target.
  image: /logo.png
permalink: /en/glossary/navigation/on-orbit-servicing/
related:
  - ref: navigation/orbital-rendezvous
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
---

# On-Orbit Servicing, OOS

## Definition

On-Orbit Servicing (OOS) refers to space operations that place and maintain a servicing spacecraft near a target object or in an attached state in order to perform inspection, capture or deployment, docking and separation, repair, maintenance, refueling, deorbit and disposal, and other activities. A Sandia National Laboratories report provides quantitative context: near the target means a proximity state within about 1 km in distance and within 0.1 m/s in relative velocity, and attached means a physical connection to the serviced object\cite{drewienAlwaysNeverSafety2020}.

On-orbit servicing presupposes [orbital rendezvous](/en/glossary/navigation/orbital-rendezvous/) and [proximity operations](/en/glossary/navigation/proximity-operations/) (collectively RPO): RPO brings two satellites within about 10 km through a series of orbital maneuvers to accomplish inspection and diagnosis. Only when a spacecraft continues to close in, make contact, and transition to attached servicing operations does it constitute complete on-orbit servicing\cite{drewienAlwaysNeverSafety2020}.

## Operational Phases

The Always/Never safety framework divides RPO and on-orbit servicing uniformly into six phases: Transit (corresponding to Reposition in CONFERS), Approach, Docking, Service/Capture, Undocking, and Depart, with the approach ellipsoid, keep-out sphere, and exclusion zone serving as phase boundaries. The service and capture phase refers to integrated operations after attachment. If a mission involves only rendezvous without servicing, the docking, service, and undocking phases do not apply\cite{drewienAlwaysNeverSafety2020}.

The framework organizes safety behavior by operating modes: the client satellite and servicing satellite transition from the Operational mode, under authorization, to the Service mode and other modes in normal environments, retaining pointing control and providing power as needed, and transitioning to Safe, Survival, or Recovery modes in the event of anomalies\cite{drewienAlwaysNeverSafety2020}.

## Safety Framework

The Sandia study transplants the Always/Never reliability safety framework developed in the U.S. nuclear weapons domain to uncrewed RPO and on-orbit servicing: the system is always safe when its action is undesired and always available when its action is needed, combining the two into the design goal of "never unsafe"\cite{drewienAlwaysNeverSafety2020}. The consequences of uncrewed rendezvous and servicing activities cannot be ignored: collisions, loss of control, and debris from accidental breakup can endanger other spacecraft and may carry national security implications; this is the motivation for introducing high-grade safety frameworks into RPO and OOS\cite{drewienAlwaysNeverSafety2020}.

## Cislunar Perspective

In cislunar space, on-orbit maintenance, replenishment, and life extension of long-duration facilities and constellations rely on cross-spacecraft rendezvous interoperability. The Rendezvous Interoperability Standard (IRSIS) provides unified phase terminology, safety zones, and telemetry formats for such missions\cite{internationalRendezvousSystemInteroperability2019}. A cislunar on-orbit servicing network framework covering orbit selection, transfer design, and scheduling has also entered the research view, expanding a single servicing mission into a multi-target servicing network planning problem\cite{waldeckerOnorbitServicingNetworks2025}.

## Related Concepts

- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Rendezvous Interoperability Standard, IRSIS](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Keep-Out Sphere, KOS](/en/glossary/navigation/keep-out-sphere/)
- [Approach Ellipsoid, AE](/en/glossary/navigation/approach-ellipsoid/)
