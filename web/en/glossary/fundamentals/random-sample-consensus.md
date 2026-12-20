---
title: Random Sample Consensus (RANSAC)
description: 'An iterative algorithm for robustly estimating model parameters from observations containing gross errors: it repeatedly samples a minimal random subset to fit a model and classifies inliers and outliers by a consensus criterion, taking the model with the highest support as the estimate. It is a standard means of filtering keypoint outliers in spacecraft vision-based pose estimation.'
keywords: random sample consensus, RANSAC, inlier, outlier, robust estimation, pose estimation, vision-based navigation
aliases:
  - RANSAC
  - random sample consensus
author: 天疆说
date: 2026-12-07
lastUpdated: 2026-12-07
wechatShare:
  title: Random Sample Consensus (RANSAC)
  desc: An iterative algorithm for robustly estimating model parameters from observations containing gross errors, and a standard outlier-filtering means in vision-based pose estimation.
  image: /logo.png
og:
  title: Random Sample Consensus (RANSAC) Explained | Term Definition
  description: 'An iterative algorithm for robustly estimating model parameters from observations containing gross errors: it repeatedly samples a minimal random subset to fit a model and classifies inliers and outliers by a consensus criterion, taking the model with the highest support as the estimate.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Random Sample Consensus (RANSAC) Explained | Term Definition
  description: An iterative algorithm for robustly estimating model parameters from observations containing gross errors, and a standard outlier-filtering means in vision-based pose estimation.
  image: /logo.png
permalink: /en/glossary/fundamentals/random-sample-consensus/
related:
  - ref: navigation/batch-least-squares-differential-correction
    relation: related
  - ref: navigation/pnp
    relation: related
  - ref: navigation/event-camera
    relation: related
---

# Random Sample Consensus (RANSAC)

## Definition

Random Sample Consensus (RANSAC) is a robust model estimation algorithm proposed by Fischler and Bolles: from an observation set containing gross errors, it repeatedly samples a minimal subset sufficient to determine the model parameters, tests the consistency of each candidate model against all observations, labels observations whose errors fall within the threshold as inliers and the rest as outliers, selects the model with the largest number of inliers, and re-solves for the final parameters using its inlier set\cite{fischlerRandomSampleConsensus1981}.

The algorithm relies only on random sampling and consistency testing, makes no assumption that gross errors follow a particular distribution, and still produces an estimate consistent with the true structure when the outlier fraction is high\cite{fischlerRandomSampleConsensus1981}.

## Relation to Least Squares

Least-squares-based estimators such as [batch least squares differential correction](/en/glossary/navigation/batch-least-squares-differential-correction/) substitute all observations together with the objective of minimizing the total sum of squared residuals, so a single gross error can pull the solution off. RANSAC takes the opposite approach: the model parameters come from trial solutions on small samples, while all observations only participate in voting on the degree of consensus, so gross errors are excluded from the final estimate\cite{fischlerRandomSampleConsensus1981,jawaidEventRGBFusion2026}.

## Use in Spacecraft Vision-Based Pose Estimation

Spacecraft pose estimation solves for the six-degree-of-freedom pose of a target spacecraft, that is, its position and attitude. A typical keypoint-based pipeline first regresses 2D keypoints and then solves the pose from 2D-to-3D correspondences, in which RANSAC filters outliers in the keypoint predictions and maximizes the inlier count, after which the inlier set is passed to a PnP-type algorithm to solve for the final pose\cite{jawaidEventRGBFusion2026}.

Event-RGB multi-sensor fusion further extends the input to RANSAC: keypoint observations from the RGB and event channels are concatenated and filtered jointly for consistency, and the optical-path and time alignment provided by the beam splitter allows the two channels' observations to be merged, so the pose is solved after the inlier count is doubled\cite{jawaidEventRGBFusion2026}.

## Related Concepts

- [Event Camera](/en/glossary/navigation/event-camera/)
- [Batch Least Squares Differential Correction](/en/glossary/navigation/batch-least-squares-differential-correction/)
- [Perspective-n-Point (PnP)](/en/glossary/navigation/pnp/)
