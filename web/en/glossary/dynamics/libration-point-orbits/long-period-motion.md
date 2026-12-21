---
title: Long-, Short-, and Double-Period Motion near Triangular Points
description: "Two natural modes of relative motion near the Earth-Moon $L_4/L_5$: the long-period mode (period about 92 days, ellipse axis ratio about 16/3) and the short-period mode (period about one synodic month, axis ratio about 2). Either mode can be filtered out by the initial velocity condition. When both coexist, the double-period case has a period of about 458 days and an axis ratio of about 16/5. Covers formation-flying implications and sensitivity to initial conditions."
keywords: long-period motion, short-period motion, double-period motion, triangular libration point, L4, L5, Earth-Moon system, formation flying, CR3BP, Catlin McLaughlin
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Long-Period, Short-Period, and Double-Period Motion near Triangular Libration Points
  desc: "Two natural modes of relative motion near Earth-Moon L4/L5: long-period (about 92 days, 16/3) and short-period (about one month, 2). Double-period is about 458 days."
  image: /logo.png
og:
  title: Long-Period, Short-Period, and Double-Period Motion near Triangular Libration Points Explained | Term Definition
  description: "Two natural modes of relative motion near the Earth-Moon $L_4/L_5$: the long-period mode (about 92 days, 16/3) and the short-period mode (about one synodic month, 2). When both coexist, the double-period case has a period of about 458 days and an axis ratio of about 16/5. Covers formation-flying implications and sensitivity to initial conditions."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Long-Period, Short-Period, and Double-Period Motion near Triangular Libration Points Explained | Term Definition
  description: "Two natural modes of relative motion near the Earth-Moon $L_4/L_5$: the long-period mode (about 92 days, 16/3) and the short-period mode (about one synodic month, 2). When both coexist, the double-period case has a period of about 458 days and an axis ratio of about 16/5. Covers formation-flying implications and sensitivity to initial conditions."
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/long-period-motion/
---

# Long-Period, Short-Period, and Double-Period Motion near Triangular Libration Points

## Definition

Linearizing the CR3BP equations near a triangular libration point ($L_4$ or $L_5$) yields two in-plane oscillatory modes plus an out-of-plane harmonic motion\cite{szebehelyTheoryOrbitRestricted1967}. The two in-plane modes are called the long-period mode and the short-period mode. The case in which both coexist is called double-period motion. Following the notation of Catlin and McLaughlin\cite{catlinEarthmoonTriangularLibration2007}, the in-plane frequencies are

$$
s_{1,2} = \sqrt{\tfrac{1}{2}\Big(\tfrac{1}{2} \pm \sqrt{\tfrac{1}{4} - 27\,\mu(1-\mu)}\Big)},
$$

With the Earth-Moon value $\mu \approx 0.0121506$ and $s_1 < s_2$: $s_1$ is the long-period frequency and $s_2$ is the short-period frequency. The out-of-plane frequency $s_z = \sqrt{1 - \mu + \mu^2} \approx 0.999893$ is close to 1. This gives the periods and ellipse axis ratios for the three cases (the axis ratio is the ratio of the semi-major axis to the semi-minor axis of the relative-motion ellipse, $1/\bar\alpha$):

| Mode | Period | Ellipse axis ratio $1/\bar\alpha$ |
|---|---|---|
| Long-period (only $s_1$) | ≈ 92 days | ≈ 16/3 ≈ 5.33 |
| Short-period (only $s_2$) | ≈ one synodic month | ≈ 2 |
| Double-period ($s_1 + s_2$) | ≈ 458 days | ≈ 16/5 = 3.2 |

Note: the 458-day period of the double-period motion is not the period of either individual mode, but the common recurrence time of the combination of the two frequencies at the Earth-Moon $\mu$.

## Pure Long-Period and Pure Short-Period Motion

By carefully selecting the initial velocity, either of the two modes can be filtered out; see Eqs. 6–7. When only the long-period mode is retained, the relative motion is an in-plane ellipse with axis ratio ≈ 16/3 and period ≈ 92 days, and the required initial relative velocity is on the order of millimeters per second. When only the short-period mode is retained, the axis ratio is ≈ 2 and the period is ≈ one synodic month. These two single-mode solutions are practical building blocks for $L_4/L_5$ formation flying: the motion is repeatable, planar, and analytically describable\cite{catlinRelativeMotionTwo2004}.

Natural circular formations (axis ratio 1) are impossible for the pure long-period mode, because the in-plane and out-of-plane frequencies are far apart ($s_z$ is far from equal to $s_1$). Only for the short-period mode do $s_2$ and $s_z$ differ by less than 0.05 nondimensional frequency units, making it possible to use a planar approximation to achieve a near-circular formation. Even so, the planar approximation does not describe the true CR3BP dynamics accurately, and active control is required to maintain circularity.

## Why Double-Period Motion Is Rarely Used

When both modes coexist, the relative dynamics becomes a complex three-dimensional curve (axis ratio ≈ 16/5, period ≈ 458 days). It is mathematically rich but inconvenient for engineering: the deputy never leaves the closed curve within any operationally meaningful interval of the chief, so $L_4/L_5$ formation concepts usually actively filter out one of the modes.

## Sensitivity to Initial Conditions

The failure of single-mode motion at $L_4/L_5$ does not stem from instability (the linearized triangular points are stable for $\mu < \mu_\text{Routh} \approx 0.0385$), but from the return of the filtered mode: small errors in the initial conditions reintroduce the suppressed frequency, and the formation departs from the design geometry within weeks. The sensitivity analysis of Catlin and McLaughlin (Table 3) shows that to keep the total relative position error below 10% within 30 days, long-period and short-period formations require initial velocity accuracy on the order of µm/s. Parallel formations (in-plane, phase-shifted) are much more tolerant and can tolerate initial position errors on the order of kilometers. This is why passive $L_4/L_5$ formations are difficult to maintain in shape over mission time scales, and any practical concept requires active control.

## Perturbations and Model Limitations

The above analysis is based on the CR3BP. In the real Earth-Moon system, solar gravity is the primary perturbation source at $L_4/L_5$: for a short-period formation propagated for three years, ignoring solar gravity can accumulate a relative distance error of ≈ 110 km (about 1800% of the unperturbed amplitude). The peak error caused by solar radiation pressure is about 14 m (about 20%). The effect of Earth's oblateness is negligible, at the submillimeter level; see §IV. Therefore a realistic model needs at least a bicircular model or a full ephemeris model; the pure CR3BP is insufficient to capture the long-term behavior at $L_4/L_5$\cite{houQuasiperiodicMotionsTriangular2010a}.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Periodic Orbit Family at Triangular Libration Point](/en/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/)

- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Synodic Period](/en/glossary/fundamentals/synodic-period/)
