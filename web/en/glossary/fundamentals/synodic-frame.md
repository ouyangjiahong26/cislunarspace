---
title: Synodic Frame / Rotating Frame
description: The standard reference frame of the circular restricted three-body problem. The origin is at the barycenter of the two primary bodies, and the frame rotates synchronously with the line joining the primaries, so the primaries are fixed in this frame and the equations of motion are autonomous. Covers system instances such as Earth-Moon, Sun-Earth, and Sun-Earth+Moon, origin variants at the barycenter, Earth, and Moon, and the distinction between two conventions for the x-axis direction.
keywords: synodic frame, rotating frame, synodic reference frame, CR3BP, Earth-Moon rotating frame, Sun-Earth rotating frame, libration point, barycentric rotating coordinate system
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: Synodic Frame / Rotating Frame
  desc: Standard reference frame of the CR3BP, with origin at the barycenter and rotating synchronously with the line joining the primaries.
  image: /logo.png
og:
  title: Synodic Frame / Rotating Frame Explained | Term Definition
  description: The standard reference frame of the circular restricted three-body problem. The origin is at the barycenter of the two primary bodies, and the frame rotates synchronously with the line joining the primaries, so the primaries are fixed in this frame and the equations of motion are autonomous. Covers system instances such as Earth-Moon, Sun-Earth, and Sun-Earth+Moon, origin variants at the barycenter, Earth, and Moon, and the distinction between two conventions for the x-axis direction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Synodic Frame / Rotating Frame Explained | Term Definition
  description: The standard reference frame of the circular restricted three-body problem. The origin is at the barycenter of the two primary bodies, and the frame rotates synchronously with the line joining the primaries, so the primaries are fixed in this frame and the equations of motion are autonomous. Covers system instances such as Earth-Moon, Sun-Earth, and Sun-Earth+Moon, origin variants at the barycenter, Earth, and Moon, and the distinction between two conventions for the x-axis direction.
  image: /logo.png
permalink: /en/glossary/fundamentals/synodic-frame/
---

# Synodic Frame / Rotating Frame

## Definition

The synodic frame (also called the rotating frame or synodic reference frame) is the standard reference frame of the circular restricted three-body problem (CR3BP). The origin is placed at the common barycenter of the two primary bodies, the x-axis lies along the line joining the primaries, and the z-axis points along the system angular momentum direction (perpendicular to the orbital plane of the primaries). The three axes form a right-handed system, and the entire frame rotates synchronously at the orbital angular velocity of the two primaries about each other (that is, the mean motion $n$ of the secondary body around the primary) \cite{valladoFundamentalsAstrodynamicsApplications2022} \cite{szebehelyTheoryOrbitRestricted1967}.

![Schematic of the Earth-Moon synodic frame: the origin is at the Earth-Moon barycenter, the x-axis points from Earth to Moon, the z-axis points along the angular momentum direction, and the frame rotates at angular velocity n.](../figures/fundamentals/synodic-frame/earth-moon-synodic-frame.svg)

Caption: The Earth-Moon synodic frame has its origin at the Earth-Moon barycenter, the x-axis points from the larger primary Earth to the smaller primary Moon, and the z-axis points along the system angular momentum direction. The frame rotates at mean motion n synchronously with the line joining the primaries. After nondimensionalization, Earth and Moon are fixed on the x-axis at P₁(−μ, 0, 0) and P₂(1−μ, 0, 0). Source: drawn on this site.

The price of rotation is that Coriolis and centrifugal terms appear in the equations of motion. The benefit is that both primaries remain fixed on the x-axis in this frame, and the equations no longer depend explicitly on time, making the system autonomous. This is the geometric reason why the Jacobi constant exists as a conserved quantity and why the five libration points become stationary equilibrium points. Libration point locations, zero-velocity surfaces, families of periodic and quasi-periodic orbits, invariant manifolds, Poincaré sections, and all other dynamical structures of the CR3BP are expressed and visualized in the synodic frame.

