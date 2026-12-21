---
title: Orbital Perturbations
description: 'A complete framework for orbital perturbations: starting from the Cowell formulation $\ddot{\mathbf{r}} = -\frac{\mu}{r^3}\mathbf{r} + \sum \mathbf{a}_{p_i}$, it classifies conservative perturbations (nonspherical gravity, third bodies) and nonconservative perturbations (atmospheric drag, solar radiation pressure), covers special perturbation methods (Cowell/Encke) and general perturbation methods (Gauss/Lagrange variation of parameters), and gives perturbation magnitude ordering and model selection guidance by LEO/MEO/GEO/cislunar regime.'
keywords: orbital perturbations, Cowell formulation, special perturbations, general perturbations, Encke method, Gauss perturbation equations, variation of parameters, third-body perturbation, lunar eccentricity perturbation, relativistic correction, cislunar perturbation sources, perturbation magnitudes
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Orbital Perturbations
  desc: 'From the Cowell formulation to perturbation magnitude ordering: a complete framework for orbital perturbations.'
  image: /logo.png
og:
  title: Orbital Perturbations Explained | Term Definition
  description: 'A complete framework for orbital perturbations: starting from the Cowell formulation, it classifies conservative/nonconservative perturbations, covers special perturbation methods (Cowell/Encke) and general perturbation methods (Gauss/Lagrange), and gives perturbation magnitude ordering and model selection guidance by orbit regime.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Orbital Perturbations Explained | Term Definition
  description: 'A complete framework for orbital perturbations: starting from the Cowell formulation, it classifies conservative/nonconservative perturbations, covers special perturbation methods (Cowell/Encke) and general perturbation methods (Gauss/Lagrange), and gives perturbation magnitude ordering and model selection guidance by orbit regime.'
  image: /logo.png
permalink: /en/glossary/fundamentals/orbital-perturbations/
related:
  - ref: fundamentals/apsidal-precession
    relation: related
  - ref: other/meo
    relation: related
  - ref: other/heo
    relation: related
  - ref: fundamentals/hansen-coefficients
    relation: related
---

# Orbital Perturbations

## Definition

Orbital perturbations refer to the deviation of a spacecraft's actual orbit from ideal Keplerian two-body motion. Two-body motion assumes the central body is a uniform sphere with no other forces acting, which is the analytical baseline; however, real spacecraft are also acted upon by additional forces such as nonspherical gravitational fields (the central body deviating from spherical symmetry), third-body gravity, atmospheric drag, and solar radiation pressure. The perturbing acceleration $\mathbf{a}_p$ formed by these forces is superposed on the two-body acceleration:

$$
\ddot{\mathbf{r}} = -\frac{\mu}{r^3}\mathbf{r} + \mathbf{a}_p
$$

This form is called Cowell's formulation (Vallado 2022, Ch.8)\cite{valladoFundamentalsAstrodynamicsApplications2022}.

Cowell's formulation and Cowell's method are two different concepts: the formulation refers to linearly adding the perturbing acceleration to the right-hand side of the two-body equation, which is a way of describing the problem. The method refers to a specific numerical integration technique (see the perturbation handling methods section below). Perturbation sources can be superposed linearly, $\mathbf{a}_p = \sum_i \mathbf{a}_{p_i}$ (Vallado 2022).

It should be noted that perturbations are not necessarily small: during atmospheric reentry, drag can be comparable to the two-body force, and in the three-body problem third-body gravity can exceed the primary gravity. In such cases the problem is no longer fundamentally a perturbation but a completely different dynamical system (Vallado 2022, Ch.8).

## Classification of Perturbation Sources

### Conservative and Nonconservative Perturbations

By the physical nature of the force, perturbations are divided into two classes (Vallado 2022, Ch.8):

- Conservative perturbations: the force field can be written as the gradient of a potential function $\mathbf{a} = \nabla U$, and the total energy of the system is conserved. These include central-body nonspherical gravity, third-body gravity, and solid/liquid Earth tides. Such perturbations are generally handled through the disturbing function $R = U - U_{2\text{-body}}$.

- Nonconservative perturbations: there is no potential function, and the system energy changes. These include atmospheric drag, solar radiation pressure, and thrust. Such perturbations are modeled directly as disturbing forces.

### Classification by Physical Source

| Perturbation source | Nature | Main affected regime | Typical magnitude (LEO, $10^{-3} g_0$) | Typical magnitude (cislunar, $10^{-3} g_0$) |
|--------|------|-----------|------------------------------|-------------------------------|
| Central-body nonspherical gravity (J2 term) | Conservative | LEO to MEO | $\sim 10$ | $\ll 1$ |
| Third-body gravity (Sun, Moon, planets) | Conservative | Above GEO, cislunar | $\ll 1$ (LEO) | $\sim 1\text{--}10$ |
| Atmospheric drag | Nonconservative | LEO (<800 km) | $\sim 0.1\text{--}10$ | 0 (no atmosphere on the lunar surface) |
| Solar radiation pressure | Nonconservative | Above GEO, cislunar | $\ll 1$ (LEO) | $\sim 0.1\text{--}1$ |
| Relativistic effects | None | High-precision navigation | $\ll 1$ (all regimes) | $\ll 1$ |

