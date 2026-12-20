---
title: Grid Division Method
description: A numerical evaluation method that discretizes the continuous three-dimensional cislunar space and lunar orbit corridors into a set of evaluation points in the Earth-Moon rotating frame to quantify constellation coverage and navigation geometric accuracy.
keywords: Grid Division Method, constellation coverage, navigation evaluation, geometric dilution of precision
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Grid Division Method
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/grid-division-method/
related:
  - ref: navigation/dilution-of-precision
    relation: related
---

# Grid Division Method

## Definition

The grid division method is a discretization analysis approach for comprehensive performance evaluation of cislunar navigation, communication, and situational awareness constellation architectures. In the Earth-Moon barycenter rotating frame or the lunar-centered inertial frame, the method systematically divides the vast continuous three-dimensional cislunar service space, lunar surface terrain regions, and belt-shaped transfer orbit corridors frequently traversed by spacecraft into a finite set of three-dimensional discrete evaluation grid points with specific topological spacing.

## Physical Mechanism and Engineering Value

Cislunar space spans hundreds of thousands of kilometers, and the gravitational environment of celestial bodies and spacecraft orbit configurations are extremely complex and diverse; directly integrating analytical coverage over the entire continuous space is mathematically infeasible. The grid division method establishes an accurate numerical quantification baseline:

1. Hierarchical variable-density grid construction: a macroscopic spherical or cylindrical coordinate grid is built with the Earth-Moon barycenter line and the mean Earth-Moon orbital distance as reference radii. High-density grid refinement is applied to the lunar surface, permanently shadowed polar regions, and key circumlunar orbit belts (such as low lunar orbit LLO and near-rectilinear halo orbit NRHO corridors), balancing computational efficiency and accuracy in critical regions.
2. Parallel multi-metric traversal evaluation: the visible multiplicity of constellation satellites at all discrete grid points at each time step, single- and quadruple-coverage delays, [geometric dilution of precision (GDOP, PDOP)](/en/glossary/navigation/dilution-of-precision/), and inter-satellite ranging link connectivity are mapped into high-concurrency tensors and accumulated statistically\cite{JinShouCongDiYueKongJianPingDongDianDaoHangXingZuoSheJiYuXingNengYanJiu2025}.
3. Driving constellation configuration optimization: by generating three-dimensional heat maps of spatial coverage performance and topology maps of coverage blind spots, the method provides a direct basis for optimizing the configuration parameters and onboard payload beam pointing of hybrid navigation and communication constellations in cislunar space (such as DRO+Halo+inclined circumlunar orbit composite constellations).

This method is a standardized foundational tool for space-based information network demonstration, coverage effectiveness assessment, and communication and navigation link simulation design in cislunar space.

## Related Concepts

- [Earth-Moon Barycenter Rotating Frame](/en/glossary/navigation/earth-moon-barycenter-rotating-frame/)
- [Cislunar Space Satellite Navigation System](/en/glossary/navigation/cislunar-space-satellite-navigation-system/)
- [Coverage Blind Spot](/en/glossary/navigation/coverage-blind-spot/)
- [Grid Search Method](/en/glossary/fundamentals/grid-search-method/)

## References

- Xu Ming, Dong Tianshu, Shen Xiaowei. Cislunar Space Astrodynamics and Applications. Tsinghua University Press, 2026.
- Wertz, J. R. Mission Geometry: Orbit and Constellation Design and Management. Microcosm Press, 2001.
