---
title: Weak Capture
description: Temporary ballistic capture in which the spacecraft's Keplerian energy relative to the secondary body is non-positive only for a finite time and then becomes positive again. Capture occurs in the transition region between capture and escape, is highly sensitive to initial conditions, and is dynamically unstable and chaotic; in the Earth-Moon system it usually lasts from several days to several weeks.
keywords: weak capture, Weak Capture, temporary ballistic capture, ballistic capture, weak stability boundary, WSB, Keplerian energy, resonance transition, unstable capture
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: Weak Capture
  desc: Temporary ballistic capture in the capture-escape transition region, its energy criterion, the weak stability boundary, and engineering examples.
  image: /logo.png
og:
  title: Weak Capture Explained | Term Definition
  description: Weak capture is temporary ballistic capture in which the Keplerian energy is non-positive only for a finite time; the motion is unstable and chaotic, occurs near the weak stability boundary, and in the Earth-Moon system usually lasts from several days to several weeks.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Weak Capture Explained | Term Definition
  description: Weak capture is temporary ballistic capture in which the Keplerian energy is non-positive only for a finite time; the motion is unstable and chaotic, and occurs near the weak stability boundary.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/weak-capture/
aliases:
  - Weak Capture
related:
  - ref: dynamics/libration-point-orbits/wsb
    relation: related
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: dynamics/foundations/ballistic-capture
    relation: related
  - ref: dynamics/libration-point-orbits/survival-map
    relation: related
---

# Weak Capture

## Definition

Weak capture (weak capture) refers to temporary ballistic capture in which the spacecraft's Keplerian energy relative to the secondary body remains non-positive only for a finite time. When the spacecraft enters the gravitational sphere of the secondary body, its relative velocity is very small, the Keplerian energy changes from positive to negative, and after several revolutions the energy becomes positive again and the spacecraft escapes. Capture occurs in the transition region between capture and escape; the orbit is highly sensitive to initial conditions, and the motion is unstable and chaotic\cite{belbrunoCaptureDynamicsChaotic2004,topputoResonantMotion2008}. Weak capture in the Earth-Moon system usually lasts from several days to several weeks, while analogous capture in the Sun-Jupiter system can last from several months to several years.

## Energy Criterion

In the circular restricted three-body problem (CR3BP), let the Keplerian energy of the spacecraft relative to the secondary body $P_2$ be

$$
E_2=\frac{1}{2}v_2^2-\frac{\mu_2}{r_2},
$$

where $v_2$ and $r_2$ are the velocity and distance relative to $P_2$, and $\mu_2$ is the gravitational parameter of $P_2$. The criterion for ballistic capture is $E_2\le 0$. Temporary ballistic capture requires $E_2(t)\le 0$ on the interval $[t_1,t_2]$ and $E_2(t)>0$ outside the interval, with $E_2(t_1)=E_2(t_2)=0$ at both ends. Weak capture is the dynamically unstable branch of such temporary capture; before and after capture the Keplerian energy varies near zero and the relative velocity is very small, hence the name "weak".

In the rotating coordinate system, weak capture corresponds to a Jacobi constant $C$ slightly below the critical value $C_1$ at the $L_1$ point, with the $L_1$ neck open while the $L_2$ neck remains closed. In the Earth-Moon system $C_1\approx 3.188$ and $C_2\approx 3.172$, and the typical weak-capture window lies in the narrow energy band $C_2<C\lesssim C_1$\cite{belbrunoCaptureDynamicsChaotic2004}. Decreasing $C$ further opens $L_2$, and the spacecraft can escape through $L_2$ after several revolutions around the Moon.

## Weak Stability Boundary and Resonance Transition

The phase-space region where weak capture occurs is described by the weak stability boundary (WSB). Belbruno defined the WSB as the set of phase-space points whose motion lies between capture and escape, and constructed it point by point using a numerical criterion based on the decay of stable motion\cite{belbrunoCaptureDynamicsChaotic2004}. Near the WSB, small differences in initial conditions change the number of capture revolutions and the duration, giving capture a fractal structure.

Topputo et al. used a new definition of the WSB and Poincaré sections at different energy levels to study Earth-Moon resonant orbits, and found that orbits undergoing resonance transitions cross the weak stability boundary; the resonance transition mechanism is directly related to weak capture\cite{topputoResonantMotion2008}. In the set description, the part with non-positive Keplerian energy corresponds to weak capture, and the part with slightly positive Keplerian energy corresponds to pseudo-ballistic capture; together they form the transition band between capture and escape.

## Relationship with Ballistic Capture

Ballistic capture is the broad class defined by the energy criterion, holding whenever $E_2\le 0$, and includes temporary capture and permanent capture. Weak capture is not another capture mechanism but the name for the unstable, chaotic subclass of temporary ballistic capture, and in the literature it is often used interchangeably with temporary ballistic capture. The two differ in stability and duration, not in the energy criterion.

Permanent ballistic capture requires $E_2$ to remain non-positive after some finite time. Under natural dynamics the solution set of permanent capture has measure zero, and the Earth-Moon transfer framework contains only temporary capture; therefore in engineering one can only achieve weak capture first and then stabilize the orbit into permanent capture using dissipative forces or small impulses. The velocity increment required for stabilization is far smaller than the braking impulse for direct lunar orbit insertion.

## Engineering Examples

The lunar captures of Hiten in 1991 and SMART-1 in 2004 both used weak capture to enter lunar orbit. Neither performed a conventional lunar orbit insertion braking maneuver; the orbit at capture lay in the transition region between capture and escape and required subsequent corrections for long-term maintenance\cite{belbrunoCaptureDynamicsChaotic2004,parker2014low}. Hiten first applied a velocity increment of about 14 m/s near the weak stability boundary at a distance of about 1.5 million kilometers from Earth, then returned to the Moon along a weak-capture trajectory.

Cislunar low-energy transfer design treats weak capture as the arrival-end state. The mission first reaches the vicinity of the Moon via a WSB transfer or an invariant manifold tube, then selects a perilune on the weak-capture orbit and applies a small impulse to enter a stable lunar orbit.

## Related Concepts

- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)
- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)
- [Resonance Transition](/en/glossary/dynamics/libration-point-orbits/resonance-transition/)
- [Survival Map](/en/glossary/dynamics/libration-point-orbits/survival-map/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
