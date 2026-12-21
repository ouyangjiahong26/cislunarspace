---
permalink: /en/resources-tools/
title: Cislunar Space Resources and Tools
description: Index of simulation software, core algorithm libraries, data resources, and computing platforms.
keywords: cislunar tools, GMAT, STK, ATK, Cesium, orbit simulation, open-source libraries, ephemeris datasets
lastUpdated: 2026-12-19
wechatShare:
  title: Cislunar Space Resources and Tools
  desc: Index of data, code libraries, and datasets.
  image: /logo.png
---

# Cislunar Space Resources and Tools

Cislunar orbit design and mission analysis depend on specialized dynamical algorithms, ephemeris data, and simulation tools. This page collects engineering-validated software, open-source algorithm libraries, physical datasets, and data platforms for direct use and reproduction.

## Simulation Software

Professional software for orbit scheme design, multibody perturbation analysis, and space geometry visualization.

| Tool | Description |
| ------ | ------ |
| [GMAT](https://sourceforge.net/projects/gmat/) | NASA open-source general mission analysis tool supporting high-precision numerical integration, multibody gravity field modeling, and trajectory optimization |
| STK | AGI commercial simulation platform for integrated deduction of space-wide geometric line of sight, inter-satellite links, and orbital maneuvers |
| [ATK](https://www.osredm.com/atknudt/atk/about) | National University of Defense Technology aerospace mission analysis toolbox for complex deep-space multibody dynamics verification and autonomous planning |
| [Cesium](https://cesium.com/) | Open-source 3D Earth and space scene visualization engine supporting dynamic 3D rendering of large-scale cislunar trajectories |

## Core Algorithm Libraries

Open-source code libraries for celestial mechanics computation, periodic orbit solving, and orbit transfer search.

| Tool | Description |
| ------ | ------ |
| [e2m2e](/en/resources-tools/e2m2e/) ([GitHub](https://github.com/ouyangjiahong26/e2m2e)) | Cislunar space toolkit with a Python interface and Rust computation kernel, covering orbit design, orbit families, ephemeris propagation, transfer design, station keeping, orbit catalog, and space-time coordinate transformation |
| [r2s2](https://github.com/r2s2-astro/r2s2) | Cislunar space-time coordinate transformation library supporting high-precision ephemeris transformations among inertial, rotating, and lunar-fixed frames |
| [Orekit](https://github.com/CS-SI/Orekit) | ESA open-source flight dynamics low-level algorithm library implemented in Java, supporting high-fidelity numerical integration |
| [pykep](https://github.com/esa/pykep) | ESA interplanetary and deep-space trajectory optimization library providing global search algorithms for transfer orbits |
| [TUDAT](https://github.com/tudat-team/tudat) | Open-source astrodynamics platform from Delft University of Technology, with a C++ computation kernel and Python interface TudatPy, covering high-precision numerical propagation, state estimation, and low-thrust trajectory optimization |
| [scipy](https://github.com/scipy/scipy) | Python scientific computing library providing basic tools for nonlinear equation solving, numerical differentiation, and ordinary differential equation integration |
| [poliastro](https://github.com/poliastro/poliastro) | Python celestial mechanics library providing Keplerian orbital element conversions and simple maneuver calculations |

## Data Resources

Download channels and usage notes for high-precision planetary and lunar ephemerides, lunar gravity field spherical harmonic coefficients, and space physics parameters are detailed in [Dataset Resources](/en/resources-tools/datasets/).

The terminology dictionary is also provided as a public data file that can be fetched directly over HTTP or connected to an AI client as a retrieval tool; see [Dictionary Data API and MCP Access](/en/resources-tools/glossary-api/).

## Scientific Data Platforms

| Platform | Description |
|------|------|
| Digital Moon Cloud Platform | Lunar exploration data cloud platform of the Institute of Geochemistry, Chinese Academy of Sciences, providing retrieval of lunar geological evolution and mineral spectral remote sensing data |

## Academic Word of the Day

Putting the words from papers into your own writing takes daily practice. After subscribing, you receive one email each day covering a single word selected from papers on this site, with phonetic transcription, definition, example sentences from the paper, and three sentence-building tasks.

<SubscribeCard />
