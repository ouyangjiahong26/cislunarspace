---
title: Spacecraft Formation Flying
description: 'A mission mode in which multiple spacecraft fly cooperatively in a preset relative geometric configuration: fixed or time-varying distances and bearings, serving a unified goal such as interferometry, deep space imaging, or communication relay. It differs from a constellation (coverage-driven) and a swarm (no precise relative configuration constraint).'
keywords: spacecraft formation flying, formation keeping, formation reconfiguration, relative motion, libration point formation, DRO formation, inertially fixed formation, natural formation, ultra-close formation, LQR formation control, helix formation, Helix Formation
aliases:
  - 螺旋式编队
  - 螺旋编队
  - Helix Formation
  - helix formation
sharingurl: 
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-12
wechatShare:
  title: Spacecraft Formation Flying
  desc: 'Multiple spacecraft flying cooperatively in a preset relative geometric configuration: libration point formations, DRO formations, Earth-Moon dynamics.'
  image: /logo.png
og:
  title: Spacecraft Formation Flying Explained | Term Definition
  description: 'A mission mode in which multiple spacecraft fly cooperatively in a preset relative geometric configuration: classification by reference-frame configuration (inertially fixed / rotating-frame fixed / distance tracking), classification by scale, natural vs controlled formation, libration point peculiarities, cislunar applications.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Spacecraft Formation Flying Explained | Term Definition
  description: 'A mission mode in which multiple spacecraft fly cooperatively in a preset relative geometric configuration: classification by reference-frame configuration, classification by scale, natural vs controlled formation, libration point peculiarities, cislunar applications.'
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/
related:
  - ref: dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics
    relation: related
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
  - ref: orbits/formation-flight
    relation: related
  - ref: dynamics/perturbation-models/plume-impingement
    relation: related
  - ref: navigation/proximity-operations
    relation: related
---
# Spacecraft Formation Flying

## Definition

Spacecraft formation flying refers to a mission mode in which multiple spacecraft fly cooperatively in a preset relative geometric configuration (fixed or time-varying distances and bearings) to jointly accomplish a single scientific or engineering goal (interferometry, deep space imaging, communication relay, etc.).

Formation flying is neither a constellation (satellites in multiple orbital planes distributed by phase to achieve Earth coverage, such as GNSS) nor a swarm (spatially proximate but without a required precise relative configuration). The essential feature of a formation is that the relative motion among members must remain bounded: the relative position vector between the chief and deputy must satisfy a preset time-history constraint.

Compared with a single large spacecraft, formation flying reduces single-unit manufacturing difficulty and overall mission risk: failure of one member need not terminate the whole mission\cite{catlinEarthmoonTriangularLibration2007}. Simultaneous sampling by multiple apertures also enables large-aperture distributed imaging that a single platform cannot deploy.

## Classification by Reference-Frame Configuration

Marchand and Howell classify formations into three types according to the reference frame in which the relative configuration is defined\cite{marchandControlStrategiesFormation2005}:

1. Formation fixed relative to inertial frame: the relative position vector of chief and deputy is constant in an inertial frame (such as ECI). Because this vector rotates in the synodic frame, this configuration requires continuous active control to maintain in a multibody environment and is a non-natural formation.

2. Formation fixed relative to rotating frame: the relative position vector remains constant in the CR3BP synodic frame. Near libration points, spacecraft usually do not naturally maintain this geometry, so active control is required.

3. Distance tracking: only the scalar distance between members is constrained, not the bearing. It is the loosest formation type and can sometimes be achieved with natural dynamics.

## Classification by Scale

- Ultra-close formation: separations within hundreds of meters. It places extremely high demands on relative sensing accuracy and millinewton-level thrust. Traditional chemical or electric propulsion is unsuitable due to [plume impingement](/en/glossary/dynamics/perturbation-models/plume-impingement/) on neighboring spacecraft. Coulomb formation (generating Coulomb forces by charging spacecraft) has been studied as a candidate technology.

- Close formation: on the order of kilometers, a typical formation scale for libration point interferometry missions (TPF, Darwin, MAXIM, etc.). Optical or RF relative navigation can achieve centimeter- to meter-level relative positioning.

