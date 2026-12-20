---
title: Automatic Abort Corridor (AAC)
description: A corridor autonomously monitored by the chaser in automatic mode, with an automatic abort executed whenever the corridor is exceeded. The International Rendezvous System Interoperability Standards (IRSIS) initial upper limit is ±7.5°, making it an automatic gatekeeping boundary for trajectory safety in the final rendezvous phase.
keywords: automatic abort corridor, Automatic Abort Corridor, AAC, abort corridor, manual abort corridor, MAC, abort, trajectory safety, rendezvous and docking, IRSIS, Monte Carlo
aliases:
  - Automatic Abort Corridor
  - AAC
  - 自动中止走廊
author: 天疆说
date: 2026-12-06
lastUpdated: 2026-12-06
wechatShare:
  title: Automatic Abort Corridor (AAC)
  desc: A corridor in automatic mode where exceeding the boundary triggers an automatic abort; the IRSIS initial upper limit is ±7.5°.
  image: /logo.png
og:
  title: Automatic Abort Corridor (AAC) Explained | Term Definition
  description: A corridor autonomously monitored by the chaser in automatic mode, with an automatic abort executed whenever the corridor is exceeded. The International Rendezvous System Interoperability Standards (IRSIS) initial upper limit is ±7.5°, making it an automatic gatekeeping boundary for trajectory safety in the final rendezvous phase.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Automatic Abort Corridor (AAC) Explained | Term Definition
  description: A corridor in automatic mode where exceeding the boundary triggers an automatic abort; the IRSIS initial upper limit is ±7.5°.
  image: /logo.png
permalink: /en/glossary/navigation/automatic-abort-corridor/
related:
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
---

# Automatic Abort Corridor (AAC)

## Definition

The Automatic Abort Corridor (AAC) is one of the abort corridors defined by the International Rendezvous System Interoperability Standards (IRSIS): when the chaser spacecraft flies in automatic mode, it autonomously monitors this predefined corridor and automatically executes an abort upon sensing an excursion\cite{internationalRendezvousSystemInteroperability2019}. The initial upper limit of the corridor is $\pm 7.5^\circ$, marked as to be confirmed (TBC) in the baseline, and is subsequently refined in Monte Carlo analysis with a 3-sigma trajectory dispersion; the value is an analyzed spatial boundary with safety margin, balancing target safety and mission success\cite{internationalRendezvousSystemInteroperability2019}.

The abort command places the chaser on a 24 h safe free-drift trajectory, and this 24 h duration is also marked TBC in the baseline. IRSIS requires the chaser to be capable of executing three classes of abort commands: those issued automatically by onboard systems, those initiated by the crew, and external commands from the target crew or ground control\cite{internationalRendezvousSystemInteroperability2019}.

## Relationship to the Manual Abort Corridor

Alongside the AAC is the Manual Abort Corridor (MAC): it is monitored by the crew of either spacecraft or by ground operators, and a human executes the abort when an excursion is observed. The initial MAC size is $\pm 10^\circ$, likewise marked TBC. The MAC must be larger than the AAC with margin for monitoring errors (camera pointing error, attitude error, and so on), and smaller than the monitoring capability (camera field of view); the three form a nested relationship in which the AAC is smallest, the MAC is in the middle, and the field of view is largest\cite{internationalRendezvousSystemInteroperability2019}.

## Design Motivation

The motivation for standardizing corridor sizes comes from International Space Station rendezvous experience: each chaser's abort corridor differed and was written separately in its own interface control document, requiring separate crew and ground personnel training and verification. IRSIS standardizes the corridor definition to reduce crew burden. Specific sizes are still tailored to each vehicle's dynamics, system capability, and environment\cite{internationalRendezvousSystemInteroperability2019}.

## Related Concepts

- [International Rendezvous System Interoperability Standards (IRSIS)](/en/glossary/navigation/rendezvous-interoperability-standard/)
- [Passive Safety](/en/glossary/navigation/passive-safety/)
- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)
- [Keep-Out Sphere (KOS)](/en/glossary/navigation/keep-out-sphere/)
