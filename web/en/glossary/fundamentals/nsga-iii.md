---
title: Non-Dominated Sorting Genetic Algorithm III (NSGA-III)
description: A multi-objective evolutionary algorithm for three or more objectives. Building on the non-dominated sorting framework of NSGA-II, it replaces crowding distance with a set of reference points uniformly distributed in the normalized objective space, maintaining Pareto front spread through solution-reference-point association and niching. Cislunar constellation design uses it for coordinated optimization of mixed variables such as orbit family selection, satellite assignment, and payload class.
keywords: Non-Dominated Sorting Genetic Algorithm III, NSGA-III, non-dominated sorting genetic algorithm, multi-objective optimization, many-objective optimization, reference points, genetic algorithm, Pareto front, mixed-variable encoding, constellation optimization
author: 天疆说
date: 2026-10-23
lastUpdated: 2026-10-23
wechatShare:
  title: Non-Dominated Sorting Genetic Algorithm III (NSGA-III)
  desc: Using a reference-point mechanism instead of crowding distance to maintain Pareto front spread in spaces with three or more objectives.
  image: /logo.png
og:
  title: Non-Dominated Sorting Genetic Algorithm III (NSGA-III) Explained | Term Definition
  description: A multi-objective evolutionary algorithm for three or more objectives. Building on the non-dominated sorting framework of NSGA-II, it replaces crowding distance with a set of reference points uniformly distributed in the normalized objective space, maintaining Pareto front spread through solution-reference-point association and niching.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Non-Dominated Sorting Genetic Algorithm III (NSGA-III) Explained | Term Definition
  description: A multi-objective evolutionary algorithm for three or more objectives. Using a reference-point mechanism instead of crowding distance, it maintains Pareto front spread in the normalized objective space.
  image: /logo.png
permalink: /en/glossary/fundamentals/nsga-iii/
aliases:
  - NSGA-III
  - NSGA III
  - 参考点非支配排序遗传算法
  - 基于参考点的非支配排序遗传算法
related:
  - ref: fundamentals/nsga-ii
    relation: related
  - ref: dynamics/foundations/v-tof-pareto-front
    relation: related
  - ref: fundamentals/hidden-genes-genetic-algorithm
    relation: related
---

# Non-Dominated Sorting Genetic Algorithm III (NSGA-III)

## Definition

The Non-Dominated Sorting Genetic Algorithm III is a multi-objective evolutionary algorithm proposed by Deb and Jain in 2014 for optimization problems with three or more objectives. It retains the non-dominated sorting framework of NSGA-II, replaces the crowding distance that maintains diversity, and instead uses a set of reference points uniformly distributed in the normalized objective space \cite{debEvolutionaryManyObjectiveOptimization2014}. Each solution is associated with a reference line; selection preferentially fills regions of reference points not yet represented, so population distribution is governed by reference-point coverage rather than by local density of solutions in objective space.

## Differences from NSGA-II

NSGA-II uses crowding distance to keep the front uniform. As the number of objectives grows, the proportion of mutually non-dominated solutions in the population rises rapidly, non-dominated layers lose their filtering role, and crowding distance struggles to capture neighbor relations in high-dimensional space, so front coverage degrades accordingly. NSGA-III replaces this step with reference points plus niching: reference points are systematically generated on the unit hyperplane according to the number of objectives, and selection fills slots according to the number of individuals already associated with each reference point, so the front remains uniformly sampled as the number of objectives rises \cite{debEvolutionaryManyObjectiveOptimization2014}.

## Algorithm Procedure

Each generation performs the following steps in sequence on the population after merging parents and offspring.

### Non-dominated Sorting

Stratify the merged population by Pareto dominance to obtain $\mathcal{F}_1, \mathcal{F}_2, \dots$. Accept entire layers until the population size is filled; the remaining slots are selected from the critical layer by the niching rule.

### Objective Normalization