- Loose formation: on the order of thousands of kilometers, where dynamical differences among members are large enough that no precise relative configuration is required, relying on natural drift to bound separation within the mission timescale.

## Helix Formation Configuration

Helix formation synthesizes three-dimensional relative motion from two components of relative orbital elements. Different right ascensions of the ascending node produce out-of-plane separation between members, and different eccentricities produce radial separation; superposed, the relative position rotates around the reference orbit while advancing along it, tracing a helix in the chief's local orbital frame\cite{kriegerTanDEMXSatelliteFormation2007}. TanDEM-X adopts this configuration; the two satellites' orbits do not intersect, and the configuration has passive safety\cite{kriegerTanDEMXSatelliteFormation2007}.

The effective vertical baseline of a helix formation varies continuously with latitude and incidence angle, allowing the required baseline to be obtained at a specified latitude and incidence angle\cite{kriegerTanDEMXSatelliteFormation2007}. Baseline variation over time provides baseline diversity; multi-baseline combinations are obtained by superimposing observations from different revolutions or configurations, a common practice in distributed SAR interferometry and vegetation height inversion\cite{kriegerTanDEMXSatelliteFormation2007}. Multi-satellite helix formations extend this geometry to multiple members distributed along the same helix, increasing the number of baseline combinations.

No instance of applying helix formation to libration point or NRHO missions has yet been seen in the cislunar literature. The reference value of helix formation lies in its way of trade-offs: baseline diversity and passive safety both come from configuration geometry, without relying on continuous control. Relative motion in libration point formations is dominated by the time-varying linearized dynamics and eigenstructure of CR3BP and cannot directly adopt two-body relative orbital elements, but the design idea of combining components in different directions into a three-dimensional relative configuration and keeping member trajectories from intersecting can be a reference.

## Natural Formations and Controlled Formations

Natural formations exploit intrinsic properties of multibody dynamics. Héritier and Howell proved in 2014 that regions (approximate quadratic surfaces) exist along a reference trajectory in the inertial frame within which the variation of inter-member distance and pointing direction is minimized\cite{heritierDynamicalEvolutionNatural2014}. The properties of these regions are coupled with the Floquet eigenstructure of the reference orbit.

In work by Barden and Howell in 1998 and by Barden, Howell, and Lo in 1996, a six-spacecraft natural formation was found on the center manifold near the Sun-Earth $L_1$/$L_2$ libration points: inter-member relative distances remain bounded over many reference orbit periods without active control, and the control cost is only the orbit maintenance of the reference orbit\cite{bardenFundamentalMotionsCollinear1998}.

Natural companion formation is a special case near a DRO: with initial states satisfying the periodicity condition of linearized relative motion, the deputy performs bounded relative motion along the DRO ahead of or behind the chief at separations from a few meters to hundreds of kilometers, naturally maintained for long durations without active control; see Zhang Ruyue et al. 2025\cite{ZhangRuYueDiYueKongJianDROJinJuChiBianDuiXingJianCeLiangXiangDuiDingGui2025}.

Controlled (non-natural) formations require active thrust to cancel natural divergence driven by the unstable eigenmodes of the reference orbit. Methods surveyed by Marchand and Howell include:

- LQR: state feedback applied to the time-varying linearized dynamics $\delta\dot{x}(t)=A(t)\delta x(t)$ along the reference orbit. The Riccati matrix differential equation must be numerically integrated together with the reference orbit.

- Feedback linearization: input or output feedback linearization cancels nonlinear gravitational terms, and LQR is applied to the remaining linear system. Near libration points the net gravity is weak, so the cost of feedback linearization is reasonable.

- Sliding mode control (SMC) and model predictive control have also been used for formation reconfiguration near halo orbits\cite{capannoloModelPredictiveControl2023}.

## Formation Keeping, Stationkeeping, and Reconfiguration

- Configuration keeping: maintaining the preset relative geometry after deployment. Control forces are small but must act continuously. Performance metrics include relative baseline error, per-axis position error, and fuel consumption.

