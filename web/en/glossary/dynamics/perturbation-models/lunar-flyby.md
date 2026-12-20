---
title: Lunar Flyby and Lunar Gravity Assist
description: The trajectory event in which a spacecraft makes an unpowered hyperbolic passage within the Moon's sphere of gravitational influence. Energetically and in terms of momentum, this is equivalent to rewriting the spacecraft velocity vector relative to a third body using the momentum of the Moon's orbital motion. Covers the hyperbolic turning angle and perilune radius formulas, the prograde/retrograde and leading/trailing-side assist classification, B-plane targeting, and the powered lunar flyby (PLF) variant used in DRO transfers.
keywords: lunar flyby, lunar gravity assist, lunar gravity assist, lunar flyby, lunar gravity assist, LGA, swingby, powered lunar flyby, PLF, B-plane, turning angle, hyperbolic excess velocity, v-infinity, DRO
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-24
wechatShare:
  title: Lunar Flyby and Lunar Gravity Assist
  desc: Hyperbolic passage through the lunar sphere of influence, rewriting the v-infinity vector via the turning angle and taking energy from the Moon's orbital motion.
  image: /logo.png
og:
  title: Lunar Flyby and Lunar Gravity Assist Explained | Term Definition
  description: The trajectory event in which a spacecraft makes an unpowered hyperbolic passage within the Moon's sphere of gravitational influence. Energetically and in terms of momentum, this is equivalent to rewriting the spacecraft velocity vector relative to a third body using the momentum of the Moon's orbital motion. Covers the hyperbolic turning angle and perilune radius formulas, the prograde/retrograde and leading/trailing-side assist classification, B-plane targeting, and the powered lunar flyby (PLF) variant used in DRO transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lunar Flyby and Lunar Gravity Assist Explained | Term Definition
  description: The trajectory event in which a spacecraft makes an unpowered hyperbolic passage within the Moon's sphere of gravitational influence. Energetically and in terms of momentum, this is equivalent to rewriting the spacecraft velocity vector relative to a third body using the momentum of the Moon's orbital motion. Covers the hyperbolic turning angle and perilune radius formulas, the prograde/retrograde and leading/trailing-side assist classification, B-plane targeting, and the powered lunar flyby (PLF) variant used in DRO transfers.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/lunar-flyby/
aliases:
  - LGA
  - Lunar Gravity Assist
related:
  - ref: orbits/plsb
    relation: related
---

# Lunar Flyby and Lunar Gravity Assist

## Definition

A lunar flyby (also called a lunar swingby) refers to the event in which a spacecraft enters the Moon's sphere of influence (SOI), is not captured, and leaves on a hyperbolic orbit. Lunar gravity assist (LGA) emphasizes the effect of this event on the spacecraft's orbital energy/momentum relative to a third body (geocentric two-body, heliocentric system, etc.): after the spacecraft enters the lunar-centered hyperbola and exits, the magnitude $v_\infty$ of the hyperbolic excess velocity relative to the Moon is conserved, and the only thing changed by lunar gravity is the direction of the $\vec v_\infty$ vector. This deflection transfers part of the Moon's orbital momentum to the spacecraft (or vice versa), equivalent to a $\Delta\vec v$ requiring no propellant, with the difference borne by the Moon; because the Moon's mass is much larger than the spacecraft's and the perturbation to the lunar orbit is negligible, see Section 12.4 of that article\cite{valladoFundamentalsAstrodynamicsApplications2022}.

The same physical event is called a flyby when geometry is emphasized, and a gravity assist when energy/momentum exchange is emphasized. In cislunar missions, a flyby usually defaults to the Moon as the assisting body, while the energy reference frame is taken as the geocentric two-body or Sun-Earth system.

## Hyperbolic Turning Angle and Closest Approach Distance

In the lunar-centered two-body framework, from energy conservation $v_\infty = \sqrt{v_p^2 - 2\mu_M/r_p}$ and hyperbolic eccentricity $e = 1 + r_p v_\infty^2 / \mu_M$ ($\mu_M$ is the lunar gravitational parameter and $r_p$ is the perilune radius), the turning angle of the outgoing asymptote relative to the incoming asymptote is obtained as

$$
\sin\frac{\delta}{2} = \frac{1}{e}, \qquad \delta = 2\arcsin\frac{1}{e}
$$

The above equation is Eqs. 2-28 and 12-11 of the original text. At the same time, $\cos\delta = \vec v_\infty(t_{\rm in})\cdot\vec v_\infty(t_{\rm out})/v_\infty^2$ gives the direction change. Given the incoming and outgoing $\vec v_\infty$, the closest approach distance is

$$
r_p = \frac{\mu_M}{v_\infty^2}\left(\frac{1}{\cos\big(\frac{\pi-\delta}{2}\big)} - 1\right)
$$

This equation is Eq. 12-12 of the original text. In design, one must verify that $r_p$ is greater than the lunar radius and any avoidance region (rings, satellites). In the Earth-Moon system, $v_\infty\sim 0.2$–$1.5$ km/s is common; with a perilune altitude of order one hundred kilometers, the turning angle can reach tens of degrees, much larger than for interplanetary flybys.

## Direction Classification: Two Independent Axes

Engineering commonly uses two nearly independent axes to describe flyby direction; confusing them is a common beginner error:

