---
title: In-Situ Resource Utilization (ISRU)
description: Collecting and processing local materials in place at exploration targets such as the Moon, replacing Earth-resupplied propellant, life-support consumables, and structural materials with local production—the foundation of long-duration presence and the cislunar economy.
keywords: in-situ resource utilization, ISRU, In-Situ Resource Utilization, local resource utilization, lunar water ice, lunar regolith oxygen production, in-situ propellant, lunar economy, cislunar space
aliases:
  - ISRU
  - ISRU (In-Situ Resource Utilization)
  - In-Situ Resource Utilization
  - In Situ Resource Utilization
  - 就地资源利用
author: 天疆说
date: 2026-11-21
lastUpdated: 2026-11-21
wechatShare:
  title: In-Situ Resource Utilization (ISRU)
  desc: The engineering system and mission value of using lunar surface resources instead of Earth resupply.
  image: /logo.png
og:
  title: In-Situ Resource Utilization (ISRU) Explained | Term Definition
  description: Collecting and processing local materials in place at the Moon and other exploration targets to replace propellant, life-support supplies, and structural materials delivered from Earth.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: In-Situ Resource Utilization (ISRU) Explained | Term Definition
  description: Collecting and processing local materials in place at the Moon and other exploration targets to replace propellant, life-support supplies, and structural materials delivered from Earth.
  image: /logo.png
permalink: /en/glossary/other/isru/
related:
  - ref: programs/lunar-gateway
    relation: related
  - ref: programs/dro
    relation: related
  - ref: programs/lunar-ascent-element
    relation: related
---

# In-Situ Resource Utilization (ISRU)

## Definition

In-Situ Resource Utilization (ISRU) refers to mining, processing, storing, and using local materials in place at an exploration target body, replacing propellant, life-support consumables, and structural materials that would otherwise need to be launched from Earth with local production\cite{carrioConceptLunarElectromagnetic2025}. In the cislunar context, the resources mined are water ice, lunar regolith, and lunar rock on the lunar surface, from which oxygen and metals are extracted; the products are used for propellant resupply, life support, radiation shielding, and facility construction. Its difference from Earth resupply is not only transported mass: the driving mode of the supply chain also shifts from launch windows to local production pace.

## Resource Types and Processing Chains

Candidate lunar in-situ resources fall into four categories by occurrence form and extraction difficulty. Processing chains typically begin with mining, heating, or chemical decomposition and end with propellant or finished materials.

1. Water ice: water ice is preserved in cold traps of permanently shadowed regions in the lunar polar regions. During mining, ice-bearing regolith is heated to sublimate water, which is condensed, collected, and electrolyzed into hydrogen and oxygen as cryogenic propellant and a life-support gas source\cite{thomasSituPropellantAlternatives2023}. This is currently the most thoroughly demonstrated in-situ propellant production route, and its products directly correspond to the liquid oxygen/liquid hydrogen propellant combination.
2. Oxygen-bearing minerals: ilmenite in lunar regolith and rock can react with hydrogen through reduction to produce water and metallic iron, and the water is then electrolyzed to obtain oxygen\cite{steinertLocationdependentFlightCost2024}. Molten oxide electrolysis can also be applied directly to regolith to release oxygen as an anode product while producing metals such as iron, titanium, and aluminum. This route does not depend on the presence of water ice and is suitable for low- and mid-latitude landing sites.
3. Metals and construction materials: the metal products of the above metallurgical processes can be used for structural parts, tools, and conductive components. Regolith can be sintered or additively manufactured into bricks, shielding layers, and road pavements for landing sites, radiation shielding, and habitat construction.
4. Volatiles: regolith also contains volatiles such as ammonia, carbon dioxide, and methane, which can serve as feedstocks for life-support systems and carbon sources for chemical synthesis\cite{thomasSituPropellantAlternatives2023}.

## Mission Value

The value of in-situ resource utilization comes from replacing the mass chain. Propellant launched from Earth consumes launch capacity several times its own mass before reaching the point of use; local production converts this continuous resupply into a one-time investment in mining and processing equipment, and the larger the mission scale and the longer the stay, the more pronounced the benefit\cite{gallbrechtMoonEffectivePropellant2024}.

In mission architecture, in-situ products can plug directly into existing cislunar nodes. The Lunar Gateway operates in a near-rectilinear halo orbit; it is a transfer station to and from the lunar surface and a candidate node for in-situ propellant refueling\cite{miyajimaLogisticsModelingSimulation2021}. Distant retrograde orbit service stations perform similar storage and transfer functions, and both compress the transport distance of products to the short-range leg of the Earth-Moon system.

Siting of ISRU facilities is constrained by both resource grade and transport cost. The flight cost of delivering products from different lunar surface locations to an orbital fuel depot differs significantly, so site evaluation must compare resource abundance, illumination conditions, and flight cost within a single framework\cite{steinertLocationdependentFlightCost2024}. Uncrewed operation is another design requirement: mining, processing, and storage must have autonomous operation and fault-handling capabilities to free personnel from long-duration presence\cite{spolzinoAutonomousISRUSystem2023}.

## Engineering Constraints

Resource extraction and processing are energy-intensive processes, and the exergy efficiency of the entire chain from extraction to storage determines whether a scheme can be energetically self-sustaining\cite{gallbrechtMoonEffectivePropellant2024}. Lunar night lasts about 14 Earth days and permanently shadowed regions receive no sunlight, so energy concepts typically use photovoltaics with energy storage at small scale and introduce nuclear power at larger scale.

The launch mass of the equipment itself sets the break-even point. The throughput, lifetime, and reliability of processing equipment must be such that cumulative product mass exceeds the launch mass of equipment and spares for net benefit to be positive. The abrasiveness of lunar regolith and the vacuum and low-temperature environment impose additional requirements on seals and moving parts; ground verification is usually performed first with lunar regolith simulant in a thermal vacuum chamber.

## Related Concepts

- [Lunar Gateway](/en/glossary/programs/lunar-gateway/)
- [Distant Retrograde Orbit Service Station](/en/glossary/programs/dro/)
- [Lunar Ascent Element (LAE)](/en/glossary/programs/lunar-ascent-element/)

## References

- Carrio L, Barr J, Lillard A, et al. Concept for a Lunar Electromagnetic Launch System Architecture. 2025 IEEE Aerospace Conference, Big Sky, 2025.
- Gallbrecht M M, Cervone A, Vincent-Bonnieu S. The Moon as an Effective Propellant Source: A Comprehensive Exergy Analysis from Extraction to Depot. Acta Astronautica, 2024, 218: 307-313.
- Miyajima H. Logistics Modeling and Simulation for Lunar and Mars Mission Architecture Analysis. International Conference on Environmental Systems, Reston, 2021.
- Spolzino R J. Autonomous ISRU System Architecture to Support Lunar Operations and Beyond. Master's thesis, University of Houston, 2023.
- Steinert S J, Zabel P, Quantius D. Location-Dependent Flight Cost Difference from the Lunar Surface to an Orbital Fuel Depot and Its Influence in Situ Resource Utilisation Location Selection. Frontiers in Space Technologies, 2024, 5: 1-12.
- Thomas D N, L. In Situ Propellant Alternatives for a Lunar Ascent/Descent Vehicle. Journal of Spacecraft and Rockets, 2023, 60(5): 1505-1516.
