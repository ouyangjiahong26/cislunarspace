---
title: Non-Dominated Sorting Genetic Algorithm II (NSGA-II)
description: A multi-objective evolutionary algorithm proposed by Deb et al. in 2002. It stratifies the population by fast non-dominated sorting, maintains the spread of solutions within each layer by crowding distance, merges parents and offspring, and selects by layer and crowding distance, producing a relatively uniform non-dominated solution set in a single run. Cislunar situational awareness architecture design uses it to solve observation architecture configurations.
keywords: Non-Dominated Sorting Genetic Algorithm II, NSGA-II, NSGA II, non-dominated sorting genetic algorithm II, non-dominated sorting genetic algorithm, multi-objective optimization, genetic algorithm, evolutionary algorithm, Pareto front, crowding distance, non-dominated sorting, elitism, cislunar space, situational awareness
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-02
wechatShare:
  title: Non-Dominated Sorting Genetic Algorithm II (NSGA-II)
  desc: Maintaining multi-objective Pareto front spread with non-dominated sorting and crowding distance.
  image: /logo.png
og:
  title: Non-Dominated Sorting Genetic Algorithm II (NSGA-II) Explained | Term Definition
  description: A multi-objective evolutionary algorithm proposed by Deb et al. in 2002. It stratifies the population by fast non-dominated sorting, maintains the spread of solutions within each layer by crowding distance, merges parents and offspring, and selects by layer and crowding distance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Non-Dominated Sorting Genetic Algorithm II (NSGA-II) Explained | Term Definition
  description: Maintaining multi-objective front convergence and spread with fast non-dominated sorting and crowding distance.
  image: /logo.png
permalink: /en/glossary/fundamentals/nsga-ii/
aliases:
  - NSGA-II
  - NSGA II
  - NSGA2
  - 非劣排序遗传算法II
  - 非劣排序遗传算法
  - 非支配排序遗传算法II
  - Non-Dominated Sorting Genetic Algorithm II
related:
  - ref: fundamentals/nsga-iii
    relation: related
  - ref: dynamics/foundations/v-tof-pareto-front
    relation: related
  - ref: fundamentals/hidden-genes-genetic-algorithm
    relation: related
  - ref: fundamentals/variable-size-design-space
    relation: related
---

# Non-Dominated Sorting Genetic Algorithm II (NSGA-II)

## Definition

The Non-dominated Sorting Genetic Algorithm II (NSGA-II) is a multi-objective evolutionary algorithm proposed by Deb et al. in 2002. It stratifies the population by dominance relations using fast non-dominated sorting, measures the density of solutions within the same layer by crowding distance, then merges parents and offspring and selects by layer and crowding distance, producing a set of relatively evenly distributed non-dominated solutions in a single run \cite{debFastElitistMultiobjective2002}. Compared with naive pairwise-comparison sorting, the sorting complexity is reduced from $O(MN^3)$ to $O(MN^2)$, and crowding distance replaces the sharing function that requires manually specified scales \cite{debFastElitistMultiobjective2002}.

## Algorithm Principles

### Non-dominated Sorting

For a population of size $N$, non-dominated solutions are peeled off layer by layer according to Pareto dominance.

1. Find the solutions not dominated by any other solution in the population; they form the first layer $\mathcal{F}_1$
2. Remove the first layer from the population and repeat the previous step on the remaining solutions to obtain the second layer
3. Repeat until all solutions have been assigned a layer

A smaller layer number is better. Solutions within the same layer do not dominate each other and are further distinguished by crowding distance. Fast non-dominated sorting records, for each solution, the set of solutions it dominates and the number of solutions dominating it, completing stratification in one scan with complexity $O(MN^2)$, where $M$ is the number of objectives \cite{debFastElitistMultiobjective2002}.

### Crowding Distance

To spread solutions in the same layer along the front, NSGA-II computes a crowding distance for each solution. Sort the solutions in the layer by the $m$-th objective, take the difference of objective values of the two solutions adjacent to the given solution, normalize by the range of that objective within the layer, and sum over objectives:

$$
d_i = \sum_{m=1}^{M} \frac{f_m^{i+1} - f_m^{i-1}}{f_m^{\max} - f_m^{\min}}
$$

where $f_m^{i+1}$ and $f_m^{i-1}$ are the objective values of the two solutions adjacent to the given solution after sorting by objective $m$. The two boundary solutions with the minimum and maximum values on each objective are assigned infinite crowding distance, preventing front endpoints from being eliminated. A larger distance means the solution is farther from its neighbors.

### Selection Mechanism

There are $N$ parents and $N$ offspring; they are merged into $2N$ candidates, and the next generation is selected by the following rules.

1. Accept entire layers in increasing order of layer number until a layer does not fit; this layer is called the critical layer
2. Within the critical layer, take solutions in decreasing order of crowding distance until the remaining slots are filled

Layer number provides convergence pressure and crowding distance provides distribution pressure; together they form a partial order requiring no extra parameters. Parents are selected on this partial order by binary tournament, and parent participation in the merge also guarantees that elites are not lost.

### Genetic Operators

The original paper uses real-valued encoding, with simulated binary crossover and polynomial mutation. Constraint handling uses the constrained dominance principle: feasible solutions are preferred over infeasible ones, and when comparing two infeasible solutions the one with smaller total constraint violation is preferred, so no penalty function parameter is needed. When decision variables include integer or categorical variables, encoding and operators must be designed separately at the application layer.

## Relationship with NSGA-III

NSGA-III retains the fast non-dominated sorting and parent-offspring merging framework of this article, replacing crowding distance with a set of reference points uniformly distributed in the normalized objective space, so that selection from the critical layer is governed by reference-point coverage \cite{debEvolutionaryManyObjectiveOptimization2014}. NSGA-II is sufficient when the number of objectives is two or three. As the number of objectives continues to rise, the proportion of mutually non-dominated solutions in the population grows rapidly, non-dominated layers lose their filtering role, and crowding distance also struggles to capture neighbor relations in high-dimensional space; then the reference-point mechanism of NSGA-III becomes necessary.

## Applicability and Limitations

- Performs best with two or three objectives, which is also its most common use case.
- A single run yields an approximation of the entire front, suitable for understanding the trade-off range in early concept phases. The final point selection on the front still requires human judgment combined with engineering constraints.
- The original paper discusses only real-valued encoding. Mixed-variable problems require custom encoding and operators; see extensions such as the Hidden-Genes Genetic Algorithm.
- Population size determines front coverage density; as the number of objectives rises, the population size needed to maintain equivalent coverage grows quickly.

## Application in Cislunar Space Situational Awareness Architecture Design

Klonowski et al. use multi-objective evolutionary algorithms to search for observation architectures for cislunar space situational awareness. A 2023 conference paper uses NSGA-II to solve the architecture design problem under cooperative agents \cite{klonowski2023robust}. A 2024 journal paper targets collaborative agents, takes the detectability of the architecture with respect to the agent and the total velocity increment required by the agent as objectives, and uses clustering to group architectures explored during optimization, making it easier to see how observers cooperate \cite{klonowskiCislunarSpaceDomain2024}.

## Related Concepts

- [Non-Dominated Sorting Genetic Algorithm III (NSGA-III)](/en/glossary/fundamentals/nsga-iii/)
- [ΔV-TOF Pareto Front](/en/glossary/dynamics/foundations/v-tof-pareto-front/)
- [Hidden-Genes Genetic Algorithm](/en/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
