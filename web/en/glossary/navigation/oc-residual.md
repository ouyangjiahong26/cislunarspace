---
title: O-C Residual (OC Residual)
description: The difference between the observed value and the computed value for a single observation, where the computed value is predicted by propagating the currently estimated orbital state through a dynamics model. A standard quantity in orbit determination and astrometry for assessing how well an orbital solution matches observations; least-squares estimation uses the sum of squared residuals as its objective function, and acceptable-region initial orbit determination searches for an initial orbit within the region by minimizing the total residual.
keywords: OC residual, observation-minus-computation residual, O-C residual, orbit determination, initial orbit determination, least squares, acceptable region
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-12-19
wechatShare:
  title: O-C Residual (OC Residual)
  desc: The difference of observation minus computation, the basic measure of how well an orbital solution matches observations and the objective function of acceptable-region initial orbit determination.
  image: /logo.png
og:
  title: O-C Residual (OC Residual) Explained | Term Definition
  description: The difference between the observed value and the computed value for a single observation, where the computed value is predicted by propagating the currently estimated orbital state through a dynamics model. A standard quantity in orbit determination and astrometry for assessing how well an orbital solution matches observations; least-squares estimation uses the sum of squared residuals as its objective function, and acceptable-region initial orbit determination searches for an initial orbit within the region by minimizing the total residual.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: O-C Residual (OC Residual) Explained | Term Definition
  description: The difference between the observed value and the computed value for a single observation, where the computed value is predicted by propagating the currently estimated orbital state through a dynamics model. A standard quantity in orbit determination and astrometry for assessing how well an orbital solution matches observations; least-squares estimation uses the sum of squared residuals as its objective function, and acceptable-region initial orbit determination searches for an initial orbit within the region by minimizing the total residual.
  image: /logo.png
permalink: /en/glossary/navigation/oc-residual/
aliases:
  - OC residual
  - O-C residual
  - observation-minus-computation residual
  - 观测残差
related:
  - ref: navigation/very-short-arc
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: navigation/variable-range-pointing-vector
    relation: related
---

# O-C Residual (OC Residual)

## Definition

The O-C residual (OC residual, observation-minus-computation residual) refers to the difference between the observed value and the computed value of a single observation. The observed value comes from measurement equipment, while the computed value is obtained by integrating or propagating the currently estimated orbital state through a dynamics model; in astrometry it is denoted O-C, with O from observed and C from computed. The residual characterizes how well the orbital solution matches the observation data and is the basic measure in orbit determination and precise orbit determination \cite{valladoFundamentalsAstrodynamicsApplications2022}. In cislunar DRO initial orbit determination, Qiu et al. propagate candidate $(\rho, \dot{\rho})$ combinations within the acceptable region to generate predicted observations, compare them with actual observations to compute OC residuals, and search for the initial orbit within the region by minimizing the total residual \cite{qiuDroInitialOrbit2025}.

## Mathematical Form

Let the observation data be $Z_{\mathrm{ob}}$ and the predicted data obtained by propagating a candidate orbit be $Z_{\mathrm{pre}}$. The residual of a single observation is the difference between the two, $\delta = Z_{\mathrm{ob}} - Z_{\mathrm{pre}}$. Qiu et al. (2025) denote the square of a single residual as

$$
\mathrm{Res}(\rho, \dot{\rho}) = \left(Z_{\mathrm{ob}} - Z_{\mathrm{pre}}\right)^{2}
$$

where $(\rho, \dot{\rho})$ is a candidate combination of slant range and slant range rate within the acceptable region. The dimension of $Z$ varies with observation type: azimuth and elevation for angular observations, range for range observations, and range rate for range-rate observations.

## General Role in Orbit Determination

Batch least-squares estimation uses the sum of squared residuals (usually with an observation weight matrix) as its objective function, iteratively correcting the orbital state until the residuals converge to the observation noise level; here the observation residuals replace the terminal constraints in the shooting problem \cite{valladoFundamentalsAstrodynamicsApplications2022}. This estimation framework shares the same mathematical foundation as [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/), and Vallado 2022 directly names the corresponding least-squares algorithm Differential Correction. Residual sequences are also used to evaluate observation quality, reject gross errors, and monitor orbit determination accuracy.

## Use in Acceptable-Region Initial Orbit Determination

Under [very short arc](/en/glossary/navigation/very-short-arc/) pure angular observation conditions, the slant range $\rho$ and slant range rate $\dot{\rho}$ cannot be measured directly, so classical initial orbit determination methods fail. The acceptable-region method first constrains the $(\rho, \dot{\rho})$ plane using orbital characteristic parameters to obtain a subregion of candidate combinations. Within the final constrained acceptable region, each candidate $(\rho, \dot{\rho})$ is propagated through the state transition matrix $\boldsymbol{\Phi}$ to generate predicted observations, and the residual of each observation is computed by the formula above; the objective function minimizes the total residual over N observations

$$
\mathrm{RES} = \min_{(\rho,\dot{\rho})} \sum_{i=1}^{N} \mathrm{Res}_{i}(\rho, \dot{\rho})
$$

The optimal combination directly yields the state vector of the DRO target. Compared with traditional schemes relying on extensive numerical integration, this scheme replaces point-by-point orbit integration with state transition matrix propagation, reducing the convergence time to half of the original for the same number of nodes \cite{qiuDroInitialOrbit2025}.

## Related Concepts

- [Very Short Arc](/en/glossary/navigation/very-short-arc/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Variable Range Pointing Vector](/en/glossary/navigation/variable-range-pointing-vector/)
