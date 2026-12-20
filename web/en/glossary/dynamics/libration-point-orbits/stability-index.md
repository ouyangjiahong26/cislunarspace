---
title: Stability Index
description: An index that compresses each pair of nontrivial Floquet multipliers of a periodic orbit's monodromy matrix into a real number; the common convention is ν = (1/2)(|λ| + 1/|λ|), with all values equal to 1 for linear stability and any modulus greater than 1 indicating instability. Covers the conversion between the modulus form and the signed form, the closed form and reduction premise of the trace, and its use in orbit family screening, station-keeping, and transport structure analysis.
keywords: stability index, Stability Index, stability factor, monodromy matrix, Floquet multiplier, linear stability, instability order, periodic orbit, CR3BP
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-10-23
wechatShare:
  title: Stability Index
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Stability Index Explained | Term Definition
  description: An index describing the linear stability of periodic orbits using monodromy matrix multipliers, including the conversion between the modulus form, the signed form, and the trace closed form.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Stability Index Explained | Term Definition
  description: An index describing the linear stability of periodic orbits using monodromy matrix multipliers, including the conversion between the modulus form, the signed form, and the trace closed form.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/stability-index/
aliases:
  - Stability Index
  - stability index
  - Stability Factor
related:
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: broader
  - ref: dynamics/foundations/characteristic-multiplier
    relation: related
  - ref: dynamics/libration-point-orbits/lyapunov-exponent
    relation: related
  - ref: orbits/orbital-stability-index
    relation: related
  - ref: orbits/mildly-unstable
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: fundamentals/stm
    relation: related
  - ref: orbits/bifurcation
    relation: related
  - ref: orbits/vertical-critical-orbit
    relation: related
---

# Stability Index

## Definition

Integrating the state transition matrix of a periodic orbit over one full period gives the monodromy matrix $M = \Phi(t_0 + T, t_0)$; its eigenvalues are the Floquet multipliers $\lambda_i$, see [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/). The symplectic structure makes these multipliers appear in pairs: two are always 1, corresponding to the phase shift along the orbit and the energy direction given by the Jacobi integral, and the remaining multipliers form reciprocal real pairs or conjugate complex pairs. The role of the stability index is to compress each pair of nontrivial multipliers into a single real number, characterizing the linear stability of the periodic orbit neighborhood with a one-dimensional quantity.

The most common convention takes the modulus first and then half the sum

$$
\nu_j = \frac{1}{2}\left(|\lambda_j| + \frac{1}{|\lambda_j|}\right), \qquad j = 1, 2
$$

When both indices equal 1, the periodic orbit is linearly stable and no unstable subspace exists. When either modulus is greater than 1, the orbit is unstable, and both incoming and outgoing natural flow exist in its neighborhood, so stable and unstable manifolds exist\cite{zimovan-spreenRectilinearHaloOrbits2020}. The index under this convention is always real and not less than 1; the closer the value is to 1, the more slowly deviations diverge.

## Three Conventions That Determine the Value

Stability index values reported in different papers often do not agree; the difference lies not in the physics but in three notational conventions. These three things must be aligned before quoting values.

The first is which pair of multipliers is used. The spatial circular restricted three-body problem has two pairs of nontrivial multipliers, one from in-plane perturbations and one from out-of-plane perturbations, each giving an index. When reporting only one number, state whether it is in-plane or out-of-plane.

The second is whether the 1/2 factor is included. Broucke calls $\kappa = \lambda + 1/\lambda$ directly the stability index; taking half gives the form used by Gómez et al. and Zhang, so the two differ by a factor of two and the criterion threshold changes from $\pm 2$ to $\pm 1$\cite{brouckeStabilityPeriodicOrbits1969,gomezDynamicsMissionDesign2001Vol1}.

The third is whether the absolute value is taken before or after the sum. The two orders give two different quantities, and the readings for stable orbits differ completely, as shown in the table below. The doctoral dissertations of Spreen and Howell place both forms side by side and state the reasons for choosing one and rejecting the other; this is the clearest primary account of this discrepancy\cite{spreenTrajectoryDesignTargeting2021}.

