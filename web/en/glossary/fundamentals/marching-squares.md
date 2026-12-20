---
title: Marching Squares
description: A numerical geometry algorithm for extracting contour lines from a two-dimensional scalar grid at a given threshold. It inspects each cell to determine whether its four corners exceed the threshold, generates contour segments according to 16 configurations, interpolates linearly along grid edges, and stitches the segments together. In short-arc angles-only initial orbit determination in cislunar space, it extracts acceptable-domain contours and diagnoses a unique global minimum, multiple local minima, or no usable solution from the number of contours and their covered area.
keywords: marching squares, contour extraction, contour tracing, marching squares method, acceptable domain, angles-only orbit determination, initial orbit determination, image processing, scalar field, convergence diagnostics
author: 天疆说
date: 2026-10-24
lastUpdated: 2026-10-24
wechatShare:
  title: Marching Squares
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Marching Squares Explained | Term Definition
  description: A numerical geometry algorithm that extracts contour lines from a 2D scalar grid at a threshold, covering 16 corner configurations, saddle disambiguation, and convergence diagnostics in short-arc initial orbit determination.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Marching Squares Explained | Term Definition
  description: A numerical geometry algorithm that extracts contour lines from a 2D scalar grid at a threshold, covering 16 corner configurations, saddle disambiguation, and convergence diagnostics in short-arc initial orbit determination.
  image: /logo.png
permalink: /en/glossary/fundamentals/marching-squares/
aliases:
  - Marching Squares
  - marching squares
  - 行进方格法
  - 移动方格法
  - 等值线追踪
related:
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: fundamentals/adaptive-grid-subdivision
    relation: related
  - ref: fundamentals/grid-search
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
---

# Marching Squares

## Definition

Marching squares is a numerical geometry algorithm that extracts contour lines from a two-dimensional scalar grid at a given threshold. The input is a scalar field $f(x,y)$ sampled on a regular grid together with a threshold $c$; the output is a set of contour segments satisfying $f(x,y)=c$. Segments are stitched across adjacent cells by edge, forming polylines or closed loops.

The algorithm does not modify the scalar field and does not solve differential equations. It answers only one question: on the given grid, where is the boundary where the scalar value equals the threshold. The result is determined jointly by the grid resolution and the threshold; changing either may change both the positions and the topology of the contours.

Marching squares is the two-dimensional counterpart of marching cubes. The latter extracts isosurfaces from three-dimensional grids, while the former extracts contours from two-dimensional grids. Badura et al. 2026 trace the origin of marching squares to the marching cubes paper by Lorensen and Cline, citing the 1998 Seminal Graphics reprint\cite{baduraMultihypothesisApproachAnglesonly2026}. The original version of that paper was published in 1987\cite{lorensenMarchingCubes1987}.

## Cell Classification and Segment Connection

The algorithm scans cell by cell. For each grid cell, it compares the scalar values at the four corners with the threshold and marks each corner as above or below the threshold. Each of the four corners has two states, giving $2^4=16$ combinations in total. Looking up these 16 combinations in a table determines how contour segments connect within the cell. By complement and rotational symmetry, the 16 combinations can be reduced to a few topological patterns, and table-based implementations usually store only these patterns.

Of the four edges of a cell, only edges whose two endpoints lie on opposite sides of the threshold are crossed by a contour. Let the values at the two endpoints of an edge be $f_0$ and $f_1$; the intersection position is given by linear interpolation:

$$
\boldsymbol{p} = \boldsymbol{p}_0 + \frac{c - f_0}{f_1 - f_0}(\boldsymbol{p}_1 - \boldsymbol{p}_0).
$$

All intersection points in the cell are connected into segments according to the table lookup, and segments in adjacent cells are then stitched by edge index to obtain a contour spanning multiple cells. When all four corners of a cell are above or all below the threshold, no contour passes through it and the cell is skipped.

There are two common pitfalls in implementation. First, edge numbering must be globally consistent, otherwise segments in adjacent cells will not connect. Second, contours at the grid boundary are open, so one must not assume that all contours are closed.

## Saddle-Point Ambiguity

Two of the 16 combinations are special cases: two diagonally opposite corners are above the threshold while the other two are below it. All four edges are then crossed by the contour, and the four intersection points can be pairwise connected in two ways. One encloses the two high-value corners on the same side; the other separates them. Both connections satisfy the corner markings and cannot be distinguished from the four corner values alone.

