---
title: 拉普拉斯方法（Laplace Method）
description: 由多个时刻的测角观测拟合视线方向的一阶与二阶时间导数，代入相对运动方程消去速度，得到关于测站到目标距离的八次方程，求根后确定初始轨道的方法。
keywords: 拉普拉斯方法, Laplace Method, 拉普拉斯定轨法, 初轨确定, 测角定轨, 八次方程, 扰动拉普拉斯方法, 地月空间
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 拉普拉斯方法（Laplace Method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 拉普拉斯方法详解 | 术语定义
  description: 由多个时刻的测角观测拟合视线方向的一阶与二阶时间导数，代入相对运动方程消去速度，得到关于测站到目标距离的八次方程，求根后确定初始轨道的方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 拉普拉斯方法详解 | 术语定义
  description: 由多个时刻的测角观测拟合视线方向的一阶与二阶时间导数，代入相对运动方程消去速度，得到关于测站到目标距离的八次方程，求根后确定初始轨道的方法。
  image: /logo.png
permalink: /glossary/dynamics/foundations/laplace-method/
aliases:
  - 拉普拉斯方法
  - 拉普拉斯定轨法
  - 拉普拉斯法
  - Laplace Method
  - Laplace's Method
  - Laplace method
  - Laplace IOD
related:
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: dynamics/foundations/double-pseudo-range-method
    relation: related
  - ref: navigation/multiple-solutions-phenomenon
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
---

# 拉普拉斯方法（Laplace Method）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

拉普拉斯方法（Laplace Method）是只利用角度观测确定空间目标初始轨道的方法，与高斯法并列为经典初轨确定的两条技术路线。它对同一目标在一段观测弧内的视线方向作多项式拟合，求出视线方向的一阶与二阶时间导数，再把测站位置矢量、视线方向及其导数代入相对运动方程，消去速度后得到关于测站到目标距离的一元方程。该方程展开后是八次多项式，求出正实根并逐一代回，即得到候选的初始位置与速度 \cite{escobalMethodsOrbitDetermination1965,valladoFundamentalsAstrodynamicsApplications2022}。地月空间任务里，它通常作为精密定轨的初值来源。

## 观测模型与解算步骤

设测站在惯性系中的位置矢量为 $\boldsymbol{R}$，目标相对测站的视线单位矢量为 $\hat{\boldsymbol\rho}$，测站到目标的距离为 $\rho$，则目标位置为

$$
\boldsymbol{r} = \boldsymbol{R} + \rho \hat{\boldsymbol\rho}
$$

对时间求导得速度与加速度

$$
\dot{\boldsymbol{r}} = \dot{\boldsymbol{R}} + \dot\rho \hat{\boldsymbol\rho} + \rho \dot{\hat{\boldsymbol\rho}}, \qquad
\ddot{\boldsymbol{r}} = \ddot{\boldsymbol{R}} + \ddot\rho \hat{\boldsymbol\rho} + 2\dot\rho \dot{\hat{\boldsymbol\rho}} + \rho \ddot{\hat{\boldsymbol\rho}}
$$

观测只给出 $\hat{\boldsymbol\rho}$ 随时间的变化，$\rho$ 与 $\dot\rho$ 不可直接测量。解算分三步完成。第一步用多个时刻的测角数据拟合 $\hat{\boldsymbol\rho}(t)$ 的多项式，取参考时刻的一阶与二阶导数 $\dot{\hat{\boldsymbol\rho}}$ 与 $\ddot{\hat{\boldsymbol\rho}}$。第二步把加速度表达式代入二体动力学方程 $\ddot{\boldsymbol{r}} = -\mu \boldsymbol{r}/r^3$，利用 $\hat{\boldsymbol\rho}\cdot\dot{\hat{\boldsymbol\rho}} = 0$ 把与视线方向平行的分量单独写出，再与垂直分量联立，消去 $\dot\rho$ 与 $\ddot\rho$。第三步得到只含 $\rho$ 的标量方程，展开为八次多项式，系数取决于 $\boldsymbol{R}$、$\dot{\boldsymbol{R}}$、$\ddot{\boldsymbol{R}}$、$\hat{\boldsymbol\rho}$、$\dot{\hat{\boldsymbol\rho}}$、$\ddot{\hat{\boldsymbol\rho}}$ 与引力常数 $\mu$。求正实根后，由垂直分量解出 $\dot\rho$，代回位置与速度表达式即得初轨 \cite{valladoFundamentalsAstrodynamicsApplications2022}。测站加速度由测站运动模型给出，地面测站需计地球自转，天基测站需计自身轨道动力学。