- Prograde and retrograde flybys: defined by the direction of the spacecraft's motion around the Moon. In the Earth-Moon rotating frame, counterclockwise (same direction as the Moon's revolution around Earth) is prograde, and clockwise is retrograde. A retrograde flyby changes the projection of $\vec v_\infty$ along the lunar-centered velocity direction more, and the equivalent $\Delta v$ is also larger; this is the fundamental reason why retrograde flybys in DRO transfers require a lower total impulse at the same perilune condition\cite{WeiZanDiYueYuanJuChiNiXingGuiDaoZuYueQiuJieLiZhuanYiRuGuiYanJiu2026}.

- Leading-side and trailing-side flybys: defined by whether the flyby occurs ahead of or behind the Moon's orbital motion, equivalent to whether $\vec v_\infty(t_{\rm out})\cdot\vec v_M$ increases or decreases relative to the incoming value. Passing behind the Moon (behind in the direction of motion), the spacecraft takes energy from the Moon's orbital motion, and its geocentric orbital energy decreases. Passing ahead injects energy.

The two axes of prograde/retrograde and leading/trailing combine orthogonally to form four different flyby geometries. In DRO insertion, Wei Zan et al. (2026) further distinguish acceleration insertion (perilune velocity in the same direction as the insertion impulse, entering from the inner side of the DRO) and deceleration insertion (opposite direction, entering from the outer side of the DRO)\cite{wangMechanismAnalysisDRO2025}.

## B-Plane Targeting

Flyby geometry is described in engineering using the B-plane: the plane through the lunar center perpendicular to the incoming asymptote. The aim point $(B\cdot\hat T, B\cdot\hat R)$ uniquely determines the outgoing direction $\vec v_\infty(t_{\rm out})$, and thus uniquely determines the downstream orbit. Flyby design therefore reduces to B-plane targeting and $v_\infty$ matching with the downstream target state (see [v-infinity Matching](/en/glossary/dynamics/foundations/v-infinity-matching/)).

## Powered Lunar Flyby (PLF)

Applying a small impulse $\Delta\vec v$ at perilune is called a powered lunar flyby (PLF) or powered lunar gravity assist. Because perilune velocity is highest, the impulse has the greatest energy leverage on the outgoing $v_\infty$ here, and an impulse of order $10^2$ m/s is often used to obtain a downstream $\Delta v$ saving of hundreds of m/s. Under the lunar-centered two-body approximation, the turning angles of the two hyperbola segments before and after are

$$
\sin\delta^- = \frac{\mu_M/r_p}{(v_\infty^-)^2 + \mu_M/r_p}, \qquad \sin\delta^+ = \frac{\mu_M/r_p}{(v_\infty^+)^2 + \mu_M/r_p}
$$

where $\delta^-$ turns $\vec v_\infty(t_{\rm in})$ to the perilune velocity $\vec v_p$, and $\delta^+$ turns the post-impulse $\vec v_p' = \vec v_p + \Delta\vec v$ to $\vec v_\infty(t_{\rm out})$, $|\vec v_\infty^\pm|^2 = |\vec v_p^{(\prime)}|^2 - 2\mu_M/r_p$, which are Eqs. 5 to 8 of the original text\cite{pengLowenergyTransfersLunar2024}. To bring the outgoing orbit back into the cislunar orbit plane, one must satisfy $\tan\delta^+ = \hat v_p^z/\hat r_p^z$, from which $|\Delta\vec v|$ is determined, i.e. Eqs. 11 to 14 of the original text. PLF is the cornerstone of two engineering approaches:

- Plane change: the out-of-plane component of PLF can replace an independent out-of-plane maneuver, moving the spacecraft for free from outside the cislunar orbit plane into the plane, saving on the order of $10^2$ m/s, see [Lunar-Flyby-Assisted Plane Change](/en/glossary/dynamics/foundations/lunar-flyby-plane-change/).

- Retrograde powered LGA (DRO rendezvous): the retrograde-powered lunar gravity assist proposed by Murakami & Yamanaka (2015)\cite{murakamiTrajectoryDesignRendezvous2015}. Retrograde flybys already provide larger turning angles; adding a small perilune impulse can significantly reduce the total $\Delta v$ for DRO rendezvous. Peng et al. (2024) systematically used double PLF in GTO–DRO missions.

## Application Points

- Low-energy DRO transfer: two PLFs chained with a WSB arc can send a small satellite from GTO into a DRO, with total $\Delta v$ far lower than a direct transfer, at the cost of extending flight time to weeks or months. See [Distant Retrograde Orbit (DRO)](/en/glossary/programs/dro/) and [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/).

- NRHO mission recovery: Matsumoto et al. (2023) replaced a failed NRHO insertion maneuver with a single lunar flyby to recover a cislunar mission\cite{matsumotoRecoveryOrbitSearch2023}.

- Plane change: replacing an out-of-plane maneuver with the flyby's out-of-plane component saves $10^2$ m/s for halo manifold insertion\cite{zanzotteraLowenergyEarthtohaloTransfers2011}.

- Targeting accuracy: flybys are brief and high-speed; B-plane targeting errors are amplified into huge downstream position errors, so antenna/sensor pointing during the flyby must be planned in advance.

## Related Concepts

- [Powered Lunar Swingby (PLSB)](/en/glossary/orbits/plsb/)

- [Lunar Sphere of Influence (SOI)](/en/glossary/dynamics/foundations/soi/)

- [v-infinity Matching](/en/glossary/dynamics/foundations/v-infinity-matching/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Bicircular Restricted Four-Body Problem (BCR4BP)](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)

- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

- [Distant Retrograde Orbit (DRO)](/en/glossary/programs/dro/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
