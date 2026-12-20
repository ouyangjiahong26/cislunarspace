---
title: Variable Range Pointing Vector (VRPV)
description: An observation modeling approach in angles-only tracking that constructs a three-dimensional pseudo-measurement from the predicted range and the measured line-of-sight direction, and injects artificial noise along the radial direction to inflate the radial pseudo-measurement variance. It excludes the unmeasurable slant range from effective information while retaining the two transverse angular constraints, and is used to suppress excessive radial corrections during measurement re-acquisition after observation gaps and target maneuvers.
keywords: Variable Range Pointing Vector, VRPV, variable range pointing vector, pointing vector, pseudo-measurement, pseudomeasurement, pseudo-measurement, angles-only tracking, angles-only orbit determination, cislunar space, non-cooperative maneuvering target, observation gap, strong tracking filter, fading factor, radial noise
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-20
wechatShare:
  title: Variable Range Pointing Vector (VRPV)
  desc: An angles-only tracking modeling approach that constructs a three-dimensional pseudo-measurement from predicted range and line-of-sight direction and injects artificial radial noise.
  image: /logo.png
og:
  title: Variable Range Pointing Vector (VRPV) Explained | Term Definition
  description: An angles-only tracking modeling approach that constructs a three-dimensional pseudo-measurement from predicted range and measured line-of-sight direction and injects artificial radial noise, including pointing-frame residual decomposition, radial pseudo-measurement variance inflation, and LD-APV filter usage.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Variable Range Pointing Vector (VRPV) Explained | Term Definition
  description: Constructs a three-dimensional pseudo-measurement from predicted range and line-of-sight direction and injects artificial radial noise, for cislunar angles-only maneuvering target tracking.
  image: /logo.png
permalink: /en/glossary/navigation/variable-range-pointing-vector/
aliases:
  - Variable Range Pointing Vector
  - variable range pointing vector
  - VRPV
  - 可变距离指向矢量
related:
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/very-short-arc
    relation: related
  - ref: navigation/oc-residual
    relation: related
  - ref: navigation/strong-tracking-filter
    relation: related
---

# Variable Range Pointing Vector (VRPV)

> Term source: Robust Angles-Only Tracking of Cislunar Noncooperative Maneuvering Targets with Observation Gaps (Luo, Yang, Li, and Duan, 2026)

## Definition

The Variable Range Pointing Vector (VRPV) is an angles-only tracking modeling approach that constructs a three-dimensional pseudo-measurement from the predicted range and the measured line-of-sight direction, and injects artificial radial noise. Let the observing spacecraft position be $\boldsymbol{r}_s$, the target position predicted relative to the observer be $\hat{\boldsymbol{\rho}}=\hat{\boldsymbol{r}}-\boldsymbol{r}_s$, the predicted range be $\hat{\rho}=\lVert\hat{\boldsymbol{\rho}}\rVert$, the predicted unit line-of-sight direction be $\hat{\boldsymbol{u}}=\hat{\boldsymbol{\rho}}/\hat{\rho}$, and the unit line-of-sight direction measured by the optical sensor be $\boldsymbol{u}$. VRPV takes the measurement to be a pointing vector whose length is the predicted range, and takes the predicted pointing vector to be the predicted relative position, namely

$$\tilde{\boldsymbol{z}}=\hat{\rho}\,\boldsymbol{u},\qquad \boldsymbol{h}(\hat{\boldsymbol{x}})=\hat{\rho}\,\hat{\boldsymbol{u}}=\hat{\boldsymbol{\rho}},$$

The measurement residual is $\boldsymbol{\nu}=\tilde{\boldsymbol{z}}-\boldsymbol{h}(\hat{\boldsymbol{x}})=\hat{\rho}(\boldsymbol{u}-\hat{\boldsymbol{u}})$. The length of the pointing vector is determined by the filter's current predicted range and varies with the time step, hence the name variable range. It embeds two-dimensional angular observation in three-dimensional Cartesian space so that standard Kalman-type filters can directly use additive measurement updates, while artificially inflating the radial pseudo-measurement variance to express that slant range is not actually measured and radial information remains very weak \cite{luoRobustAnglesOnlyTracking2026}.

## Residual and Noise in the Pointing Coordinate System

Projecting the residual into the pointing coordinate system with the predicted line-of-sight direction $\hat{\boldsymbol{u}}$ as the radial axis decomposes it into a radial component along the line of sight and a transverse component perpendicular to the line of sight. Let the angle between the true and predicted line-of-sight directions be $\delta\theta$. Under small-angle mismatch, the transverse component has magnitude on the order of $\hat{\rho}\,\delta\theta$, proportional to $\delta\theta$. The radial component is

$$\boldsymbol{\nu}\cdot\hat{\boldsymbol{u}}=\hat{\rho}\left(\cos\delta\theta-1\right)\approx-\frac{1}{2}\hat{\rho}\,\delta\theta^{2},$$

