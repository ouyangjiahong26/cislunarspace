---
title: Identifiability Information Matrix
description: In navigation state estimation, a matrix constructed from the Jacobian of the observation function with respect to initial values. It is defined as the sum over all sampling epochs of the Jacobian transpose times itself. If the matrix is full rank, the epoch state is locally identifiable. Its singular value decomposition reveals the identifiability order of state components, and its condition number reflects the overall level of identifiability.
keywords: Identifiability Information Matrix, orbit determination, navigation, filtering
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Identifiability Information Matrix
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Identifiability Information Matrix Explained | Term Definition
  description: In navigation state estimation, a matrix constructed from the Jacobian of the observation function with respect to initial values. It is defined as the sum over all sampling epochs of the Jacobian transpose times itself. If the matrix is full rank, the epoch state is locally identifiable. Its singular value decomposition reveals the identifiability order of state components, and its condition number reflects the overall level of identifiability.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Identifiability Information Matrix Explained | Term Definition
  description: In navigation state estimation, a matrix constructed from the Jacobian of the observation function with respect to initial values. It is defined as the sum over all sampling epochs of the Jacobian transpose times itself. If the matrix is full rank, the epoch state is locally identifiable. Its singular value decomposition reveals the identifiability order of state components, and its condition number reflects the overall level of identifiability.
  image: /logo.png
permalink: /en/glossary/navigation/identifiability-information-matrix/
---

# Identifiability Information Matrix

## Definition

In navigation state estimation, a matrix constructed from the Jacobian of the observation function with respect to initial values. It is defined as the sum over all sampling epochs of the Jacobian transpose times itself. If the matrix is full rank, the epoch state is locally identifiable. Its singular value decomposition reveals the identifiability order of state components, and its condition number reflects the overall level of identifiability\cite{QianYingJingDiYuePingDongDianNiZhouQiGuiDaoTanCeQiZiZhuDaoHangFangFaYanJiu2013}.

## Application Value

In spacecraft navigation and orbit determination, this concept plays an important role in understanding spacecraft motion characteristics in cislunar space and in mission design.

## Related Concepts

- Far-Range Guidance Section
- Cross-Product Matrix / Skew-Symmetric Matrix
- Combined Covariance Matrix