Disambiguation requires scalar information inside the cell. A common approach takes the bilinear-interpolated value at the cell center and compares it with the threshold to decide the connection. A more rigorous asymptotic criterion first finds the saddle point of the bilinear interpolant within the cell and then determines the topology from whether the saddle value is above or below the threshold. If this step is omitted, the same grid may produce different numbers of contours in different implementations, distorting downstream decisions based on contour count.

## Use in Multihypothesis Initial Orbit Determination

Badura et al. 2026 apply marching squares in a multihypothesis workflow for short-arc angles-only initial orbit determination\cite{baduraMultihypothesisApproachAnglesonly2026}. The acceptable-domain method first defines a scalar metric on the range and range-rate plane; the smaller the metric, the more compatible the hypothesis is with the observations. The workflow computes this metric as a scalar map over the range and range-rate grid, selects a threshold according to the known uncertainty of the metric, and uses marching squares to extract the contour at that threshold.

After extracting the contours, the workflow counts two quantities: the number of contours and the area covered by each contour. Together they distinguish three cases.

- There is only one contour and it lies entirely within the range and range-rate hypothesis domain, indicating a unique global minimum and giving gradient-based initial orbit determination algorithms high confidence of converging to the global optimum.
- There is more than one contour, indicating multiple local minima, with different contours corresponding to different initial-state hypotheses.
- There is only one contour, but it extends beyond the boundary of the hypothesis domain, indicating that no local or global minimum may exist that explains this set of observations, and that additional observations are needed or the hypothesis domain must be adjusted.

These three cases determine which initial orbit determination algorithm to use next and whether additional observations are needed to resolve ambiguity. The key here is not to draw contours for visual inspection, but to use contour count and area for reproducible convergence diagnostics.

## Distinction from Adjacent Concepts

Marching cubes. Marching cubes extracts isosurfaces from three-dimensional grids: the cell is a cube, the eight corners give $2^8=256$ combinations, and the output is triangular facets. Marching squares is its two-dimensional version: the cell is a quadrilateral, the four corners give 16 combinations, and the output is line segments. The two share the ideas of threshold classification and edge interpolation, but differ in dimension and output dimension.

Contour plotting. Plotting tools can draw a scalar field as a contour map and may internally call marching squares. The difference lies in purpose. Plotting cares whether the lines are aesthetically pleasing and clearly labeled; marching squares here cares about the topology, count, and covered area of contours, and its output must be usable in subsequent decisions.

Level-set methods. Level-set methods represent an interface as the zero isosurface of a higher-dimensional function and move the interface by evolving a partial differential equation, often used for interface tracking and shape optimization. Marching squares evolves nothing; it performs a single geometric extraction on an already computed grid. Both may use the word "contour", but one is a dynamically evolving implicit interface and the other is the contour of a static scalar field.

Grid search. Grid search places points in parameter space and evaluates the objective function point by point, producing a discrete table of objective values. Marching squares can consume this table and extract contours from it. The former handles sampling, while the latter extracts boundaries from the sampled results; they are often chained together but are not the same step.

Adaptive grid subdivision. Adaptive grid subdivision repeatedly bisects the grid to approximate a set, and the grid itself changes during computation. Marching squares usually performs one scan on a fixed grid, and the grid is not refined according to the shape of the contours. When higher accuracy is needed, adaptive subdivision can first refine the grid and then pass it to marching squares.

## Applicability and Costs

Marching squares is suited to situations where a regular grid already exists and contour geometry is needed quickly. The computational cost grows linearly with the number of grid cells, with only a constant number of comparisons and interpolations per cell. Beyond the input grid, extra memory usage depends on the number of cells crossed by contours; there is no need to store the topology of the entire grid.

There are three main costs. First, resolution determines accuracy. When the grid is too coarse, contour positions deviate significantly, small closed contours may disappear entirely, and contour-count decisions fail accordingly. Second, the threshold determines topology. An improperly chosen threshold can merge contours that should be separate or make small closed contours disappear. Third, the saddle disambiguation rule must be fixed. When different implementations use different rules, the same grid may yield different connections.

In cislunar applications, all three costs correspond directly to diagnostic conclusions. Insufficient grid resolution can merge or remove contours that should be separate; an improperly chosen threshold can make the contour count deviate from reality; and inconsistent disambiguation rules make contour counts incomparable across implementations. Therefore, when making judgments based on contour count, the grid, threshold, and disambiguation rule must all be documented together in the method description.

## Related Concepts

- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)
- [Adaptive Grid Subdivision](/en/glossary/fundamentals/adaptive-grid-subdivision/)
- [Grid Search](/en/glossary/fundamentals/grid-search/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