Basis for the magnitude ordering: Vallado (2022, Ch. 8-9). Specific cislunar model configurations are given below.

### Dominant Perturbations by Orbit Regime (Model Selection Guide)

- LEO (<2000 km): below about 800 km, atmospheric drag > J2 > others; drag is the main error source and requires a high-precision density model (such as NRLMSISE-00). Above 800 km drag decays and J2 becomes dominant.

- MEO (2000 km to 35786 km): J2 dominates, drag decays, and third-body effects begin to appear.

- GEO (~35,800 km): third body + solar radiation pressure > J2. Radiation pressure significantly affects long-term orbital evolution.

- Cislunar space: the Moon's third-body gravity is the decisive perturbation source. Solar perturbation comes second. J2 is meaningful in low lunar orbits (Vallado 2022, Ch.8.6.3)\cite{valladoFundamentalsAstrodynamicsApplications2022}. In cislunar debris orbit determination practice, the Earth gravity field only needs spherical harmonic expansion to degree and order 5 (5x5); together with point-mass models for the Sun, Moon, and Jupiter plus a cannonball solar radiation pressure model and an RKF7(8) variable-step integrator (Cowell formulation), orbit prediction accuracy of up to 2 years can be achieved (Framework paper, 2023)\cite{ModelFrameworkHighaccuracy}.

## Third-Body Gravitational Perturbation

A spacecraft experiences gravitational attraction from bodies other than the central body. Taking Earth as the central body and the Sun as the third body, the perturbing acceleration is (Vallado 2022, Eq. 8-34):

$$
\mathbf{a}_{3\text{rd}} = \mu_3 \left( \frac{\mathbf{r}_{sat-3}}{r_{sat-3}^3} - \frac{\mathbf{r}_{\oplus-3}}{r_{\oplus-3}^3} \right)
$$

