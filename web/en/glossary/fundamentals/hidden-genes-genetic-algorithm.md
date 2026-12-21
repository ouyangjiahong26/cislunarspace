---
title: Hidden-Genes Genetic Algorithm
description: A multi-objective optimization algorithm developed by Visonneau et al. for cislunar situation awareness system architecture design. By introducing a hidden-gene mechanism into chromosomes, it allows orbit-family diversity (such as Halo and L1/L2 orbits) and phase coordination, generating Pareto-optimal solutions with a limiting apparent magnitude reduction exceeding 50%.
keywords: hidden-genes genetic algorithm, Hidden-Genes Genetic Algorithm, reference frames, coordinate transformations, fundamentals
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Hidden-Genes Genetic Algorithm
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Hidden-Genes Genetic Algorithm Explained | Term Definition
  description: A multi-objective optimization algorithm developed by Visonneau et al. for cislunar situation awareness system architecture design. By introducing a hidden-gene mechanism into chromosomes, it allows orbit-family diversity (such as Halo and L1/L2 orbits) and phase coordination, generating Pareto-optimal solutions with a limiting apparent magnitude reduction exceeding 50%.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hidden-Genes Genetic Algorithm Explained | Term Definition
  description: A multi-objective optimization algorithm developed by Visonneau et al. for cislunar situation awareness system architecture design. By introducing a hidden-gene mechanism into chromosomes, it allows orbit-family diversity (such as Halo and L1/L2 orbits) and phase coordination, generating Pareto-optimal solutions with a limiting apparent magnitude reduction exceeding 50%.
  image: /logo.png
permalink: /en/glossary/fundamentals/hidden-genes-genetic-algorithm/
---

# Hidden-Genes Genetic Algorithm

## Definition

The hidden-genes genetic algorithm is a multi-objective optimization algorithm that handles variable-size design spaces: every gene carries a hidden flag, and genes flagged as hidden stay in the chromosome but are not expressed, so a fixed-length chromosome can encode architectures with different numbers of spacecraft and different orbit types. Visonneau et al. used it to optimize multi-spacecraft architectures for cislunar space domain awareness, producing Pareto-optimal solutions with a reported reduction of the limiting magnitude by more than 50% \cite{visonneau2023optimizing,SunCongDiYueKongJianTaiShiGanZhiJiShuYanJiuXianZhuangYuFaZhan2025a}.

## Physical Mechanism and Engineering Value

A standard genetic algorithm requires a fixed chromosome length, so size parameters such as the number of spacecraft and the orbit type of each spacecraft must be fixed before optimization, and comparing different sizes means running the optimization several times. The hidden-genes genetic algorithm attaches a hidden flag with value 0 or 1 to every gene, and the flags themselves evolve: selection, crossover, and mutation still act on equal-length chromosomes, but the fitness evaluation uses only the genes that are not hidden, and a hidden gene can be reactivated by a later mutation, so the search jumps between subspaces of different size and one run covers the whole variable-size design space. Cislunar space domain awareness constellation design is exactly this kind of problem: whether the observers sit on Halo or L1/L2 libration-point orbits or on distant retrograde orbits, how many there are, and how their phases are coordinated all change the visibility of and detection brightness toward cislunar objects. Encoding architecture variables together with orbit parameters cuts down repeated runs and presents the trade-off between fewer satellites with higher performance and more satellites with better coverage on the Pareto front.

## Related Concepts

- [Multiple Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Continuous Low Thrust](/en/glossary/fundamentals/ep/)
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- Two-Way Link
- Inertial Coordinate System
- [Non-Dominated Sorting Genetic Algorithm II (NSGA-II)](/en/glossary/fundamentals/nsga-ii/)
- [Non-Dominated Sorting Genetic Algorithm III (NSGA-III)](/en/glossary/fundamentals/nsga-iii/)
- [Cislunar Domain Awareness (CDA)](/en/glossary/observation/cda/)
- [Space Domain Awareness (SDA)](/en/glossary/observation/space-domain-awareness/)
