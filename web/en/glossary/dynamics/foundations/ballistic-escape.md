---
title: Ballistic Escape
description: A dynamical process in which a spacecraft leaves the Earth-Moon system and enters a heliocentric orbit without performing an escape maneuver, relying only on gravitational perturbations from the Earth, Moon, and Sun. Covers the two-body energy sign-crossing criterion referenced to Earth, lunar resonant orbits and resonance transitions, weak stability boundary channels, differences between the CR3BP and the Sun-Earth-Moon four-body model, and applications in low-energy interplanetary transfers.
keywords: ballistic escape, Ballistic Escape, free ejection, Free Ejection, lunar resonant orbit, resonance transition, weak stability boundary, low-energy transfer, heliocentric orbit, two-body energy, Earth-Moon system escape
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: Ballistic Escape
  desc: A dynamical process of leaving the Earth-Moon system relying only on lunar resonance and solar perturbations, without maneuvers.
  image: /logo.png
og:
  title: Ballistic Escape Explained | Term Definition
  description: A dynamical process in which a spacecraft leaves the Earth-Moon system and enters a heliocentric orbit without performing an escape maneuver, relying only on gravitational perturbations from the Earth, Moon, and Sun. Covers the two-body energy criterion, lunar resonant orbits, weak stability boundary channels, and low-energy interplanetary transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Ballistic Escape Explained | Term Definition
  description: Leaving the Earth-Moon system and entering a heliocentric orbit without performing an escape maneuver, relying only on lunar resonance and solar perturbations.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/ballistic-escape/
aliases:
  - Ballistic Escape
  - Ballistic-style Escape
  - Free Ejection
  - Free Ejection
related:
  - ref: dynamics/foundations/ballistic-capture
    relation: related
  - ref: dynamics/libration-point-orbits/wsb
    relation: related
  - ref: dynamics/libration-point-orbits/low-energy-transfer
    relation: broader
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: orbits/earth-escape-spiral
    relation: related
---

# Ballistic Escape

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Ballistic escape refers to the dynamical process in which a spacecraft leaves the Earth-Moon system and enters a heliocentric orbit relying only on the gravitational action of the Earth, Moon, and Sun, without performing an escape maneuver. In their study of the Sun-Earth-Moon four-body problem, Topputo, Belbruno, and Gidea called this free ejection ballistic escape\cite{topputoResonantMotion2008}. Here, "ballistic" follows the usage in astrodynamics and means thrust-free flight; it does not denote a two-body Keplerian orbit.

With Earth as the reference body, the energy criterion for ballistic escape is that the two-body energy of the spacecraft relative to Earth changes from nonpositive to positive without propellant consumption. The energy criterion for ballistic capture is the opposite: the two-body energy relative to the target body changes from positive to negative\cite{topputoOptimalTwoimpulseEarth2013a}. In the conservative two-body problem, for the same reference body, time reversal maps escape and capture onto each other. Ballistic escape and ballistic capture therefore share the same energy criterion, differing only in the reference body and the sign of the energy.

## Energy Criterion

With Earth as the reference body, the two-body energy of the spacecraft is

$$E_\oplus = \frac{1}{2} v_\oplus^2 - \frac{\mu_\oplus}{r_\oplus}$$

where $v_\oplus$ and $r_\oplus$ are the velocity and distance relative to Earth, respectively, and $\mu_\oplus$ is the Earth gravitational parameter. When $E_\oplus \le 0$, the spacecraft is bound by Earth's gravity; when $E_\oplus > 0$, the spacecraft can enter a heliocentric orbit. Ballistic escape requires $E_\oplus$ to cross from nonpositive to positive without thrust, and solar perturbations provide the energy source for this crossing.

## Dynamical Mechanisms

### Lunar resonant orbits and resonance transitions

The natural channel for ballistic escape is provided by orbits in mean-motion resonance with the Moon. The periods of such orbits are in simple integer ratios to the Moon's orbital period, and the spacecraft encounters the Moon each time it passes near it. Lunar gravity repeatedly changes the orbital eccentricity and argument of perigee during these encounters, migrating the orbit from one resonance ratio to another; this process is called resonance transition\cite{topputoResonantMotion2008}. Resonance transition does not rely on thrust, and its phase-space structure is given by the stable and unstable manifolds of libration-point periodic orbits\cite{koonDynamicalSystemsThreeBody2000}.

### Weak stability boundary crossing

