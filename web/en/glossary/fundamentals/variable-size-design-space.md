---
title: Variable-Size Design Space (VSDS)
description: A class of optimization problems in which discrete decision variables change the number and type of continuous variables and constraints, so the search space dimension varies during optimization. Covers the definition, two sources of variable size, solution difficulties, variable-length chromosomes and Bayesian optimization approaches, cislunar situational awareness architecture use cases, and scale boundaries.
keywords: variable-size design space, Variable-Size Design Space, VSDS, variable-size design space problem, variable-size decision vector, mixed-variable optimization, mixed-integer optimization, hidden genes, hidden-genes genetic algorithm, cislunar space situational awareness, architecture optimization, multistage launch vehicle
aliases:
  - Variable-Size Design Space
  - Variable-size design space
  - VSDS
  - variable-size design space problem
  - variable-size design space optimization
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: Variable-Size Design Space (VSDS)
  desc: A class of optimization problems in which discrete choices change the number of continuous variables, and its use case in cislunar architecture design.
  image: /logo.png
og:
  title: Variable-Size Design Space (VSDS) Explained | Term Definition
  description: A class of optimization problems in which the decision vector length is determined by discrete decision variables. Covers the definition, solution difficulties, variable-length chromosomes and Bayesian optimization approaches, and cislunar situational awareness architecture design use cases.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Variable-Size Design Space (VSDS) Explained | Term Definition
  description: A class of optimization problems in which search space dimension varies with discrete choices, the target of hidden-genes genetic algorithms and Bayesian optimization.
  image: /logo.png
permalink: /en/glossary/fundamentals/variable-size-design-space/
related:
  - ref: fundamentals/hidden-genes-genetic-algorithm
    relation: related
  - ref: fundamentals/nsga-ii
    relation: related
---

# Variable-Size Design Space (VSDS)

## Definition

A variable-size design space refers to a class of optimization problems in which the effective length of the decision vector is itself determined by discrete decision variables. When continuous and discrete variables appear together, if the values of the discrete variables change the number and type of continuous variables participating in evaluation, as well as the number and type of constraints, then the search space dimension is not constant but varies with discrete choices during optimization \cite{pelamatti2021bayesian}. In fixed-size mixed-variable problems the decision vector length is fixed. A variable-size design space adds another layer of coupling beyond that: the variable set itself becomes a design object.

Visonneau et al. give an engineering formulation of the same property: the values of discrete variables directly affect the number of continuous variables, thus forming a variable-size design space problem \cite{visonneau2023optimizing}.

## Where Variable Size Comes From

Multistage launch vehicle conceptual design is a typical example. The number of stages is a discrete choice, and each stage activates a set of continuous variables, including stage masses, thrust, and structural parameters. Changing the number of stages changes both the active variables and the corresponding set of subproblems. The example of Pelamatti et al. splits such a problem into six subproblems, with the selection of subproblems determined by architecture decisions \cite{pelamatti2021bayesian}.

Architecture design of multi-spacecraft systems is another example. Each spacecraft occupies several continuous variables, and orbit family allocation is a discrete variable that determines how many spacecraft are in the architecture, so the total number of continuous variables varies accordingly \cite{visonneau2023optimizing}.

## Solution Difficulties

The number of enumerated combinations of discrete allocations grows rapidly with problem size. Solutions under different topologies are usually disconnected, so gradient-based methods and traditional evolutionary algorithms with fixed-length chromosomes struggle to search such design spaces directly \cite{visonneau2023optimizing}.

Nested optimization separates the outer topology from the inner parameters. Every time the outer layer switches to another topology, the inner optimization must be rerun, so computation accumulates with the number of topologies.

Surrogate models and machine learning methods also face variable input dimensions: the same model must handle data from subspaces of different dimensions, and conventional regression and Gaussian processes cannot be applied directly \cite{pelamatti2021bayesian}.

## Solution Approaches

Variable-length chromosomes and hidden genes. The chromosome is fixed at the maximum length, and each gene carries a tag bit indicating whether the gene is active or hidden. Hidden genes do not participate in objective function evaluation, so the number of effective design variables changes with discrete choices. This approach originates from multi-gravity-assist sequence optimization and system architecture optimization, with the hidden-genes genetic algorithm as a representative \cite{visonneau2023optimizing}. In multi-objective settings, crossover and mutation of the tag bits are performed separately from crossover and mutation of the genes, and non-dominated sorting is applied on the outer layer.

Variable-size extension of Bayesian optimization. One line creates a Gaussian process for each variable-size function, with kernels defined between samples of different dimensions so the model can use data from different subspaces. Another line partitions into subproblems by discrete values, allocates computational budget among subproblems, and compares the optimal solutions of each subproblem \cite{pelamatti2021bayesian}.

## Application in Cislunar Space

Multi-spacecraft cislunar situational awareness architecture design is a direct use case of variable-size design spaces in cislunar space. There are two types of design variables: the number of spacecraft allocated to each of five orbit families, and the orbital period and initial phase angle of each spacecraft. Orbit family allocation is a discrete variable, and the total spacecraft count is the sum of the allocation numbers over the five orbit families. The hidden-genes algorithm carries the variable-size design vector in a fixed-length chromosome. The maximum chromosome length in the paper is 30, and the largest architecture scale considered is 15 spacecraft; the arrangement of allocation numbers in the chromosome is not given in the paper. Optimization simultaneously pursues three objectives: maximum observation coverage, minimum sum of orbit stability indices, and minimum number of spacecraft. The result gives the Pareto front of the three \cite{visonneau2023optimizing}.

The method also has a scale boundary: metaheuristics degrade in performance when there are too many decision variables, and the same framework is not suitable for mega-constellations composed of thousands of satellites \cite{visonneau2023optimizing}.

## Distinction from Adjacent Concepts

A variable-size design space is a problem class, while the hidden-genes genetic algorithm is one algorithm for handling it. The same problem class can also be handled by Bayesian optimization or decomposition methods; the two are not synonyms.

The non-dominated sorting genetic algorithm II uses fixed-length chromosomes, while the hidden-genes genetic algorithm adds a tag-bit mechanism to its crossover, mutation, and selection framework to carry a variable-size design space.

Dimensionality reduction reduces the effective dimension within a fixed variable set. In a variable-size design space the dimension is determined by discrete choices; dimensionality reduction handles redundancy within the same set, while a variable-size design space handles increases and decreases of the set itself.

## Related Concepts

- [Hidden-Genes Genetic Algorithm](/en/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [Non-dominated Sorting Genetic Algorithm II (NSGA-II)](/en/glossary/fundamentals/nsga-ii/)
- [Global Search](/en/glossary/fundamentals/global-search/)
- [Dimensionality Reduction](/en/glossary/fundamentals/dimensionality-reduction/)