which is a second-order small quantity in $\delta\theta$. The radial innovation is insensitive to small line-of-sight mismatch while the transverse innovation is the dominant term; this order difference is the basis for handling radial and transverse judgments separately \cite{luoRobustAnglesOnlyTracking2026}.

VRPV uses a block-diagonal form for the measurement noise covariance in the pointing coordinate system. Artificial radial noise is added to the radial pseudo-measurement variance on top of the transverse variance corresponding to angle measurement accuracy, making it markedly larger, while the transverse variance is still determined by angle measurement accuracy:

$$\boldsymbol{R}=
\begin{bmatrix}
\sigma_r^{2} & 0 & 0\\
0 & \hat{\rho}^{2}\sigma_\theta^{2} & 0\\
0 & 0 & \hat{\rho}^{2}\sigma_\theta^{2}
\end{bmatrix},$$

where $\sigma_r^{2}$ is the radial pseudo-measurement variance with dimensions of length squared, includes artificial radial noise, and is in an inflated state; $\sigma_\theta^{2}$ is the angular noise variance, which multiplied by the squared predicted range becomes the equivalent position noise variance in the two transverse directions; and the matrix is written in the pointing coordinate system. The artificial radial noise is not a sensor error model, but a modeling means of writing the unobservability of slant range into the measurement noise \cite{luoRobustAnglesOnlyTracking2026}.

## Why Artificial Radial Noise Is Needed

Angles-only observation provides only two transverse constraints on line-of-sight direction at each instant; slant range and range rate cannot be directly measured, and the depth along the line of sight is weakly observable \cite{chen2026constellationOptimization}. If the pointing vector is treated as an ordinary three-dimensional measurement with an accurate radial reading, the filter overestimates radial observability, underestimates slant range error in the covariance, and produces an update gain along the line of sight that is too large. For space-based angles-only tracking of non-cooperative maneuvering targets in cislunar space, this risk is more prominent after observation gaps. A maneuver occurs within an observation gap, prior error accumulates through the gap, and when the target is observed again, conventional strong tracking filters lack direct radial information and tend to produce radial corrections beyond a reasonable range \cite{luoRobustAnglesOnlyTracking2026}. Injecting artificial radial noise increases the radial pseudo-measurement variance so that the radial Kalman gain remains small and the measurement update corrects the state mainly in the two transverse directions, neither fabricating radial information nor giving up the structure of a three-dimensional measurement update \cite{luoRobustAnglesOnlyTracking2026}.

## Usage in Angles-Only Tracking

Luo, Yang, Li, and Duan 2026 study space-based angles-only tracking with observation gaps under the cislunar circular restricted three-body problem and propose a line-of-sight-discriminated adaptive pointing vector filter (LD-APV) for cislunar non-cooperative maneuvering targets \cite{luoRobustAnglesOnlyTracking2026}. The filter transforms the VRPV residual into the pointing coordinate system and evaluates radial and transverse fading-factor candidates separately. The transverse test excludes the inflated radial pseudo-measurement variance, because under the derivation conditions the final scalar factor is usually dominated by the transverse direction. The final scalar fading factor is applied globally to the covariance, and weak radial regularization then limits the Kalman gain along the line-of-sight direction to alleviate excessive radial corrections after measurement re-acquisition \cite{luoRobustAnglesOnlyTracking2026}. Simulation results show that LD-APV is more robust than existing strong tracking filtering methods, with the difference especially pronounced in co-orbital tracking scenarios where target maneuvers and long observation gaps coincide \cite{luoRobustAnglesOnlyTracking2026}.

## Distinction from Adjacent Concepts

VRPV differs from [angles-only orbit determination](/en/glossary/navigation/angles-only-orbit-determination/). Angles-only orbit determination refers to the whole problem and set of methods for determining an orbit using only line-of-sight direction observations, whereas VRPV is a pseudo-measurement representation used by filters when processing angular observations within it.

VRPV differs from raw angular observations. An optical sensor outputs azimuth and elevation angles or right ascension and declination, which physically contain only two-dimensional transverse information. VRPV is a three-dimensional pseudo-measurement synthesized from predicted range and measured line-of-sight direction, whose radial length comes from the predicted state rather than independent ranging.

VRPV differs from a Cartesian position measurement. The noise of a position measurement is small in all three directions and directly provides radial information. The noise covariance of VRPV is inflated along the radial direction in the pointing coordinate system, and the radial innovation is further weakened; the two have different meanings for the covariance.

The VRPV residual is the vector used in the filter update. It belongs to the same class of observed-minus-computed residuals as the commonly used [OC Residual](/en/glossary/navigation/oc-residual/) in orbit determination, but the VRPV residual is defined on the synthesized three-dimensional pointing measurement rather than on direct angle or range data.

## Related Concepts

- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)
- [Extended Kalman Filter (EKF)](/en/glossary/navigation/ekf/)
- [Very Short Arc (VSA)](/en/glossary/navigation/very-short-arc/)
- [OC Residual](/en/glossary/navigation/oc-residual/)
- [Strong Tracking Filter](/en/glossary/navigation/strong-tracking-filter/)