Taking the Earth-Moon system as an example: the origin is at the Earth-Moon barycenter (about 4671 km from the center of Earth toward the Moon), the x-axis points from Earth $P_1$ (the larger primary) to the Moon $P_2$, and the z-axis points along the lunar orbital angular momentum direction. Under the CR3BP convention of nondimensionalization (distance unit = separation of the primaries, mass unit = sum of the masses of the two primaries, time unit chosen so that $n=1$), $P_1$ is at $(-\mu,0,0)$ and $P_2$ is at $(1-\mu,0,0)$, where the mass parameter is $\mu = m_2/(m_1+m_2)$. For the Earth-Moon system, $\mu \approx 0.01215$. See [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/) for the complete equations of motion.

## Axis Convention: Two Coexisting Conventions

The direction of the x-axis is not uniform across the literature. Before reading figures or equations, one should first confirm which convention the source adopts:

- Mainstream convention (Szebehely 1967, Gómez 2001, and most CR3BP literature): the x-axis points from the larger primary to the smaller primary \cite{szebehelyTheoryOrbitRestricted1967}. For the Earth-Moon system this means Earth to Moon, and for the Sun-Earth system it means Sun to Earth.
- Reverse convention (some literature): the x-axis points from the smaller body to the larger body. For example, some Sun-Earth studies take the x-axis from Earth to Sun and explicitly state in the text that this convention is opposite to the standard restricted three-body problem.

Different conventions reverse the relative positions of $L_1$, $L_2$, and $L_3$ on the x-axis and the orientation of orbit families such as halo and Lyapunov orbits, but the physics is unchanged. When reading an unfamiliar paper, the quickest way to identify the convention is to check the signs of the given coordinates of $P_1$ and $P_2$.

## Instances for Different Primary Systems

The same set of definitions applies to different pairs of primaries. In engineering, systems are often distinguished by name:

- Earth-Moon synodic frame (Earth-Moon rotating/synodic frame): the standard framework for Earth-Moon CR3BP, libration point orbits, and Earth-Moon transfers, and the default context for most entries in this glossary.
- Sun-Earth synodic frame (Sun-Earth rotating frame, also called the syzygy frame): the baseline for Sun-Earth $L_1$/$L_2$ missions (such as JWST, SOHO, and Aditya-L1), solar sails, and Sun-Earth manifold patching.
- Sun-Earth+Moon synodic frame (Sun-Earth-Moon synodic): a rotating frame with the Sun as reference and the Earth-Moon barycenter as origin, used for Poincaré sections in manifold patching for weak stability boundary (WSB) transfers.
- Sun-B1 rotating frame: the x-axis points toward the B1 point (approximately the Sun-Earth $L_1$ direction), used to analyze solar gravitational perturbations on the Earth-Moon system.

## Variants of Origin and Coordinate Form

- Barycenter, Earth center, Moon center: the standard synodic frame has its origin at the system barycenter. For particular problems, a non-barycentric origin is sometimes used. The geocentric rotating frame (origin fixed at Earth's center) directly reveals the relationship between the control variables and transfer time of two-impulse Earth-Moon transfers. The lunar-centered co-rotating frame (origin at the Moon's center, x-axis parallel to the Earth-Moon line) is used for lunar surface ascent and powered descent analysis. When the origin is displaced from the barycenter, the equations of motion generally no longer possess conserved quantities such as the Jacobi integral.
- Polar coordinate form: the geocentric rotating polar coordinate system describes the spacecraft state by radius $r$, polar angle $\theta$, radial velocity $v_r$, and transverse velocity $v_\theta$, and is suitable for dynamical analysis of coplanar Earth-Moon transfers.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

## References

- Gómez et al., 2001, Dynamics and Mission Design near Libration Points: vol. II (dynamics in the neighborhood of libration points, adoption and explanation of the x-axis from larger to smaller body convention)
