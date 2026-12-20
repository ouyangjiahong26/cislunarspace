---
title: Powered Lunar Swing-By (PLSB)
description: A maneuver that applies a velocity increment near the perilune of a lunar swing-by flyby, adjusting the post-flyby geocentric orbit by changing the hyperbolic excess velocity relative to the Moon. JAXA's NRHO transfer scheme uses it to decelerate into a long elliptical lunar orbit, or combines it with an NRHO insertion maneuver to reduce the cost of entering NRHO.
keywords: Powered Lunar Swing-By, PLSB, perilune braking, cislunar transfer, NRHO insertion, orbits
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-11-12
wechatShare:
  title: Powered Lunar Swing-By (PLSB)
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Powered Lunar Swing-By (PLSB) Explained | Terminology Definition
  description: A maneuver that applies a velocity increment near the perilune of a lunar swing-by flyby, adjusting the post-flyby geocentric orbit by changing the hyperbolic excess velocity relative to the Moon.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Powered Lunar Swing-By (PLSB) Explained | Terminology Definition
  description: A maneuver that applies a velocity increment near the perilune of a lunar swing-by flyby, adjusting the post-flyby geocentric orbit by changing the hyperbolic excess velocity relative to the Moon.
  image: /logo.png
permalink: /en/glossary/orbits/plsb/
aliases:
  - PLSB
  - Powered Lunar Swing-By
  - Powered Lunar Swing By
  - 动力月球借力飞行
related:
  - ref: orbits/eprm
    relation: related
  - ref: dynamics/relative-guidance-control/nrhoi
    relation: related
  - ref: dynamics/perturbation-models/lunar-flyby
    relation: broader
  - ref: orbits/nrho
    relation: related
  - ref: orbits/indirect-transfer
    relation: related
---

# Powered Lunar Swing-By (PLSB)

## Definition

A powered lunar swing-by (PLSB) is a maneuver that applies a velocity increment near the perilune of a lunar swing-by flyby. An unpowered lunar swing-by changes only the direction of the relative velocity through lunar gravity, whereas PLSB uses an engine impulse to change the magnitude of the spacecraft's hyperbolic excess velocity relative to the Moon, thereby changing the post-flyby geocentric orbital energy and velocity direction. The component along the velocity direction mainly changes energy, while the out-of-plane component is equivalent to an orbital plane change. Perilune is the point of maximum speed during a lunar swing-by, so the same velocity increment produces the largest change in orbital energy there.

In the perilune rendezvous method (PRM) that JAXA designed for Gateway cargo resupply, PLSB takes the form of a deceleration burn: after arriving at perilune via trans-lunar injection (TLI), the spacecraft applies a retrograde impulse that reduces its velocity relative to the Moon below the lunar escape velocity, so it is captured by the Moon and enters an elliptical lunar orbit with a large semimajor axis \cite{kikuchiPeriluneRendezvousMethod2022}.

## Mechanical Mechanism

Let the perilune radius be $r_p$ and the pre-braking perilune speed be $v_p$. The hyperbolic excess velocity relative to the Moon is $v_\infty=\sqrt{v_p^2-2\mu_M/r_p}$, where $\mu_M$ is the lunar gravitational constant. At perilune $v_p$ is largest, and the energy change $\Delta\mathcal{E}\approx v_p\Delta v$ of a tangential impulse on the scalar energy $\mathcal{E}=v_p^2/2-\mu_M/r_p$ is also largest; this is the source of PLSB's higher energy efficiency compared with maneuvers far away. Braking reduces $v_p$ to $v_p-\Delta v$, so the hyperbolic eccentricity $e=1+r_p v_\infty^2/\mu_M$ decreases and the turning angle $\delta=2\arcsin(1/e)$ increases. When the braking is large enough, $v_\infty$ vanishes, the selenocentric orbit changes from hyperbolic to elliptical, and the spacecraft is captured by the Moon. If the impulse is applied in the opposite direction, $v_\infty$ increases, changing the outgoing direction and the geocentric orbital energy; whether energy increases or decreases depends on the flyby geometry.

When a PLSB impulse is applied along the velocity direction, all of it changes the speed magnitude and none is wasted on unwanted direction deflection. JAXA's NRHO transfer design exploits this: in PRM both the PLSB and the NRHO insertion (NRHOI) contain only velocity-direction components, whereas the NRHOI of an [indirect transfer (IDT)](/en/glossary/orbits/indirect-transfer/) contains a large non-velocity-direction component and is more costly \cite{kikuchiExtendedPeriluneRendezvous2024}.

## Role in NRHO Transfers

In typical routes from Earth-Moon transfer to NRHO, PLSB plays different roles.

- Lunar Flyby Method (LFM, used by NASA crewed missions): after TLI, PLSB is executed at perilune, and lunar swing-by turns the spacecraft toward NRHO; the transfer time is relatively short \cite{kikuchiPeriluneRendezvousMethod2022}.
- Perilune Rendezvous Method (PRM): PLSB serves as a deceleration burn that captures the spacecraft into a long elliptical lunar orbit. The spacecraft waits about two weeks on this orbit until its plane aligns with NRHO, then applies NRHOI at perilune to enter NRHO \cite{kikuchiPeriluneRendezvousMethod2022}.
- Extended Perilune Rendezvous Method (EPRM): extends the waiting time on the elliptical orbit relative to PRM, exploiting Earth perturbation to reduce transfer cost, and adjusts the orbital plane and perilune altitude through multiple small-thrust maneuvers to further lower the combined cost of PLSB and NRHOI \cite{kikuchiExtendedPeriluneRendezvous2024}.
- Gateway cargo resupply: Nakamura et al. designed the Earth-to-NRHO transfer, rendezvous, and proximity operations scheme for the HTV-X resupply mission; the transfer phase enters the lunar vicinity with PLSB, and Monte Carlo simulations evaluate the effects of navigation and control errors \cite{nakamuraRendezvousTrajectoryDesign2023}.

## Concept Distinction

PLSB and powered lunar flyby (PLF) both refer to a lunar flyby with an impulse applied near perilune and belong mechanically to the same class of maneuver. Cislunar transfer and NRHO literature mostly uses swing-by and PLSB, emphasizing the use of entering an elliptical lunar orbit after the flyby, whereas this site's [Lunar Flyby and Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/lunar-flyby/) entry describes the general mechanics under PLF.

The division of labor between PLSB and NRHO insertion (NRHOI) is that PLSB occurs in the lunar swing-by leg and changes the post-flyby geocentric orbit, while NRHOI occurs at the end of the transfer and inserts the spacecraft from the elliptical lunar orbit into NRHO. PRM and EPRM design both as impulses along the velocity direction to reduce the total velocity increment.

## Related Concepts

- [Indirect Transfer](/en/glossary/orbits/indirect-transfer/)
- [Extended Perilune Rendezvous Method](/en/glossary/orbits/eprm/)
- [NRHO Insertion](/en/glossary/dynamics/relative-guidance-control/nrhoi/)
- [Lunar Flyby and Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/lunar-flyby/)
- [Near Rectilinear Halo Orbit](/en/glossary/orbits/nrho/)