| Form | Source | Stability criterion | Reading for stable orbits |
| --- | --- | --- | --- |
| $\nu_j = \frac{1}{2}\left(\lvert\lambda_j\rvert + 1/\lvert\lambda_j\rvert\right)$ | Zimovan-Spreen et al. 2020 | all equal to 1 | always 1 |
| $\nu_j = \frac{1}{2}\left(\lambda_j + 1/\lambda_j\right)$ | Gómez et al. 2001, Zhang 2022 | $\lvert\nu_j\rvert < 1$ | falls in $[-1, 1]$, varies with multiplier phase |
| $\kappa = \lambda + 1/\lambda$ | Broucke 1969 | $\lvert\kappa\rvert \le 2$ | falls in $[-2, 2]$ |

## Closed Form of the Trace and the Reduction Premise

Zhang 2022 gives a closed form computed directly from the trace without eigenvalues\cite{zhangReviewPeriodicOrbits2022}

$$
\nu = \frac{1}{4}\left[\operatorname{tr}(M) \pm \sqrt{8 + 2\operatorname{tr}(M^2) - \operatorname{tr}(M)^2}\right],
$$

Its premise is that $M$ has already had the two multipliers equal to 1 removed and retains only one pair of nontrivial multipliers.

This premise is easy to skip, and skipping it gives wrong results. The state of the planar circular restricted three-body problem is four-dimensional, and the eigenvalues of the monodromy matrix are $1, 1, \lambda, 1/\lambda$; here $\frac{1}{2}|\operatorname{tr}(M) - 2|$ happens to equal the in-plane index, and many numerical tools start from this form. The spatial model has a six-dimensional state, and the trace contains coefficients of two pairs of nontrivial multipliers; $\operatorname{tr}(M) - 2$ gives only the sum of the two pairs' coefficients and is no longer a single index. To obtain the in-plane and out-of-plane indices separately, one must first reduce to four dimensions and then solve separately with the closed form.

Combining the two pairs of multipliers into one number introduces a second distortion. When the two corresponding coefficients have opposite signs, their sum cancels and the combined value falls back near zero, reading as stable even though one pair of multipliers has already left the unit circle. When evaluating members of a three-dimensional family, compute by pair, not from a single trace.

## Choice of the Signed Form

On the unit circle, the signed form $\nu_j = \frac{1}{2}(\lambda_j + 1/\lambda_j)$ equals $\cos\theta$ and lies in $[-1, 1]$, so it continuously reflects the phase of the multipliers and can also read out the instability order, i.e. how many pairs of multipliers of a family member have left the unit circle\cite{spreenTrajectoryDesignTargeting2021}. Its cost is that when the multipliers are complex conjugate with modulus not equal to 1, $\nu_j$ becomes complex and cannot be ordered and compared as a real quantity. The doctoral dissertations of Spreen and Howell use exactly this reason to switch to the modulus form in numerical studies\cite{spreenTrajectoryDesignTargeting2021}.

The modulus form is always real and not less than 1, convenient for cross-family sorting and plotting, at the cost of compressing the phase information within $[-1, 1]$ into the constant 1. Which form to choose depends on the purpose. Use the signed form when comparing family members, plotting index curves against family parameters, and locating bifurcations; use the modulus form for global screening and threshold criteria.

## Numerical Magnitudes

In the Earth-Moon L2 NRHO segment, the index lies between 1 and 1.69, including both linearly stable members and [Mildly Unstable](/en/glossary/orbits/mildly-unstable/) members\cite{zimovan-spreenRectilinearHaloOrbits2020,spreenTrajectoryDesignTargeting2021}. Periodic orbits near the island chain's central fixed point have an index about equal to or close to 1, while periodic orbits associated with saddle points have very large index magnitudes.

