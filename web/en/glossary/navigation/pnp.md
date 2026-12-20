---
title: Perspective-n-Point (PnP) Pose Estimation
description: The problem and a class of algorithms for solving camera pose from n correspondences between 2D image points and known 3D object points. EPnP provides a high-accuracy solution with linear complexity in the number of correspondences and is one of the mainstream implementations for spacecraft visual pose estimation.
keywords: PnP, EPnP, Perspective-n-Point, perspective-n-point, PnP problem, pose estimation, camera pose, keypoint, visual navigation, spacecraft pose estimation
aliases:
  - PnP
  - EPnP
  - PnP 问题
  - Perspective-n-Point
  - perspective-n-point
  - 透视 n 点问题
  - EPnP 算法
  - efficient perspective-n-point
author: 天疆说
date: 2026-12-07
lastUpdated: 2026-12-07
wechatShare:
  title: Perspective-n-Point (PnP) Pose Estimation
  desc: Solve camera pose from 2D and 3D correspondences; EPnP gives a linear-complexity solution.
  image: /logo.png
og:
  title: Perspective-n-Point (PnP) Explained | Term Definition
  description: The problem and a class of algorithms for solving camera pose from n correspondences between 2D image points and known 3D object points. EPnP provides a high-accuracy solution with linear complexity in the number of correspondences and is one of the mainstream implementations for spacecraft visual pose estimation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Perspective-n-Point (PnP) Explained | Term Definition
  description: Solve camera pose from 2D and 3D correspondences; EPnP gives a linear-complexity solution.
  image: /logo.png
permalink: /en/glossary/navigation/pnp/
related:
  - ref: fundamentals/random-sample-consensus
    relation: related
  - ref: navigation/event-camera
    relation: related
---

# Perspective-n-Point (PnP) Pose Estimation

## Definition

Perspective-n-Point (PnP) pose estimation is the problem of solving camera pose from n correspondences between 2D image points and known 3D object points: several 3D points are preselected on the surface of the target spacecraft, a vision algorithm regresses their 2D positions in the image, and once the 2D-3D correspondences are established, the camera's rotation and translation can be solved. In space applications, the quantity solved is usually the six-degree-of-freedom pose of the tracking camera relative to the target spacecraft\cite{jawaidEventRGBFusion2026}.

A typical two-stage spacecraft pose estimation pipeline first regresses 2D keypoints (directly or via heatmaps) and then solves the pose from 2D-3D correspondences. Keypoint predictions inevitably contain outliers, so PnP is usually paired with RANSAC. [Random Sample Consensus](/en/glossary/fundamentals/random-sample-consensus/) (RANSAC) filters outliers and maximizes the number of inliers, and the inlier set is then passed to the PnP algorithm to obtain the final pose\cite{jawaidEventRGBFusion2026}.

## EPnP Solution

EPnP is a PnP algorithm proposed by Lepetit, Moreno-Noguer, and Fua, with solution complexity linear in the number of correspondences n, i.e., O(n)\cite{lepetitEPnP2009}. OpenCV provides an implementation of this algorithm, which is a common choice in spacecraft pose estimation research: the 2026 Event-RGB fusion pose estimation pipeline of Jawaid et al. uses OpenCV's EPnP implementation for the final pose solution\cite{jawaidEventRGBFusion2026}.

The behavior of this implementation has a noteworthy detail. When RANSAC finds fewer than 4 inliers, the solver cannot give a unique result, and OpenCV's EPnP implementation outputs a default zero rotation and zero translation; the result must be checked for this degenerate case\cite{jawaidEventRGBFusion2026}.

## Related Concepts

- [Random Sample Consensus (RANSAC)](/en/glossary/fundamentals/random-sample-consensus/)
- [Event Camera](/en/glossary/navigation/event-camera/)