## 八次方程与多解

八次方程一般有多个正实根，每个根对应一条在参考时刻穿过视线方向的轨道，根的数量与观测几何、视线方向导数的拟合阶数有关。选根依靠物理约束，例如目标处于束缚轨道、近地点高度在合理范围、能量与速度符合任务背景，再用后续观测的残差在候选解中择优 \cite{liuMultipleSolutionsInitial2025}。二体假设下三次光学观测通常给出三个解。地月空间改用圆型限制性三体问题动力学后，Liu 等对典型地月轨道的分析表明解最多可达四个，解的数量随轨道类型与观测条件变化 \cite{liuMultipleSolutionsInitial2025}。

## 地月空间的扰动拉普拉斯方法

地月空间目标距离远、观测弧段短、第三体引力不可忽略，沿用二体推导的拉普拉斯方法误差较大。Liu 等把推导原样搬到圆型限制性三体问题，仍然把初轨确定化为关于伪距的多项式方程求根，所得多项式比二体情形复杂，称为扰动拉普拉斯方法（perturbed Laplace method）。该文分析了多项式解的数量，比较了用于求视线方向一阶与二阶导数的拟合多项式阶数，建议观测弧段长于 4 小时时使用八阶拟合多项式，较短弧段使用更低阶数，并给出观测误差对解的影响 \cite{liuMultipleSolutionsInitial2025}。地面测站与天基光学测站可以联合布设，以改善观测几何、延长有效弧段。

## 与相邻方法的区别

高斯法同样只用测角观测。它假定目标到测站的距离，由三次视线方向解出两段弧的几何关系，再反复修正距离使轨道与观测一致，中间用 f 与 g 级数外推 \cite{valladoFundamentalsAstrodynamicsApplications2022}。拉普拉斯方法不假定距离，而是把全部观测放进视线方向的导数里，用动力学方程直接消去距离，因此可以方便地使用多于三次观测，代价是角度噪声被二阶微分放大，对观测精度与拟合阶数更敏感。

双伪距法假定首末两个观测时刻的伪距，用兰伯特问题求解中间弧段，再以观测残差最小迭代修正伪距 \cite{HouXiYunDiYueKongJianMuBiaoDeShuangWeiJuFaDingChuGuiYanJiu2025}。Gooding 的三视线方案把初轨确定化为反复求解兰伯特问题，三个视线方向即可收敛 \cite{goodingNewProcedureSolution1997}。这几种方法都只依赖测角数据，都在短弧条件下病态：弧段极短时视线方向变化小，二阶导数接近噪声水平，八次方程的解不稳定 \cite{qiuDroInitialOrbit2025}。空间目标编目的综述把改进的拉普拉斯法、改进的高斯法、纯测角法列为初轨确定的三条技术路线 \cite{YangLeiKongJianMuBiaoBianMuDingGuiLiLunYuJiShuJinZhan2023}。

## 应用与限制

- 空间目标监视与编目：地基光学普查对新发现的目标只有短弧测角数据，拉普拉斯方法可快速给出初值，供后续关联与编目使用。
- 地月空间态势感知：对 DRO 等目标，扰动拉普拉斯方法给出候选初轨，多解需要用后续观测或物理约束消歧。
- 使用限制：至少需要三次观测，实际用更多观测点拟合导数，角度噪声经二阶微分放大，短弧下的病态与多解是主要风险。结果通常只作为初值，随后交给批处理最小二乘或滤波完成精密定轨。

## 相关概念

- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
- [双伪距法（Double Pseudo-Range Method）](/glossary/dynamics/foundations/double-pseudo-range-method/)
- [多解现象（Multiple Solutions Phenomenon）](/glossary/navigation/multiple-solutions-phenomenon/)
- [极短弧（Very Short Arc）](/glossary/navigation/very-short-arc/)
- [兰伯特问题（Lambert's Problem）](/glossary/fundamentals/lamberts-problem/)