For each objective, take the current population minimum as the ideal point $z^{\min}$, use the achievement scalarizing function under a given weight vector to find the extreme points in each objective direction, determine the intercept $a_i$ of the hyperplane from the extreme points, and then map objective values into normalized space according to

$$
f'_i(\mathbf{x}) = \frac{f_i(\mathbf{x}) - z_i^{\min}}{a_i - z_i^{\min}}
$$

Normalization puts objectives with different dimensions (for example cost and orbit determination error) on the same scale for comparison and is also a prerequisite for the association step.

### Reference Point Generation and Individual Association

Reference points are generated on the unit hyperplane using the systematic method of Das and Dennis; the number of objectives $M$ and the number of divisions $p$ per dimension determine the total number of reference points $H = \binom{M+p-1}{p}$ \cite{debEvolutionaryManyObjectiveOptimization2014}. After normalization, compute the perpendicular distance from each solution to each reference line, associate the solution with the nearest reference point, and count the number of individuals already associated with each reference point.

### Niching

When selecting individuals from the critical layer, prefer solutions corresponding to the reference point with the fewest associated individuals; when multiple candidates exist under the same reference point, take the one with the smallest perpendicular distance. This step changes the selection pressure from a single density metric to reference-point coverage and is the key to NSGA-III maintaining spread in high-dimensional objective space.

### Genetic Operators

Crossover and mutation follow the simulated binary crossover and polynomial mutation of NSGA-II. The algorithm itself does not restrict variable types; integer or categorical variables require separate handling in encoding and operators.

## Mixed-Variable Encoding

Engineering problems often contain continuous, integer, and categorical variables at the same time. The approach of Chen et al. 2026 in cislunar constellation design serves as an example. The decision variables are written as a five-component mixed vector: total number of satellites, set of orbit families, number of satellites assigned to each family, in-family phase, and payload class. The population is initialized with mixed encoding; continuous phases use simulated binary crossover and polynomial mutation, integer assignments use discrete mutation plus total-number constraint repair, and categorical orbit families use categorical resampling plus feasibility filtering \cite{chen2026constellationOptimization}. These operators are application-layer extensions; the original NSGA-III paper discusses only real-valued encoding.

## Applications in Cislunar Space

Chen et al. 2026 use NSGA-III to solve the multi-objective optimization problem of a cislunar space situational awareness constellation. The objectives are system proxy cost and 95th-percentile robust orbit determination error; constraints include an orbit determination error upper bound, a cost upper bound, and a continuous coverage time lower bound; decision variables cover total number of satellites, orbit families, assignments per family, phase, and payload class; the population size is 96 and the algorithm runs for 40 generations \cite{chen2026constellationOptimization}.

This paper has only two objectives, and the authors state in the text that dominance-based sorting is sufficient in the two-objective case; NSGA-III is adopted to leave room for subsequent work that explicitly treats mission continuity and payload burden as objectives, and they do not claim superiority over simpler methods for two objectives. When citing this case, it should be treated as an application of the method in cislunar space, not as performance evidence in a many-objective setting.

## Applicability and Limitations

- The advantage appears for problems with three or more objectives. Two-objective problems can be handled by NSGA-II or dominance sorting with crowding distance; introducing reference points only adds implementation and parameter cost.
- The total number of reference points grows combinatorially with the number of objectives. When the number of objectives is very high, the number of reference points grows quickly and the computational cost of association and selection rises accordingly.
- Normalization depends on extreme points. When scales differ greatly among objectives or extreme-point estimates are unstable, normalization results affect niching decisions; in practice fixed objective lower and upper bounds are often used alongside.

## Related Concepts

- [Non-Dominated Sorting Genetic Algorithm II (NSGA-II)](/en/glossary/fundamentals/nsga-ii/)
- [ΔV-TOF Pareto Front](/en/glossary/dynamics/foundations/v-tof-pareto-front/)
- [Hidden-Genes Genetic Algorithm](/en/glossary/fundamentals/hidden-genes-genetic-algorithm/)
