---
title: Plume Impingement
description: The force, thermal, and contamination interactions caused when the high-speed gas plume exhausted by a spacecraft engine strikes surfaces other than the plume source. Covers the structure of the plume flow field from continuum flow to free molecular flow, the mechanisms of the three effects, lunar surface plume dust, and constraint handling in rendezvous and docking, very close formation flying, and lunar landing.
keywords: plume impingement, Plume Impingement, plume contamination, plume contamination, plume-surface interaction, proximity operations, rendezvous and docking, landing dust, lunar dust, very close formation
aliases:
  - Plume Impingement
  - plume impingement
  - 羽流污染
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: Plume Impingement
  desc: Force, thermal, and contamination interactions where engine plumes strike nearby surfaces, a key constraint in rendezvous and docking, formation flying, and lunar landing.
  image: /logo.png
og:
  title: Plume Impingement Explained | Term Definition
  description: 'The force, thermal, and contamination interactions caused when the high-speed gas plume exhausted by a spacecraft engine strikes surfaces other than the plume source: plume flow field structure, lunar surface plume dust, and constraint handling in proximity missions.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Plume Impingement Explained | Term Definition
  description: Force, thermal, and contamination interactions where engine plumes strike nearby surfaces, a key constraint in proximity operations and lunar landing.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/plume-impingement/
related:
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
---

# Plume Impingement

## Definition

Plume impingement refers to the force, thermal, and contamination interactions that occur when the high-speed gas plume exhausted by a spacecraft propulsion system strikes surfaces other than the plume source. The impinged surface can be another spacecraft in the same mission (a rendezvous and docking target, a formation member), a celestial surface such as the lunar surface, or exposed components of the spacecraft itself such as solar arrays, radiator surfaces, and optical sensors. Plume impingement itself is not a propulsion performance issue but an environmental effect of the plume on nearby objects; in proximity operations it is listed alongside collision avoidance as a fundamental safety constraint.

## Plume Flow Field Structure

The gas at the engine nozzle exit expands outward at supersonic speed, and the plume passes successively through the core region, transition region, and free molecular flow region as the distance from the nozzle increases. The expansion angle of the plume far field is significantly larger than the nozzle expansion half-angle, so surfaces off the nozzle axis may still be hit; the assessment cannot consider only the nozzle's geometric pointing. Residual outgassing after a thruster pulse is turned off and the intermittent operation of attitude control thrusters also form plume sources.

## Three Effects

Force effect: plume gas deposits momentum on the impinged surface, producing additional pressure and shear stress. For close-range relative motion this is a perturbation acceleration; for attitude it is a perturbation torque. Propellants with a high hydrogen fraction (liquid hydrogen/liquid oxygen, hydrazines) have combustion products with low molecular weight and high exhaust velocity, so the momentum transferred per unit mass flow is larger and the force effect is more significant.

Thermal effect: plume gas convectively heats the impinged surface, and gas species also release chemical recombination heat when recombining on the surface, which may push the surface temperature beyond material limits or disrupt thermal control equilibrium.

Contamination effect: unreacted propellant and combustion product molecules condense on cold surfaces, forming a molecular contamination layer that degrades optical surface transmittance and solar array output power. Vacuum ultraviolet irradiation solidifies the contamination layer, and deposition is faster on low-temperature surfaces. Contamination is an cumulative effect, and long-duration missions need to manage it according to a surface contamination budget.

## Lunar Surface Plume Dust

When a lander engine plume strikes the lunar surface, it erodes and entrains lunar regolith particles, forming a dust plume ejected outward at high speed. Particle velocities can reach the order of kilometers per second, and some enter the lunar escape velocity regime and splash onto assets near the landing site. Wittal et al. made a dedicated analysis of this high-speed dust behavior\cite{wittalBehaviorHighvelocityDust2021}. After Apollo 12 landed near Surveyor 3, marks from plume-raised lunar dust strikes were recorded on the Surveyor 3 surface, an empirical precedent for lunar surface plume impingement. Plume–lunar-surface interaction has therefore become an independent engineering discipline in lunar landing and takeoff mission design; dust raised in lunar south pole landing zones constrains both the lander itself and neighboring assets.

## Constraint Handling in Proximity Missions

Rendezvous and docking: the plumes of the chaser's retro and attitude control engines directly impinge on the target spacecraft within the docking corridor. Trajectory optimization writes plume impingement and collision avoidance together as path constraints, for example using a composite state-triggered constraint that activates the plume restriction only after the chaser enters the docking corridor\cite{TrajectoryOptimizationSpacecraft}. Proximity operations in cislunar NRHO rendezvous and docking likewise require this assessment.

Very close formation flying: formations within a hundred meters rely on continuous small thrust for station keeping; plume contamination of neighboring members is the key reason chemical propulsion is unsuitable at this scale, and candidate alternatives are Coulomb formation flying and micro electric propulsion.

Lunar landing and takeoff: plume dust threatens the lander's optical sensors and moving mechanism surfaces, and also involves protecting existing assets and historical sites in the landing area.

## Distinction from Adjacent Concepts

Plume contamination is the contamination subset of the three effects of plume impingement, and the site's formation-flying entry uses the term in this narrow sense. Thrust error concerns deviations in the realization of thrust magnitude and direction, whereas plume impingement is the action of the plume on external surfaces; both are perturbation sources for proximity control, but their mechanisms differ. Regolith erosion and dust lifting are secondary processes excited by plume impingement acting on a celestial surface, shifting the object of discussion from the impinged surface to the ejected material itself.

## Related Concepts

- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)

- [Close-Range Rendezvous](/en/glossary/navigation/close-range-rendezvous/)

- [NRHO Rendezvous and Docking](/en/glossary/navigation/nrho-rendezvous-and-docking/)

- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)

- [Electric Propulsion (EP)](/en/glossary/fundamentals/ep/)