Kapolka et al. 2026 judge a trans-lunar periodic orbit in the Earth-Moon CR3BP to be unstable, reporting a stability index of 506.84. That orbit lies in the chaotic region of the Poincaré map and belongs to no island chain; the authors use this magnitude to illustrate the correspondence between the index and the transport structure\cite{kapolkaDiscoveryDynamicalStructures2026}. The same paper states that the algorithm of the stability index is outside its scope and cites Kapolka and Bettinger 2025 and Li et al. 2021\cite{kapolkaIdentificationAnalysisInterior2025,liStabilityBifurcationAnalyses2021}. Thus this paper can only serve as a citation for a magnitude example and usage, not as the source of the index definition.

## Use in Cislunar Space

Family screening and orbit selection. The NRHO is itself a subset defined from the halo orbit family by stability; stable or near-stable segments enter the NRHO, while the remaining members are classified as general [Halo Orbits](/en/glossary/orbits/halo-orbit/). During selection, first screen out members that diverge quickly according to the index, then evaluate transfer cost and station-keeping cost. The nontrivial multipliers of distant retrograde orbits lie on the unit circle, the index is close to 1, and they are long-term self-stable, which is one reason they are considered candidate orbits for cislunar stations\cite{bezroukLongDurationStability2014}; see [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/).

Station-keeping cost estimation. Orbits with indices close to 1 have slowly growing deviations and low correction frequency and annual velocity increments. Members with indices in the hundreds diverge within a few periods to the point of requiring re-orbit determination, see [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/).

Bifurcation and family structure. The index varies continuously with family parameters; where it crosses 1 corresponds to a change in linear stability and is often a bifurcation point, see [Bifurcation](/en/glossary/orbits/bifurcation/). Plotting index curves along a family is a standard means of identifying vertical bifurcations and period-doubling bifurcations.

Transport structure analysis. Periodic orbits with high indices have strong unstable manifolds in their neighborhoods and naturally form entrance and exit portals for low-energy transfers; the channels repeatedly exploited in chaotic transport networks are mostly attached to periodic orbits with high indices\cite{kapolkaDiscoveryDynamicalStructures2026}.

Linearized control design. The index determines the gain requirement along the unstable direction after linearization; both the Floquet modal method and LQR weight selection are based on the multiplier spectrum and the index, see [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/).

## Concept Discrimination

Orbital stability. The site's [Orbital Stability Index](/en/glossary/orbits/orbital-stability-index/) has a similar name but is not the same quantity. It intersects DRO trajectories with multiple lunar-centered cross sections at equal phase-angle spacing, counts the maximum distance between cross-section intersections and averages it, measuring long-term boundedness and configuration-keeping ability, independent of the monodromy matrix\cite{zhouDesignCircumlunarGlobal2024}. The two can be used together in the same selection process but cannot substitute for each other.

Characteristic multiplier. The index is a function of the multipliers, and the multipliers themselves are eigenvalues of the monodromy matrix, see [Characteristic Multiplier](/en/glossary/dynamics/foundations/characteristic-multiplier/). Saying an orbit's stability index is 1.2 and saying its multiplier is 1.2 are two different things.

Lyapunov exponent. It gives the asymptotic separation rate of neighboring trajectories averaged over time and is a long-time limit quantity. The stability index is a single-period quantity describing only the linear mapping over one revolution. On periodic orbits the stability index is more direct; on chaotic orbits both are needed.

Stability factor. The site's monodromy matrix entry calls $\nu = (|\lambda_u| + |\lambda_s|)/2$ the stability factor. Since $\lambda_s = 1/\lambda_u$, it is exactly the index given by the modulus form, just written from the perspective of real multipliers.

Error divergence rate and Broucke stability diagram. The former is obtained by dividing $\ln|\lambda_u|$ by the period, with dimensions of inverse time, see [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/). The latter plots two stability coefficients in a plane to classify family members. Both are related to the index, but neither is the index itself.

## Related Concepts

- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Characteristic Multiplier](/en/glossary/dynamics/foundations/characteristic-multiplier/)
- [Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- [Orbital Stability Index](/en/glossary/orbits/orbital-stability-index/)
- [Mildly Unstable](/en/glossary/orbits/mildly-unstable/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)
- [Bifurcation](/en/glossary/orbits/bifurcation/)
- [Vertical Critical Orbit](/en/glossary/orbits/vertical-critical-orbit/)
