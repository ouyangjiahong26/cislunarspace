---
title: Low Earth Orbit (LEO)
description: A detailed explanation of the definition, altitude range, dynamical characteristics of low Earth orbit and its role as a parking orbit in cislunar transfer missions
keywords: low Earth orbit, LEO, Low Earth Orbit, parking orbit, near-Earth orbit, cislunar transfer, space launch
author: 天疆说
date: 2026-04-29
lastUpdated: 2026-11-12
wechatShare:
  title: Low Earth Orbit (LEO)
  desc: One-stop learning of cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Low Earth Orbit (LEO) Explained | Term Definition
  description: A detailed explanation of the definition and altitude range of low Earth orbit and its role in cislunar transfer missions
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Low Earth Orbit (LEO) Explained | Term Definition
  description: A detailed explanation of the definition and altitude range of low Earth orbit and its role in cislunar transfer missions
  image: /logo.png
permalink: /en/glossary/other/leo/
related:
  - ref: other/geo
    relation: related
  - ref: other/meo
    relation: related
  - ref: other/heo
    relation: related
---

# Low Earth Orbit (LEO)

## Definition

Low Earth Orbit (LEO) refers to Earth orbits at altitudes between 200 km and 2000 km above Earth's surface. LEO is the most commonly used orbit type in human spaceflight; the vast majority of crewed spacecraft, Earth observation satellites, and space stations operate in LEO.

The orbital period of LEO is about 90–120 minutes, depending on the specific altitude\cite{Vallado2013}. For example, the International Space Station (ISS) operates in a near-circular orbit at about 400 km altitude with an orbital period of about 92 minutes. The LEO orbital velocity is about $v \approx 7.7 \text{ km/s}$ (at 400 km altitude).

## Core Elements

### Orbital Mechanics Parameters

Key mechanical parameters of LEO orbits can be calculated from Kepler's laws. For a circular orbit of radius $r$, the orbital velocity is:

$$v = \sqrt{\frac{\mu_E}{r}}$$

where $\mu_E = 3.986 \times 10^{5} \text{ km}^3/\text{s}^2$ is Earth's gravitational parameter. The characteristic velocity $\Delta v$ requirement for LEO is relatively low, making it the most economical orbit for launching from the ground into space.

### LEO as a Parking Orbit

In cislunar transfer missions, LEO usually serves as the spacecraft's parking orbit. The spacecraft is first launched into LEO by a launch vehicle, and then a cislunar transfer impulse is applied at a suitable phase and time to enter the cislunar transfer orbit.

This mission architecture of parking in LEO before cislunar transfer has the following advantages:

1. Mission flexibility: the spacecraft can wait in LEO for the best launch window without being tightly constrained by ground launch windows.
2. System verification: during the LEO parking phase, all spacecraft systems can be thoroughly checked, and the deep-space transfer is executed only after normal status is confirmed.
3. Orbital assembly: large missions can perform on-orbit assembly and resupply in LEO, reducing the mass constraints of a single launch.

### LEO De-orbit Impulse in Cislunar Transfer

A cislunar transfer departing from LEO usually requires a de-orbit impulse $\Delta v_1$. For a direct transfer to the vicinity of the Moon, the impulse magnitude depends on the transfer orbit design. In powered lunar flyby (PLF) transfer schemes, the LEO de-orbit impulse is the first impulse of the three-impulse transfer, and its magnitude directly affects the shape of the subsequent transfer orbit and the state on arrival near the Moon\cite{WeiZanDiYueYuanJuChiNiXingGuiDaoZuYueQiuJieLiZhuanYiRuGuiYanJiu2026}.

As a typical value, the $\Delta v_1$ required for a direct transfer from a 200 km altitude LEO to the vicinity of the Moon is about 3.1–3.2 km/s, slightly lower than the theoretical value required for a Hohmann transfer. By optimizing the transfer orbit design (for example, choosing a suitable C3 energy), a trade-off can be made between $\Delta v_1$ and subsequent impulses.

### Atmospheric Drag and Orbit Decay

The main perturbation for LEO is atmospheric drag. Although atmospheric density is extremely low above 400 km, long-operating spacecraft still require periodic orbit maintenance. The orbit decay rate due to atmospheric drag is closely related to the spacecraft's ballistic coefficient ($\beta = m/C_D A$) and atmospheric density.

## Application Value

LEO is not only the starting point of space activities but also a key node of cislunar infrastructure:

- Space stations: the Chinese Space Station (Tiangong) and the International Space Station both operate in LEO, providing platforms for long-duration crewed spaceflight.
- Satellite constellations: large communication constellations such as Starlink and OneWeb are deployed in LEO, providing global internet services.
- Cislunar transportation hub: in the future LEO is expected to develop into a transportation hub of cislunar space, undertaking on-orbit refueling and cargo transfer.

## Related Concepts

- Cislunar Space
- Parking Orbit
- Transfer Orbit
- Powered Lunar Flyby (PLF)
- [Geostationary Orbit (GEO)](/en/glossary/other/geo/)
- [Medium Earth Orbit (MEO)](/en/glossary/other/meo/)
- [High Earth Orbit (HEO)](/en/glossary/other/heo/)

## References

- Wertz J R, Everett D F, Puschell J J, Space Mission Engineering: The New SMAD, Microcosm Press, 2011.
