---
title: Lyapunov Exponent
description: A measure of the rate at which nearby trajectories separate or converge. Presents the definition of the asymptotic Lyapunov characteristic exponent, distinguishes the finite-time exponent and the local exponent as the two layers used in practice, explains its conversion relationship with the monodromy matrix and Floquet multipliers along with three numerical computation routes, and applies it to stationkeeping point selection, chaotic transport identification, and long-term stability region mapping in cislunar space.
keywords: Lyapunov exponent, Lyapunov characteristic exponent, LCE, characteristic exponent, maximum Lyapunov exponent, finite-time Lyapunov exponent, FTLE, local Lyapunov exponent, LLE, fast Lyapunov indicator, FLI, chaos, orbital stability
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-11-12
wechatShare:
  title: Lyapunov Exponent
  desc: One-stop learning of cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lyapunov Exponent Explained | Term Definition
  description: A measure of the rate at which nearby trajectories separate or converge. Presents the asymptotic exponent definition, distinguishes finite-time and local exponents, explains the conversion with Floquet multipliers, and applies it to cislunar space.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lyapunov Exponent Explained | Term Definition
  description: A measure of the rate at which nearby trajectories separate or converge. Presents the asymptotic exponent definition, distinguishes finite-time and local exponents, explains the conversion with Floquet multipliers, and applies it to cislunar space.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/
aliases:
  - Lyapunov exponent
  - Lyapunov characteristic exponent
  - LCE
  - characteristic exponent
related:
  - ref: fundamentals/variational-equation
    relation: related
  - ref: fundamentals/stm
    relation: related
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: related
  - ref: dynamics/foundations/characteristic-multiplier
    relation: related
  - ref: dynamics/foundations/cauchy-green-tensor-method
    relation: related
  - ref: dynamics/libration-point-orbits/finite-time-lyapunov-exponent
    relation: related
  - ref: orbits/lyapunov-orbit
    relation: related
  - ref: orbits/stationkeeping
    relation: related
---

# Lyapunov Exponent

## Definition

The Lyapunov exponent (also called the Lyapunov characteristic exponent, often abbreviated LCE) measures the exponential rate at which nearby trajectories in a dynamical system separate or converge. For two trajectories initially separated by an infinitesimal distance, the Lyapunov exponent along a given direction is the average rate of growth of the logarithm of their separation per unit time. It is a long-time average quantity, unlike the instantaneous stretching rate at a particular instant. The definition and its conditions for existence are given by Guzzo and Lega 2023 \cite{guzzoTheoryApplicationsFast2023}. The dimension of the exponent is inverse time; engineering literature often reports values per day or per revolution.

Sign convention: a positive exponent means nearby trajectories separate exponentially along that direction, and larger values mean faster separation. A negative exponent means exponential convergence. For periodic or quasi-periodic motion, the exponent along the tangent direction of the orbit is zero.

## Definition Formula and Existence

For a reference solution $\mathbf{x}(t)$ of the autonomous system $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x})$, a tangent vector $\mathbf{v}(t)$ along its linearization satisfies the variational equation

$$\dot{\mathbf{v}}=\mathbf{Df}(\mathbf{x}(t))\,\mathbf{v}$$

Given an initial tangent vector $\mathbf{v}_0$, the corresponding Lyapunov characteristic exponent is defined as

$$\lambda(\mathbf{x}_0,\mathbf{v}_0)=\lim_{t\to+\infty}\frac{1}{t}\ln\frac{\|\mathbf{v}(t)\|}{\|\mathbf{v}_0\|}$$

By the Oseledets multiplicative ergodic theorem, this limit exists for almost all $\mathbf{x}_0$, and all tangent directions together yield at most $n$ distinct values, where $n$ is the phase-space dimension; these values form the Lyapunov spectrum \cite{guzzoTheoryApplicationsFast2023}.

## Three Layers: Asymptotic Spectrum, Finite-Time Exponent, Local Exponent

In practice the limit as $t$ tends to infinity is not attainable, so the literature uses the same name at three levels; when writing, indicate which level is being used.

- Asymptotic spectrum: the $\lambda_1,\dots,\lambda_n$ defined above, the largest of which is called the maximum Lyapunov exponent. The criterion for chaos is that the maximum exponent is positive.
- Finite-time Lyapunov exponent (FTLE): fix an integration window $T$ and define for a reference point $\mathbf{x}$

$$\sigma_{t_0}^{T}(\mathbf{x})=\frac{1}{|T|}\ln\left\|\frac{\mathrm{d}\varphi_{t_0}^{t_0+T}(\mathbf{x})}{\mathrm{d}\mathbf{x}}\right\|$$

