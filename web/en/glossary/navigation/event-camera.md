---
title: Event Camera
description: A neuromorphic vision sensor that asynchronously records pixel brightness changes, with a dynamic range far higher than conventional RGB cameras (literature reports around 120 dB). It can still image under harsh lighting, its signal-to-noise ratio drops at low relative motion, and it is fused with RGB for spacecraft pose estimation.
keywords: event camera, event-based camera, neuromorphic camera, dynamic vision sensor, DVS, dynamic range, event data, pose estimation, Event-RGB fusion
aliases:
  - event camera
  - event-based camera
  - 事件相机
  - 神经形态相机
  - 动态视觉传感器
  - DVS
author: 天疆说
date: 2026-12-07
lastUpdated: 2026-12-07
wechatShare:
  title: Event Camera
  desc: A neuromorphic sensor that records brightness changes asynchronously and can still image under harsh lighting.
  image: /logo.png
og:
  title: Event Camera Explained | Term Definition
  description: A neuromorphic vision sensor that asynchronously records pixel brightness changes, with a dynamic range far higher than conventional RGB cameras. It can still image under harsh lighting and is fused with RGB for spacecraft pose estimation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Event Camera Explained | Term Definition
  description: A neuromorphic sensor that records brightness changes asynchronously and can still image under harsh lighting.
  image: /logo.png
permalink: /en/glossary/navigation/event-camera/
related:
  - ref: navigation/pnp
    relation: related
  - ref: fundamentals/random-sample-consensus
    relation: related
  - ref: navigation/contrast-maximization
    relation: related
  - ref: navigation/image-of-warped-events
    relation: related
---

# Event Camera

## Definition

An event camera, also called a neuromorphic camera or dynamic vision sensor, has pixels that operate asynchronously, detecting and recording brightness changes rather than outputting full images at a fixed frame rate\cite{jawaidEventRGBFusion2026}. Its dynamic range is far higher than that of conventional RGB cameras; the literature reports a difference of about 120 dB versus 50 dB, and the first-generation asynchronous time-based image sensor proposed by Lichtsteiner et al. reached a 120 dB dynamic range with microsecond latency\cite{jawaidEventRGBFusion2026,lichtsteinerLatency2008}.

The high dynamic range allows event cameras to resolve scene structure under harsh lighting: glare, overexposure, halos, and lens flare from direct strong light clip pixels or occlude targets in conventional RGB cameras, whereas event cameras can provide the structural outline of occluded targets. The cost is lower spatial resolution, and at low relative motion brightness changes are few, so the signal-to-noise ratio of event signals inherently drops, affecting pose estimation accuracy\cite{jawaidEventRGBFusion2026}.

## Fusion with RGB Cameras

The two sensor types are complementary. RGB cameras offer high resolution and a mature algorithm ecosystem but are strongly affected by harsh lighting. Event cameras resist harsh lighting but degrade at low relative motion. The key engineering point of fusion is aligning the two optical paths: Jawaid et al. use a beam-splitting prism to precisely align the viewpoints of the RGB camera and the event camera, achieving synchronous acquisition in both optical path and time\cite{jawaidEventRGBFusion2026}.

In the pose estimation pipeline, keypoint observations from the two channels are concatenated and [Random Sample Consensus](/en/glossary/fundamentals/random-sample-consensus/) (RANSAC) jointly filters outliers, and inliers are passed to [Perspective-n-Point](/en/glossary/navigation/pnp/) (PnP) to solve for the final pose. An uncertainty estimate is additionally used to detect extreme conditions in which one channel fails\cite{jawaidEventRGBFusion2026}.

## Related Concepts

- [Perspective-n-Point (PnP)](/en/glossary/navigation/pnp/)
- [Random Sample Consensus (RANSAC)](/en/glossary/fundamentals/random-sample-consensus/)
- [Contrast Maximization (CMax)](/en/glossary/navigation/contrast-maximization/)
- [Image of Warped Events (IWE)](/en/glossary/navigation/image-of-warped-events/)