Topputo et al. plotted the weak stability boundary and resonant orbits together on Poincaré sections at different energy levels; the numerical results show that orbits undergoing resonance transitions cross the weak stability boundary\cite{topputoResonantMotion2008}. The weak stability boundary is the transition region between weak capture and escape; after a spacecraft enters this region, its orbit is highly sensitive to solar perturbations. Resonant orbits provide the natural channel to reach the boundary, and the weak stability boundary gives the geometric conditions of the escape window.

### Solar perturbations and free ejection

In the Sun-Earth-Moon four-body dynamics, the tidal perturbations of solar gravity on the Earth-Moon system continuously change the energy of the spacecraft relative to Earth. The apogee of a resonant orbit can reach beyond the lunar orbit; the spacecraft moves slowly near apogee, so solar perturbations act for a longer time. When $E_\oplus$ changes from negative to positive, the spacecraft escapes Earth's gravitational binding and enters a heliocentric orbit. The numerical results of Topputo et al. show that this escape occurs for a fairly wide class of initial conditions. The paper calls this propellant-free departure free ejection\cite{topputoResonantMotion2008} and names it ballistic escape.

### Corresponding picture in the CR3BP

In the circular restricted three-body problem, the Jacobi constant is conserved, and the spacecraft cannot change its energy through third-body perturbations. When the Jacobi constant is below the critical value $C_2$ at the $L_2$ point (about 3.172 for the Earth-Moon system), the $L_2$ neck opens, and the spacecraft can leave the Earth-Moon system without propulsion along the unstable manifold\cite{koonDynamicalSystemsThreeBody2000,szebehelyTheoryOrbitRestricted1967}. This model does not include the Sun, so it can describe only the local process of leaving the Earth-Moon system, not the full process of entering a heliocentric orbit. A complete picture of ballistic escape requires the Sun-Earth-Moon four-body model.

## Engineering Applications

- Low-energy interplanetary transfers: Mingotti, Topputo, and Bernelli-Zazzera designed a ballistic escape segment in the Sun-Earth problem with lunar perturbations, using lunar gravity assists to send the spacecraft into a heliocentric transfer orbit and then performing low-thrust capture in the Sun-Mars system\cite{mingottiEarthMarsTransfers2011}.
- Departure velocity increment: the spacecraft does not need to provide all the escape energy in a single maneuver; solar perturbations gradually raise its energy relative to Earth along the resonant orbit. The cost is a longer flight time, and the launch window is constrained by the geometric phase of the Sun-Earth-Moon system.
- End-of-life disposal in the Earth-Moon system: escape from cislunar space into a heliocentric orbit can be used to avoid long-term retention of spacecraft in cislunar space. Related disposal trajectories have been classified and studied in the bicircular restricted four-body problem as direct escape, indirect escape, and capture\cite{boudad2018disposal}.

## Distinction from Adjacent Concepts

- Ballistic capture: its energy criterion is opposite to that of ballistic escape, being the two-body energy relative to the target body changing from positive to negative. The former is used to reach the Moon, while the latter is used to leave the Earth-Moon system. In the conservative two-body problem, for the same reference body, the two are time reversals of each other.
- Escape spiral: continuous low thrust gradually increases the orbital semi-major axis; this is continuous-thrust escape, not ballistic escape\cite{klueverOptimalLowthrustThreedimensional1995}.
- Lunar gravity assist: a lunar flyby can change the heliocentric velocity of the spacecraft, but by itself does not constitute ballistic escape. Ballistic escape can make use of lunar gravity assists, or it can be achieved by resonant orbits and solar perturbations.
- Weak stability boundary transfer: usually refers to low-energy transfers that use the weak stability boundary to enter lunar capture; ballistic escape is the corresponding process of leaving the Earth-Moon system.

## Related Concepts

- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)

- [Resonance Transition](/glossary/dynamics/libration-point-orbits/resonance-transition/)

- [Orbital Resonance](/glossary/dynamics/libration-point-orbits/orbital-resonance/)

- [Weak Stability Boundary (WSB)](/glossary/dynamics/libration-point-orbits/wsb/)

- [Low-Energy Transfer](/glossary/dynamics/libration-point-orbits/low-energy-transfer/)

- [Circular Restricted Three-Body Problem (CR3BP)](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Invariant Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Earth-Escape Spiral](/glossary/orbits/earth-escape-spiral/)

- [Libration Point](/glossary/fundamentals/libration-point/)