The norm is the matrix norm induced by the L2 norm, that is, the largest singular value. Positive $T$ corresponds to forward time and negative $T$ to backward time. As $|T|\to\infty$, this expression returns the asymptotic exponent; the two are the same definition evaluated over different time windows \cite{shaddenDefinitionPropertiesLagrangian2005}.

- Local Lyapunov exponent (LLE): apply the same expression to a single trajectory and compute it as a scalar reflecting only the strongest expansion direction within the window, written using the 2-norm of the state transition matrix as

$$\lambda_{\max}=\frac{1}{|T_h|}\ln\left\|\boldsymbol{\Phi}(t_0+T_h,t_0)\right\|_2$$

where $\left\|\mathbf{M}\right\|_2$ is the square root of the largest eigenvalue of $\mathbf{M}^{\top}\mathbf{M}$ \cite{renFamiliesTransfersMoon2020}.

The relationship among the three layers is: LLE and FTLE use the same norm expression, with LLE being a scalar on a single trajectory and FTLE the distribution obtained by scanning the same quantity over initial-condition space, while the asymptotic exponent is the limit as the window length tends to infinity. The same dynamical system has different numerical values at the three layers, so align the layers and window lengths before comparing across literature. Analysis of orbit-attitude coupling near an asteroid is a typical use case of the finite-time exponent \cite{kikuchiStabilityAnalysisCoupled2019}.

## Relationship with the Monodromy Matrix and Floquet Multipliers

For a reference orbit of period $P$, the monodromy matrix $\mathbf{M}=\boldsymbol{\Phi}(P,0)$ is the state transition matrix evaluated over one period, and its eigenvalues $\mu_i$ are the Floquet multipliers. Floquet theory gives the decomposition $\boldsymbol{\Phi}(t,0)=\mathbf{S}(t)e^{t\mathbf{K}}$, where $\mathbf{S}(t)$ is periodic with period $P$ and $\mathbf{K}$ is a constant matrix, so $\mathbf{M}=e^{P\mathbf{K}}$. The relationship between powers of the monodromy matrix and the matrix exponential is given in Chapter 1 of Gómez et al. 2001 and Section 4.3 of Meyer et al. 2017 \cite{gomezDynamicsMissionDesign2001Vol1,meyerIntroductionHamiltonianDynamical2017}. The exponential growth rate along the $i$-th eigendirection is

$$\lambda_i=\frac{1}{P}\ln|\mu_i|$$

which is the Floquet exponent. In engineering practice it is more common to cite directly the divergence rate given by the dominant real multiplier $\mu_u$, namely $\delta=\ln|\mu_u|/P$. Deng Hui et al. (2017) give $\delta\approx0.5\ \mathrm{day}^{-1}$ for collinear libration-point orbits in the Earth-Moon system, implying that an initial position error of tens of meters grows to the order of tens of kilometers in about 10 days \cite{DengHuiDiYueXiGongXianPingDongDianTanCeQiDeXingShangGuiDaoYuBaoWenTi2017}.

Two easily confused boundaries should be stated clearly.

- The 2-norm of the monodromy matrix is its largest singular value, which in general does not equal the maximum modulus of the multipliers; it equals it only when the matrix is normal. Finite-time exponents computed directly from norms therefore cannot be mixed with values computed direction by direction from multipliers \cite{renFamiliesTransfersMoon2020}.
- The stability index (stability factor) $\nu=(|\mu_u|+|\mu_s|)/2$ is a dimensionless combination of multipliers that judges the linear stability of a periodic orbit; it is not converted into an inverse-time growth rate \cite{mengyun-heOutlineDesignPerformance2014}.

## Numerical Computation

There are three routes; choose according to the quantity needed.

- Variational equations plus state transition matrix: integrate $\dot{\boldsymbol{\Phi}}=\mathbf{Df}\,\boldsymbol{\Phi}$ along the nominal trajectory, then take the logarithmic average of the growth rate in the desired direction \cite{guzzoTheoryApplicationsFast2023}. This is mostly used for stationkeeping point analysis and periodic-orbit stability assessment in cislunar space.
- Full-spectrum renormalization: track $n$ perturbation vectors simultaneously, perform Gram-Schmidt orthogonalization at fixed intervals and accumulate logarithms to obtain the full spectrum without overflow. Benettin et al. give this algorithm and its theoretical basis \cite{benettinLyapunovCharacteristicExponents1980}.
- Finite-amplitude differencing: propagate two nearby initial conditions each for a time interval, take the logarithm of the ratio of the final displacement to the initial displacement and divide by the interval. The implementation is simple, but the result is finite-amplitude and finite-window, depends on the perturbation size and time window, and is not an infinitesimal limit \cite{huangRobustIntelligentGuidance2026}.

When only an observation series is available and no dynamical model can be obtained, one can also estimate from a time series using phase-space reconstruction, though cislunar orbit problems generally do not need this route \cite{wolfDeterminingLyapunovExponents1985}.

