---
title: Orbit Improvement
description: An orbit determination process that starts from an initial or prior orbit, jointly processes tracking observations and a dynamical model in a weighted least-squares estimate, and iteratively corrects orbit parameters to minimize observation residuals. Covers the observation model, design matrix, normal equations, convergence criteria, and cislunar applications.
keywords: orbit improvement, Orbit Improvement, orbit determination, precise orbit determination, observation residual, least squares, normal equations, data weighting, navigation
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-13
wechatShare:
  title: Orbit Improvement
  desc: Estimation process that refines an initial orbit into a precise orbit by minimizing observation residuals.
  image: /logo.png
og:
  title: Orbit Improvement Explained | Term Definition
  description: Observation model, weighted least-squares estimation, convergence criteria, and cislunar orbit determination results for orbit improvement.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Orbit Improvement Explained | Term Definition
  description: Observation model, weighted least-squares estimation, convergence criteria, and cislunar orbit determination results for orbit improvement.
  image: /logo.png
permalink: /en/glossary/navigation/orbit-improvement/
aliases:
  - 轨道改进
  - Orbit Improvement
  - orbit improvement
related:
  - ref: navigation/batch-least-squares-differential-correction
    relation: related
  - ref: navigation/ground-space-joint-orbit-determination
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: dynamics/foundations/laplace-method
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/laod
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# Orbit Improvement

## Definition

Orbit improvement is the orbit determination process that, starting from an initial or prior orbit, jointly uses a batch of tracking observations and a dynamical model to estimate and iteratively correct the orbit parameters so that the observation residuals are minimized in the weighted least-squares sense\cite{escobalMethodsOrbitDetermination1965,valladoFundamentalsAstrodynamicsApplications2022}.

Orbit determination generally proceeds in two steps. Initial orbit determination uses only a short arc of observations to obtain a convergent initial orbit, and the result is guaranteed only to be compatible with a small number of observations. Orbit improvement starts from this initial value, places all available observations—ranging, range rate, angles, VLBI, and others—into the same estimation process, estimates the initial orbit state, and estimates dynamical parameters as needed, until the residuals no longer decrease with iteration. Orbit improvement and precise orbit determination describe different aspects of the same thing: the former emphasizes iterative refinement starting from an initial value, while the latter emphasizes the accuracy finally achieved by the orbit.

## Observation Model and Estimation Principle

Let the observation vector at time $t_k$ be $\mathbf{y}_k$, the orbit state be $\mathbf{x}_k$, and the observation equation be

$$\mathbf{y}_k=\mathbf{h}_k(\mathbf{x}_k)+\boldsymbol{\varepsilon}_k,$$

where $\mathbf{h}_k$ is the observation function and $\boldsymbol{\varepsilon}_k$ is the observation noise. The reference orbit $\bar{\mathbf{x}}_k$ is obtained by propagating the initial value $\bar{\mathbf{x}}_0$ at the reference epoch $t_0$ through the nonlinear dynamical model. Linearizing the observation equation around the reference orbit, the state deviation propagates as $\delta\mathbf{x}_k=\boldsymbol{\Phi}(t_k,t_0)\delta\mathbf{x}_0$, where $\boldsymbol{\Phi}=\partial\mathbf{x}_k/\partial\mathbf{x}_0$ is the state transition matrix.

Different observables constrain different state components. Ranging gives slant range and constrains position along the line of sight. Range rate gives the range rate and constrains radial velocity. Angles give azimuth and elevation and constrain only the two directions perpendicular to the line of sight. VLBI delay and delay rate give the signal direction and its rate through baseline projection, supplementing transverse position and velocity information. Cislunar orbit determination typically processes these observations jointly: ranging and range rate constrain the line-of-sight direction, while angles and VLBI constrain the transverse directions\cite{valladoFundamentalsAstrodynamicsApplications2022,KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}.

The observation residual is taken as $\mathbf{b}_k=\mathbf{y}_k-\mathbf{h}_k(\bar{\mathbf{x}}_k)$, and the design matrix is

$$\mathbf{H}_k=\frac{\partial \mathbf{h}_k}{\partial \mathbf{x}_k}\boldsymbol{\Phi}(t_k,t_0).$$

Weighted least squares minimizes the weighted sum of squares of the residuals $\sum_k \mathbf{b}_k^{\mathsf T}\mathbf{W}_k\mathbf{b}_k$, where $\mathbf{W}_k$ is the observation weight matrix, usually taken as the inverse of the observation covariance matrix. Setting the derivative of the residuals with respect to the state increment to zero gives the normal equations

$$\left(\sum_k \mathbf{H}_k^{\mathsf T}\mathbf{W}_k\mathbf{H}_k\right)\delta\mathbf{x}_0=\sum_k \mathbf{H}_k^{\mathsf T}\mathbf{W}_k\mathbf{b}_k.$$