In the parentheses, the first term is the direct effect (the Sun's direct attraction on the spacecraft) and the second is the indirect effect (the Sun's attraction on Earth's center). The two are of similar magnitude, and subtraction easily produces numerical cancellation error (Vallado 2022, Ch.8.6.3). Through a Legendre polynomial expansion, the lowest-order direct term exactly cancels the indirect term, which is the algebraic reason why third-body perturbations are usually small in near-Earth orbits.

In cislunar space, the Moon's third-body effect far exceeds the Sun's: the Moon is only about 384,400 km from Earth, and the ratio of the perturbing acceleration to the two-body acceleration can reach $\mathcal{O}(1)$ near libration points. Thus cislunar orbits are fundamentally no longer a perturbed two-body problem and must be modeled with the restricted three-body problem (CR3BP).

## Lunar Eccentricity Perturbation

The three-body model of the Earth-Moon system is usually simplified to the circular CR3BP (circular lunar orbit, constant Earth-Moon distance). In reality, however, the lunar orbit has eccentricity $e \approx 0.0549$, and the Earth-Moon distance varies periodically between $363,000\text{--}405,000$ km with a period of about 27.3 days (sidereal month). This eccentricity causes libration point locations and the geometry and periods of orbit families such as halo/NRHO orbits to vary with lunar phase, and is one of the fundamental reasons why Earth-Moon libration point orbits are harder to maintain than Sun-Earth libration point orbits. Folta et al. (2014) point out that to fully characterize this periodic effect, the simulation duration must cover at least one lunar orbital period (about 27.3 days)\cite{foltaEarthMoonLibration2014}.

## Relativistic Corrections

In high-precision orbit determination and navigation orbit determination, spacetime metric deviations introduced by general relativity must be corrected. They mainly include (Vallado 2022, Ch.8.6.5; IAU 2000 resolutions):

- Schwarzschild term: correction to acceleration from spacetime curvature caused by the central body's mass, $\mathbf{a}_{rel} = \frac{\mu}{c^2 r^3}\left[ \left( \frac{4\mu}{r} - v^2 \right)\mathbf{r} + 4(\mathbf{r}\cdot\mathbf{v})\mathbf{v} \right]$.

- Gravitational time delay (Shapiro delay): correction to signal propagation time across regions of different gravitational potential.

- Sagnac effect: correction to signal propagation time in a rotating reference frame.

In inter-satellite ranging autonomous orbit determination in cislunar space, relativistic corrections are a necessary condition for millimeter-level ranging accuracy (Cong Dianwei et al., 2025)\cite{CongDianWeiDiYueKongJianHangTianQiZiZhuDaoHangJiShuJiYanJiuJinZhan2025}.

## Perturbation Handling Methods

Methods for handling orbital perturbations fall into three broad categories (Vallado 2022, Ch.8-9).

### Special Perturbations

That is, numerical integration: directly compute $\mathbf{a}_p$ in Cowell's formulation and advance position and velocity with a numerical integrator. The result is a discrete numerical solution containing all secular and periodic terms introduced by perturbations, with the highest accuracy but high computational cost. Two historical variants:

- Cowell's method: directly integrate the complete acceleration (including the two-body part). All modern high-precision orbit prediction software (GMAT, ODTK, STK/OD) uses Cowell's formulation with high-order numerical integrators (Runge-Kutta-Fehlberg, Gauss-Jackson, Adams-Cowell).

- Encke's method: uses a two-body osculating orbit as reference and integrates only the deviation $\delta\mathbf{r}$ caused by perturbations. Because the deviation is small, it was historically more efficient than Cowell's method when computing resources were limited, but modern computing power has made it unnecessary (Vallado 2022, Ch.8.3). Its core idea (integrating deviations from a reference orbit) still finds application in orbit determination and accuracy analysis.

In engineering practice, time-regularized Cowell integration (s-integration) is widely used: integration is performed with equal steps in an orbital reference variable such as eccentric anomaly or true anomaly rather than in uniform time steps, so the step near periapsis automatically shrinks and the step near apoapsis automatically grows, greatly improving integration efficiency for eccentric orbits (Vallado 2022, Ch.8.5.1).

### General Perturbations

That is, analytical/semianalytical methods: through mathematical derivation, closed-form or series expressions are obtained for the rates of change of orbital elements (secular and periodic terms). The core tool is the variation of parameters (VOP) method, which projects perturbing acceleration into the rates of change of osculating orbital elements.

- Lagrange planetary equations: applicable to conservative perturbations. The time derivatives of the six orbital elements are expressed through partial derivatives of the disturbing function $R$.

- Gaussian perturbation equations (Gaussian VOP): applicable to nonconservative perturbations. The perturbing acceleration is decomposed into radial (S), transverse (T), and normal (W) components to directly derive orbital element rates, suitable for computing non-potential forces such as low thrust and atmospheric drag. Typical form (Vallado 2022, Eq. 9-14):

$$
\frac{da}{dt} = \frac{2a^2 v}{\mu} a_S, \quad
\frac{de}{dt} = \frac{1}{v}\left[ 2(e + \cos\nu) a_S - \frac{r}{a}\sin\nu \cdot a_T \right], \quad \dots
$$

- Kozai method, Brouwer method: both developed on the basis of VOP, averaging periodic terms of the disturbing function to extract secular terms for simplified analytical predictions.

### Semianalytical

Analytical computation of long-period effects with numerical integration of periodic effects, such as DSST (Draper Semianalytical Satellite Theory). It strikes a compromise between efficiency and accuracy.

## Engineering Practice of Cislunar Perturbation Models

For orbit determination and prediction of cislunar debris, practice shows that the following model configuration achieves the best balance between accuracy and computational cost (Framework paper, 2023)\cite{ModelFrameworkHighaccuracy}:

- Earth gravity: spherical harmonic expansion to degree and order 5 (SH[5,5]).

- Third-body point masses: Sun, Moon, Jupiter (DE440 ephemeris).

- Solar radiation pressure: cannonball model ($C_r = 1.2$, cylindrical shadow model).

- Atmospheric drag: included through the NRLMSISE-00 model only near perigee.

- Integrator: RKF7(8) variable step, error tolerance $10^{-10}$.

- Propagator: Cowell formulation.

Under this model framework, prediction accuracy of up to 2 years is achieved for the Chang'e-2 booster (PSA), and between 50 days and 1 year for the Chang'e-3 booster.

## Related Concepts

- [Nonspherical Gravity Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)

- [Atmospheric Drag Perturbation](/en/glossary/dynamics/perturbation-models/atmospheric-drag/)

- [Solar Radiation Pressure (SRP) Perturbation](/en/glossary/dynamics/perturbation-models/srp/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Osculating Orbital Elements](/en/glossary/fundamentals/osculating-orbital-elements/)

- [Variation of Parameters (VOP)](/en/glossary/fundamentals/method-of-variation-of-constants/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Precession of the Line of Apsides](/en/glossary/fundamentals/apsidal-precession/)

- [Medium Earth Orbit (MEO)](/en/glossary/other/meo/)
- [High Earth Orbit (HEO)](/en/glossary/other/heo/)

- [Hansen Coefficients](/en/glossary/fundamentals/hansen-coefficients/)

## References

- Battin, 1999, An Introduction to the Mathematics and Methods of Astrodynamics (mathematical foundations of perturbation theory)