## Use in Cislunar Space

Stationkeeping point selection. Huang et al. (2026) study stationkeeping points of 2:1 resonant DROs in the elliptic restricted three-body problem, treating initial position error and velocity error separately. The position term is defined by the terminal displacement ratio over one resonance period $\tilde{T}_{\mathrm{DRO}}$

$$\lambda_R=\frac{1}{\tilde{T}_{\mathrm{DRO}}}\ln\frac{\left\|\mathbf{R}_R-\mathbf{R}_N\right\|}{\left\|\delta\mathbf{R}\right\|}$$

where $\mathbf{R}_N$ is the nominal terminal point and $\mathbf{R}_R$ is the terminal point of the perturbed trajectory; Eq. (14) of the original paper denotes the nominal terminal point as $\mathbf{R}_1$. The velocity term first constructs an equivalent transformation matrix from a finite difference quotient to convert velocity error into an equivalent position error, then computes it in the same form. The criterion is that when the signs of these exponents are all negative, the perturbed trajectory converges to the nominal DRO after one resonance period, and that node is a robust stationkeeping point. In the example, 10 000 nodes equally spaced along the 2:1 resonant DRO are evaluated one by one, yielding a stationkeeping point segment of length 16 359.3055 s. The initial errors are a navigation error of 10 km and 10 mm/s plus a control error of 1.7 mm/s, giving a combined error of about 145.642 km; 10 000 Monte Carlo runs give terminal position errors from 0 to 120 km, smaller than the initial combined error \cite{huangRobustIntelligentGuidance2026}.

The terminology in that paper needs separate comment. It writes "Lyapunov exponent" throughout and never "finite-time", yet what it actually computes is a finite-amplitude, single-period, component-by-component terminal displacement ratio, which involves neither an infinitesimal limit nor a maximum direction, and differs from both the standard FTLE and the asymptotic exponent. The original paper does not report the numerical values of $\lambda$ or the perturbation amplitudes, so it should not be cited as an example of the finite-time exponent, nor should magnitudes be supplied.

Chaotic transport and design-space partitioning. High-value ridges of the FTLE field are Lagrangian coherent structures, explicitly rendering the fastest transport boundaries for identifying low-energy passages and partitioning design-space regions \cite{canalesUnderstandingFlowPlanetary2024,canalesTransfersBetweenMoons2023,chenTransferDistantRetrograde2025,indacoStructureNRHOtoLLOAbort2024}.

Long-term stability region mapping. The fast Lyapunov indicator (FLI) uses a single short integration to compare growth against a reference value, deciding chaos with less computation than long integrations, and is suited to large-scale parameter-space scans, such as long-term stability regions of DROs and disposal-orbit screening \cite{villacMappingLongtermStability2005,scottStabilityMappingDistant2008}. Chinese literature lists this family of indicators together as the maximum characteristic Lyapunov exponent, the fast Lyapunov characteristic exponent, and the average orbital growth factor of neighboring trajectories \cite{DingYingRiDiGongGuiXiaoXingXingGuiDaoYunDongWenDingXingKuaiSuPanDingFangFaYanJiu2025}.

## Conceptual Distinctions

Same name, different meaning. The Lyapunov orbit family is named after Lyapunov's center theorem, which guarantees the existence of planar and vertical families of periodic solutions near collinear libration points; it is unrelated to the stability theory on which the exponent is based \cite{alessiLeavingMoonMeans2009}. Lyapunov stability is yet another matter, referring to the use of a Lyapunov function to determine the stability of equilibria or closed orbits under perturbations; its criteria contain no exponential growth rate. The three usages share one person's name, so identify which one is meant when discussing.

Relationship with the characteristic exponent. Lyapunov characteristic exponent and characteristic exponent are two names for the same concept; in Chinese literature, the maximum characteristic Lyapunov exponent refers to the largest member of the spectrum.

Relationship with multipliers. Floquet multipliers and characteristic multipliers are eigenvalues of the monodromy matrix; only after taking the logarithm and dividing by the period does one obtain the growth rate per unit time. The two are related by conversion, not identical, as discussed in the previous section.

Relationship with stability-region indicators. FLI takes the supremum of the logarithmic growth within the window and is a criterion-type indicator, not the same quantity as the time-averaged growth rate \cite{guzzoTheoryApplicationsFast2023,villacMappingLongtermStability2005}.

## Related Concepts

- [Variational Equation](/en/glossary/fundamentals/variational-equation/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Characteristic Multiplier](/en/glossary/dynamics/foundations/characteristic-multiplier/)
- [Cauchy-Green Tensor Method](/en/glossary/dynamics/foundations/cauchy-green-tensor-method/)
- [Finite-Time Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/finite-time-lyapunov-exponent/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Stationkeeping](/en/glossary/orbits/stationkeeping/)