- Stationkeeping: broader, covering maintenance of the absolute orbit and relative configuration constraints. DRO formation stationkeeping must jointly trade off error sensitivity propagation, safety constraints, and navigation convergence time; see Ao Haiyue et al. 2024\cite{AoHaiYueYuanJuChiNiXingGuiDaoDeJinJuChiBianDuiGuiDaoBaoChiCeLue2024}.

- Reconfiguration: moving a deputy from one point in the formation to another. Safe transfer formations use analytically designed reference trajectories to ensure the deputy always maintains a safe distance from the chief during the transfer, with a simpler structure and stronger engineering practicality than optimal control.

- Ultra-close control: at scales below hundreds of meters, [plume impingement](/en/glossary/dynamics/perturbation-models/plume-impingement/) is a key constraint. Coulomb forces or micro-electric propulsion are candidate technologies.

## Peculiarities of Libration Point Formations

Libration point reference trajectories (halo, Lissajous, quasi-halo, NRHO) are themselves unstable or weakly stable. Relative motion among formation members is dominated by the same unstable Floquet mode, so the Hill-Clohessy-Wiltshire (HCW) equations in the two-body near-circular framework cannot be applied directly\cite{clohessy1960terminal,valladoFundamentalsAstrodynamicsApplications2022}; the full time-varying linearized dynamics of CR3BP must be used, namely the variational equations $\delta\dot{x}(t)=A(t)\delta x(t)$. Relevant discussions are found in Marchand and Howell 2005 and Scheeres et al. 2003\cite{scheeresStabilizingMotionRelative2003}.

Space interferometry missions such as the Terrestrial Planet Finder (TPF), Darwin, and MAXIM prompted a large body of libration point formation research. Gómez et al. in 2001 and 2002 simulated formation flying near $L_2$ for TPF\cite{gomezSimulationFormationFlight2001}. Gómez et al. in 2005 derived zero-relative-radial-acceleration cones suitable for controlled formations\cite{gomezZeroRelativeRadial2005}.

Triangular libration point formations: Catlin and McLaughlin derived analytic solutions for relative motion near the Earth-Moon $L_4$/$L_5$ points. The eigenfrequencies include long-period and short-period branches. Selecting initial conditions to filter out one branch yields purely long-period or purely short-period relative ellipses. The total amplitude error of the analytical approximation is within 3% of the maximum amplitude. Perturbation analysis indicates that solar point mass and solar radiation pressure have significant effects, while Earth oblateness is negligible in the Earth-Moon $L_4$ region.

## Cislunar Applications

- DRO close formation: Zhang Ruyue et al. in 2025 studied relative orbit determination with inter-satellite range and angle data for a 2:1 DRO chief-deputy close formation. When chief orbit accuracy is high, all three schemes achieve 10 m relative position accuracy and sub-millimeter-per-second velocity accuracy. When chief orbit accuracy is low, the range plus optical angle scheme improves relative position accuracy to 13 m and convergence time to minutes.

- Lunar navigation constellation formation phase: Tiandu-1 and Tiandu-2 communication and navigation technology test satellites flew in lunar-orbit formation, verifying inter-satellite link establishment.

- Libration point formations: Sun-Earth $L_2$ interferometry missions remain the most mature concept of multibody formation flying.

## Related Concepts

- [Relative Motion](/en/glossary/dynamics/relative-guidance-control/relative-motion/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [Distant Retrograde Orbit (DRO)](/en/glossary/programs/dro/)

- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)

- [Coupled Attitude-Orbit Dynamics](/en/glossary/dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics/)

- [Geometric Configuration Invariant](/en/glossary/dynamics/foundations/geometric-configuration-invariant/)

- [Formation Flight](/en/glossary/orbits/formation-flight/)

- [Plume Impingement](/en/glossary/dynamics/perturbation-models/plume-impingement/)
- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Clohessy-Wiltshire Equations](/en/glossary/dynamics/libration-point-orbits/hill-clohessy-wiltshire-equations/)
- [Mean Relative Orbital Elements](/en/glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/)
