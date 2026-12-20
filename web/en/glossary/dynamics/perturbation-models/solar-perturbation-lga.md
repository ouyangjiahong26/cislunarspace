---
title: Solar Perturbation Lunar Gravity Assist
description: 'In the bicircular restricted four-body problem (BCR4BP), the Earth-Moon synodic frame is divided into four quadrants by the Moon''s position: solar gravitational perturbation raises the Earth-Moon Jacobi energy and mechanical energy of spacecraft flying in the second and fourth quadrants (forward lunar gravity assist), while the first and third quadrants do the opposite (backward lunar gravity assist). It is the energy criterion for whether a WSB low-energy DRO insertion can be achieved.'
keywords: forward lunar gravity assist, backward lunar gravity assist, solar-perturbed lunar gravity assist, BCR4BP, Jacobi energy, mechanical energy, quadrant, low-energy transfer, WSB
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Solar Perturbation Lunar Gravity Assist (Forward/Backward Lunar Gravity Assist)
  desc: Solar perturbation has opposite signs in different quadrants of the Earth-Moon mechanical energy coordinate system, pushing the spacecraft's Jacobi energy up or down.
  image: /logo.png
og:
  title: Solar Perturbation Lunar Gravity Assist Explained | Term Definition
  description: 'In the bicircular restricted four-body problem (BCR4BP), the Earth-Moon synodic frame is divided into four quadrants by the Moon''s position: solar gravitational perturbation raises the Earth-Moon Jacobi energy and mechanical energy of spacecraft flying in the second and fourth quadrants (forward lunar gravity assist), while the first and third quadrants do the opposite (backward lunar gravity assist). It is the energy criterion for whether a WSB low-energy DRO insertion can be achieved.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Solar Perturbation Lunar Gravity Assist Explained | Term Definition
  description: 'In the bicircular restricted four-body problem (BCR4BP), the Earth-Moon synodic frame is divided into four quadrants by the Moon''s position: solar gravitational perturbation raises the Earth-Moon Jacobi energy and mechanical energy of spacecraft flying in the second and fourth quadrants (forward lunar gravity assist), while the first and third quadrants do the opposite (backward lunar gravity assist). It is the energy criterion for whether a WSB low-energy DRO insertion can be achieved.'
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/solar-perturbation-lga/
---

# Solar Perturbation Lunar Gravity Assist

## Definition

In the bicircular restricted four-body problem (BCR4BP), solar gravity is a periodic perturbation on top of the Earth-Moon CR3BP. The derivative of the spacecraft's mechanical energy $E$ relative to the Earth-Moon barycenter is

$$
\frac{dE}{dt} = \mu(1-\mu)\,y\left(\frac{1}{r_1^3} - \frac{1}{r_2^3}\right)
$$

The above is Equation 8 in the literature\cite{wangMechanismAnalysisDRO2025}, where $\mu$ is the Earth-Moon mass ratio, and $r_1$ and $r_2$ are the distances from the spacecraft to the Earth and the Moon. Taking $x = 0.5 - \mu$ and $y = 0$ as the coordinate axes divides the synodic frame into four quadrants; then $\mathrm{d}E/\mathrm{d}t$ is positive in the second and fourth quadrants, negative in the first and third quadrants, and approximately zero far from the primaries. Wang et al. 2025 call this coordinate system the mechanical energy coordinate system.

Also, from Equation 10, $E + C/2 = H + \mu(1-\mu)/2$, the mechanical energy $E$, Jacobi constant $C$, and angular momentum $H$ change in the same direction under solar perturbation. Two mechanisms with opposite energy trends are therefore named after the quadrants:

- Forward lunar gravity assist: when the spacecraft flies in the second and fourth quadrants, solar gravitational perturbation increases its Earth-Moon mechanical energy, Jacobi energy, and angular momentum, and raises the periapsis.

- Backward lunar gravity assist: when the spacecraft flies in the first and third quadrants, solar gravitational perturbation decreases its Earth-Moon mechanical energy, Jacobi energy, and angular momentum, and lowers the periapsis.

Here forward/backward refers to the direction of the energy change under solar perturbation, not the direction of the spacecraft's motion around the Moon (prograde/retrograde motion is covered in [Lunar Flyby](/en/glossary/dynamics/perturbation-models/lunar-flyby/)). "Gravity assist" here is closer to a naming of an energy trend than to a single flyby event.

## Why the Sun, Not the Moon, Does the Work

Within the Earth-Moon sphere of influence, the spacecraft's two-body energy relative to the Earth or the Moon should be conserved. Energy exchange in a gravity assist occurs at the instant of closest approach. Solar gravity is different: it acts continuously, and in BCR4BP it is precisely what makes $E$ and $C$ nonconstant. The Moon only serves as a router here: a lunar encounter can kick the spacecraft from one quadrant to another, thereby changing the sign of $\mathrm{d}E/\mathrm{d}t$. Low-energy transfer design is essentially planning a quadrant sequence\cite{pengLowenergyTransfersLunar2024}.

## Application Points

- Low-energy DRO insertion: taking the 2:1 DRO as an example, Wang et al. 2025 give the energy and geometric conditions that WSB return trajectories must satisfy, called the low-energy transfer gateway (LEGT). Among candidate trajectories satisfying LEGT, about 73.6% are usable, whereas a grid search without the criterion has a usability rate below 1%; this is the practical benefit of forward/backward gravity assist analysis.

- Phase segmentation: the WSB transfer is divided into three segments (Earth-Moon transfer segment, Sun-Earth WSB segment, and DRO low-energy capture segment), each with different dominant dynamics and energy trends. The forward assist mainly occurs in the Sun-Earth WSB segment.

- Energy matching at the junction: when WSB returns to the DRO, the spacecraft should be in $E\in[-1/3, -1/5]$, the characteristic energy of the WSB region, with a suitable sign of angular momentum. If the return enters a backward quadrant, the low-energy DRO insertion condition is not met, and the trajectory should be screened out before numerical optimization.

## Common Confusions

- Forward/backward assist is neither the front/back of the Moon nor a prograde/retrograde flyby. The axis is the sign of the energy trend under solar perturbation in the mechanical energy coordinate system, determined by the quadrant the spacecraft is in, independent of the flyby geometry.

- The energy $E$ here is not the geocentric or selenocentric two-body Keplerian energy, but the mechanical energy in the Earth-Moon synodic frame, defined in Equation 6. It reduces to the Keplerian form in the two-body limit, and includes the cumulative effect of solar gravity in BCR4BP.

## Related Concepts

- [Lunar Flyby and Lunar Gravity Assist](/en/glossary/dynamics/perturbation-models/lunar-flyby/)

- [Bicircular Restricted Four-Body Problem (BCR4BP)](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)

- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Low-Energy Transfer Gateway (LEGT)](/en/glossary/dynamics/libration-point-orbits/low-energy-transfer/)

- [Distant Retrograde Orbit (DRO)](/en/glossary/programs/dro/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)
