---
title: Amplitude Parameter & Phase Parameter
description: 'Two fundamental descriptive parameters of a distant retrograde orbit (DRO) in the synodic frame: the amplitude parameter measures the DRO scale relative to the x coordinate of the Earth-Moon $L_1$/$L_2$ point, while the phase parameter locates the spacecraft within the DRO period. Together they uniquely determine the state of any point on a DRO at a given Jacobi value, making them core variables for DRO numerical solving, formation configuration design, and transfer orbit parameterization.'
keywords: amplitude parameter, phase parameter, Amplitude Parameter, Phase Parameter, DRO, distant retrograde orbit, synodic frame, orbit parameterization, Jacobi constant
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Amplitude Parameter & Phase Parameter
  desc: 'The two basic descriptive parameters of a DRO in the synodic frame: size and position; together they yield a unique state.'
  image: /logo.png
og:
  title: Amplitude & Phase Parameter Explained | Term Definition
  description: 'The two fundamental descriptive parameters of a DRO in the synodic frame: the amplitude parameter characterizes orbit size, and the phase parameter locates a position in the period; together they determine the state of any point on a DRO and are core variables for DRO numerical solving and transfer design.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Amplitude Parameter & Phase Parameter Explained | Term Definition
  description: 'The two fundamental descriptive parameters of a DRO in the synodic frame: the amplitude parameter characterizes orbit size, and the phase parameter locates a position in the period.'
  image: /logo.png
permalink: /en/glossary/fundamentals/amplitude-parameter/
---

# Amplitude Parameter & Phase Parameter

## Definition

A distant retrograde orbit (DRO) in the synodic frame is determined by the Jacobi constant $C_J$ (or equivalently the energy level) and two parameters: the amplitude parameter gives the size of the orbit, and the phase parameter locates a point on the orbit.

The amplitude parameter characterizes the scale of a DRO in the synodic frame, using the x coordinate of the Earth-Moon $L_1$ or $L_2$ point as the reference datum; it is generally defined as the absolute value of the difference between the initial x coordinate and that datum\cite{minghuTransferLongTerm2014}. This is merely a reference scale customary in the literature and does not imply that the DRO revolves around a libration point; the DRO is centered on the Moon (see the next paragraph). Given the Jacobi constant, there is a one-to-one correspondence between the amplitude parameter and the size of the DRO. The phase parameter, in turn, describes the position of a point on the DRO within the orbital period, corresponding to the orbital phase angle at time $t$. Used together under a specified Jacobi value, the two uniquely determine the state (position and velocity) of any point on the DRO in the synodic frame\cite{minghuTransferLongTerm2014}.

DROs form a family of periodic orbits that encircle the Moon and revolve in the direction opposite to the rotation of the synodic frame (retrograde). They lie closer to the Moon at high Jacobi constants, and the orbit size grows at low Jacobi constants\cite{scottTransferCaptureDistant2010}. The amplitude parameter is effectively the label of this one-parameter family of orbits: different amplitudes correspond to different DRO scales and different stability characteristics.

## Role in Numerical Solving

In the numerical computation of DRO periodic orbits, the amplitude parameter and the phase parameter form a natural parameterization. A typical approach is to specify the Jacobi constant and the amplitude parameter in the synodic frame, set the initial position on the x-axis according to the amplitude parameter, let the phase parameter implicitly determine the initial velocity direction, and iterate to convergence to a strict periodic solution via the differential correction method\cite{minghuTransferLongTerm2014}. This parameter set offers better convergence and clearer physical meaning than directly using the Cartesian state vector.

## Relation to DRO Formations and Transfers

- DRO formation: spacecraft with the same amplitude parameter move on the same DRO family, and the relative motion of the formation is determined by the difference in phase parameters. Spacecraft with different amplitude parameters lie on different DROs, and their relative drift depends on the orbital period difference corresponding to the difference in Jacobi constants\cite{AoHaiYueYuanJuChiNiXingGuiDaoDeJinJuChiBianDuiGuiDaoBaoChiCeLue2024}.

- DRO transfer: in transfer design from a Earth parking orbit to a DRO, the target DRO is specified by the amplitude parameter and the phase parameter, and the optimization variables often include the departure epoch and the required velocity increment\cite{minghuTransferLongTerm2014}.

## Related Concepts

- [Distant Retrograde Orbit (DRO)](/en/glossary/programs/dro/)

- [Differential Correction Method](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
