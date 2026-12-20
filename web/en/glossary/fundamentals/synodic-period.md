---
title: Synodic Period and Synodic Frequency
description: The time required for two moving bodies to return to the same relative geometric configuration with respect to a third point, given by 1/S = |1/T₁ − 1/T₂|. Covers the lunar synodic period (29.53 days, the lunar phase cycle), the solar synodic frequency in the Earth-Moon rotating frame, and the synodic period concept in satellite rendezvous phasing analysis.
keywords: synodic period, synodic frequency, lunar synodic period, solar synodic frequency, sidereal period, lunar phase, synodic period, phase cycle, Earth-Moon rotating frame
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Synodic Period and Synodic Frequency
  desc: The time for two bodies to return to the same relative configuration. The lunar synodic period is 29.53 days, the duration of the lunar phase cycle.
  image: /logo.png
og:
  title: Synodic Period Explained | Term Definition
  description: The time required for two moving bodies to return to the same relative geometric configuration with respect to a third point, given by 1/S = |1/T₁ − 1/T₂|. Covers the lunar synodic period (29.53 days), the solar synodic frequency in the Earth-Moon rotating frame, and satellite rendezvous phasing analysis.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Synodic Period Explained | Term Definition
  description: The time required for two moving bodies to return to the same relative geometric configuration with respect to a third point, given by 1/S = |1/T₁ − 1/T₂|. Covers the lunar synodic period (29.53 days), the solar synodic frequency in the Earth-Moon rotating frame, and satellite rendezvous phasing analysis.
  image: /logo.png
permalink: /en/glossary/fundamentals/synodic-period/
related:
  - ref: fundamentals/launch-window
    relation: related
---

# Synodic Period and Synodic Frequency

## Definition

The synodic period $S$ is the time required for two moving bodies to return to the same relative geometric configuration with respect to a third point (usually the primary body). Let their sidereal periods (measured with respect to an inertial reference direction) be $T_1$ and $T_2$, respectively. Then

$$
\frac{1}{S} = \Big| \frac{1}{T_1} - \frac{1}{T_2} \Big|, \qquad S = \frac{T_1 T_2}{|T_2 - T_1|}.
$$

Its reciprocal $\omega_\text{syn} = 2\pi/S$ is called the synodic frequency (angular frequency). The synodic period and the sidereal period are a pair of easily confused concepts: the sidereal period is referenced to inertial space (the direction of the stars), while the synodic period is referenced to the moving companion body.

## Lunar Synodic Period

The sidereal period of the Moon (one revolution relative to the stars) is 27.3217 days. During this period, Earth itself moves about $27°$ around the Sun, so the Moon must travel another $27°$ to return to the same Sun-Earth-Moon angle. This yields the lunar synodic period, the duration of one lunar phase cycle (one synodic month):

$$
\frac{1}{S_\text{Moon}} = \frac{1}{27.3217} - \frac{1}{365.256} \;\Longrightarrow\; S_\text{Moon} \approx 29.5306\ \text{days}.
$$

This is the natural cadence for any phenomenon driven by the Sun-Earth-Moon angle: tides, lunar phase illumination, solar avoidance windows in sensor coverage, and the design of resonant DROs. For example, the orbital period of a 2:1 resonant DRO is $S_\text{Moon}/2 \approx 14.77$ days \cite{welchMissionConsiderationsTransfers2015a}. Cislunar space situational awareness simulations usually cover an integer number of synodic periods to ensure representative statistics of solar avoidance windows \cite{vendlCislunarPeriodicOrbit2021}.

## Solar Synodic Frequency in the Earth-Moon Rotating Frame

In the Earth-Moon synodic rotating frame (angular velocity $n_\text{EM} = 2\pi/S_\text{Moon}$), the Sun is not stationary: it completes one revolution per year (one Earth sidereal year) in the rotating frame. The solar synodic frequency of the Earth-Moon binary system, that is, the angular velocity of the solar direction in the rotating frame, is denoted $\omega_\odot$. In the bicircular and quasi-bicircular models of the Sun-Earth-Moon system, $\omega_\odot$ is the primary external perturbation frequency. It modulates the otherwise autonomous Earth-Moon dynamics and is the dominant factor governing long-term stability near $L_4/L_5$ and ballistic capture transfer behavior (Gómez et al. 2001, vol. II).

## Synodic Period in Satellite Rendezvous

For the coplanar circular orbit rendezvous problem, the same formula gives the synodic period between the interceptor and the target: $S_\text{ph} = 2\pi/(\omega_\text{int} - \omega_\text{tgt})$. The waiting time for the next phasing opportunity is

$$
\tau_\text{wait} = \frac{\vartheta - \vartheta_i + 2\pi k}{\omega_\text{int} - \omega_\text{tgt}},
$$

where $\vartheta$ is the required phase angle separation and $k$ is the number of revolutions \cite{valladoFundamentalsAstrodynamicsApplications2022}. The closer the two satellite orbits are, the longer the synodic period. The larger the orbital gap, the faster the phasing instead. This is the counterintuitive rule in the design of [Launch Window](/en/glossary/fundamentals/launch-window/).

## Related Concepts

- [Launch Window](/en/glossary/fundamentals/launch-window/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

## References

- Gómez, Jorba, Llibre, Masdemont, Simó, 2001, *Dynamics and Mission Design near Libration Points*, vol. II: solar synodic perturbation in the bicircular model.

- Szebehely, 1967, *Theory of Orbits*, §1.5: definition of the nondimensional synodic frame and angular velocity $n$.

- Thornton, D., Little, B., & Steward, B., 2022, Dim cislunar target tracking with GEO- and HEO-based optical sensors: simulation baseline covering a complete synodic period \cite{darrenthorntonDimCislunarTarget2022}.