After solving for $\delta\mathbf{x}_0$, the reference orbit is updated, and the process is re-linearized and iterated. Besides the initial orbit state, the estimated parameters may also include solar radiation pressure coefficients, atmospheric drag coefficients, station coordinates, clock offsets, and systematic biases; whether to include them is decided by the information content of the observations and the accuracy requirements of the mission\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Convergence Criteria and Residual Analysis

There is more than one criterion for iterative convergence. Commonly, both the change in the norm of the parameter increment and the change in the weighted residual root-mean-square relative to the previous iteration must fall below thresholds, while the cost function tends to a plateau. A small change in parameters alone is not sufficient, since the residuals may still have structure.

Post-fit residuals after convergence should be counted separately for each observable by mean and root-mean-square, and compared with the observation noise level. Residuals that show trends with time or elevation indicate missing terms in the dynamical model or systematic biases in the observations. In cislunar orbit determination, common missing terms include lunar non-spherical gravity, solar radiation pressure, and planetary perturbation models; common systematic biases include VLBI equipment delays, station coordinate errors, and tropospheric delays. Systematic biases are not averaged out by more observations and must be calibrated separately or estimated as parameters, otherwise they enter the orbit solution directly\cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}.

Data weights are determined by observation accuracy and correlation. Observations from the same station over the same period are often correlated; simply weighting by standard deviation overestimates the information content. Gross errors must be identified and rejected during iteration; otherwise the least-squares solution will be pulled off by a few outliers.

The existence and uniqueness of the least-squares solution depend on whether the normal matrix has full rank. Having more observations than estimated parameters is the normal case, and the normal equations have a unique solution. In short-arc, single-station angle-only, or weak observation geometry cases, the rows become nearly linearly dependent, the normal matrix becomes ill-conditioned or even rank deficient, and the parameter solution is sensitive to noise; multi-station and multi-source observations, longer arcs, or prior constraints and regularization are then required\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Cislunar Applications

Measured data from Chang'e-5 show that the gain of orbit improvement varies with the orbit segment. In the transfer segment, calibrating the VLBI systematic bias can bring the result better than 500 m, while the improvement in the lunar orbit segment is less than 10\%, and without systematic bias calibration the result may even become worse. Full data and error analysis are given in [Very Long Baseline Interferometry](/en/glossary/navigation/vlbi/)\cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}. This shows that the gain of orbit improvement depends on the observation geometry and the error model; more data is not always better.

Simulations of distant retrograde orbits show the same trend. A 2-day short arc with ranging alone gives orbit determination accuracy on the order of kilometers; adding VLBI improves it to the order of hundreds of meters, and the 7-day prediction deviation decreases accordingly\cite{huangAnalysisCislunarDRO2024}.

Cislunar navigation constellations move orbit improvement onboard. The gravitational asymmetry near libration points gives inter-satellite link observations the capability to determine the constellation's absolute orbit; simulations show that a four-satellite configuration can complete orbit determination using inter-satellite links alone\cite{xuOrbitDeterminationEarthmoon2024}. Onboard autonomous orbit determination is constrained by computation and model size; planetary ephemerides can be simplified with fixed-step Hermite interpolation, and to maintain 10 m accuracy over a 30-day extrapolation only the gravitational perturbations of the Moon, Sun, Venus, Saturn, and Jupiter need be retained\cite{lvPreciseOrbitDetermination2025}.

## Conceptual Distinctions

Orbit improvement and initial orbit determination are two stages of the same workflow. Initial orbit determination uses only short-arc observations and aims at a convergent initial value, not accuracy. Orbit improvement uses all observations and a full dynamical model and aims at accuracy. Using the initial orbit result directly as a precise orbit ignores the systematic and model errors in the observation residuals.

Orbit improvement is not synonymous with batch least-squares differential correction. Batch least-squares differential correction is a specific solution method that combines batch least squares with differential correction iterations. Orbit improvement is a mission-level estimation process that can use batch least squares or sequential methods such as the extended Kalman filter; see [Extended Kalman Filter](/en/glossary/navigation/ekf/).

Orbit improvement and differential correction share the same mathematical structure. Differential correction linearizes terminal constraint residuals with the state transition matrix, while orbit improvement linearizes observation residuals with observation partial derivatives and the state transition matrix; both reduce to iterations of normal equations. The difference is the source of the residuals: boundary conditions in orbit design for the former, tracking observations for the latter\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Related Concepts

- [Batch Least-Squares Differential Correction](/en/glossary/navigation/batch-least-squares-differential-correction/)
- [Ground-Space Joint Orbit Determination](/en/glossary/navigation/ground-space-joint-orbit-determination/)
- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Extended Kalman Filter](/en/glossary/navigation/ekf/)
- [Joint Autonomous Orbit Determination](/en/glossary/navigation/laod/)
- [Kinematic Orbit Determination](/en/glossary/navigation/kinematic-orbit-determination/)
