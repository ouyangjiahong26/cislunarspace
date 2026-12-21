---
title: Time Synchronization Accuracy
description: The accuracy of time alignment between satellites achieved through ranging signals; this study shows that a LiAISON system based on DRO satellites can achieve time synchronization accuracy better than 100 nanoseconds.
keywords: time synchronization accuracy, Time Synchronization Accuracy, autonomous navigation, orbit determination, ranging
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Time Synchronization Accuracy
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Time Synchronization Accuracy Explained | Term Definition
  description: The accuracy of time alignment between satellites achieved through ranging signals; this study shows that a LiAISON system based on DRO satellites can achieve time synchronization accuracy better than 100 nanoseconds.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Time Synchronization Accuracy Explained | Term Definition
  description: The accuracy of time alignment between satellites achieved through ranging signals; this study shows that a LiAISON system based on DRO satellites can achieve time synchronization accuracy better than 100 nanoseconds.
  image: /logo.png
permalink: /en/glossary/navigation/time-synchronization-accuracy/
related:
  - ref: navigation/pnt
    relation: related
---

# Time Synchronization Accuracy

## Definition

Time synchronization accuracy is the accuracy of time alignment between satellites achieved through ranging signals, usually expressed as the residual of the inter-satellite clock offset. A [LiAISON](/en/glossary/navigation/liaison-navigation/) (Linked Autonomous Interplanetary Satellite Orbit Navigation) system based on distant retrograde orbit (DRO) satellites achieves time synchronization accuracy better than 100 nanoseconds when dynamic model errors and clock model errors are taken into account \cite{wangJointNavigationPerformance2019}.

## Physical Mechanism and Engineering Value

A one-way range observation is the sum of the geometric distance and the delay caused by the clock offset. Separating the clock offset from the range requires extra information: two-way ranging cancels the geometric distance by combining the two directions and yields the clock offset directly, while a one-way link relies on orbit priors or dynamical characteristics. LiAISON pairs a DRO satellite with a satellite on another cislunar orbit. The dynamical difference between the two orbits makes clock errors and orbit errors propagate differently through the filter, so a joint orbit determination estimates them separately and one-way inter-satellite ranging yields both orbits and clock offsets, and the study quantified the influence of dynamic and clock model errors \cite{wangJointNavigationPerformance2019}. An autonomous time synchronization scheme for a cislunar navigation system combines inter-satellite ranging with onboard clock models to maintain the constellation time scale without ground stations \cite{tengAutonomousTimeSynchronization2025}, and a study of the accuracy and stability of two-way time transfer over the Earth-Moon distance establishes the level reachable at the link level \cite{liuAccuracyStabilityStudy2025}. Time synchronization accuracy translates directly into the user ranging error of one-way positioning, since 100 nanoseconds correspond to about 30 meters of light path, so it is equivalent to the time scale accuracy of the navigation system. The factors that affect it include atomic clock stability, the estimation accuracy of clock model parameters, inter-satellite link noise, antenna delay calibration, and the arc length and geometry of the joint orbit determination. Better onboard clocks, two-way comparisons, longer observation arcs, and more adequate clock models improve it, which is also a prerequisite for autonomous operation in cislunar space.

## Related Concepts

- [Geocentric Celestial Reference Frame](/en/glossary/fundamentals/inertial-reference-frames/)
- [Operational Orbit Library](/en/glossary/orbits/operational-orbit-library/)
- [Global Search](/en/glossary/fundamentals/global-search/)
- Attitude Determination and Control System
- [Positioning, Navigation and Timing (PNT)](/en/glossary/navigation/pnt/)
- [High-Precision Cislunar Space-Time Benchmark](/en/glossary/navigation/high-precision-cislunar-space-time-benchmark/)
- [Liaison Navigation](/en/glossary/navigation/liaison-navigation/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Bidirectional Inter-Satellite Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
