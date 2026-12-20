---
title: 展开映射（Expansion Maps）
description: 在准周期环面上用敏感矩阵特征向量与相对距离极值可视化两星间距的设计工具。把环面角网格上的最小与最大距离画成一对图谱，可直接读出被动编队的相位与角位移范围。2020 年论文称同一工具为 ellipse map。
keywords: 展开映射, Expansion Maps, expansion map, expansion maps, 展开图, 椭圆映射, ellipse map, Ellipse Map, 准周期环面, 敏感矩阵, 相对运动, 被动编队, 编队设计, 环面角
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 展开映射（Expansion Maps）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 展开映射详解 | 术语定义
  description: 在准周期环面上用敏感矩阵特征向量与相对距离极值可视化两星间距，用于被动编队的相位与角位移设计。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 展开映射详解 | 术语定义
  description: 在准周期环面上用敏感矩阵特征向量与相对距离极值可视化两星间距，用于被动编队的相位与角位移设计。
  image: /logo.png
permalink: /glossary/dynamics/foundations/expansion-maps/
aliases:
  - expansion map
  - expansion maps
  - Expansion Map
  - Expansion Maps
  - 展开映射
  - 展开图
  - 椭圆映射
  - ellipse map
  - Ellipse Map
related:
  - ref: fundamentals/invariant-torus
    relation: broader
  - ref: orbits/quasi-halo-orbit
    relation: related
  - ref: orbits/formation-flight
    relation: related
  - ref: orbits/lissajous-orbit
    relation: related
  - ref: orbits/qpo
    relation: related
---

# 展开映射（Expansion Maps）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

展开映射（Expansion Maps）是在二维准周期环面上设计被动编队的图谱工具。它把同一环面上两颗航天器之间的相对距离随环面角坐标的变化画在一张或一对图上，用箭头标出使距离取极值的角位移方向，用颜色标出按角位移大小缩放后的距离量级 \cite{henryExpansionMapsDesigning2021,henrySpacecraftTrajectoryDesign2024}。名称里的 map 指这种图谱式映射，不是把状态从一个空间映到另一个空间的动力学映射。设计者据此直接挑选编队相位与角位移，不必对每一对初值逐一积分筛选。

## 环面上的相对运动

设二维准周期环面由环面函数 $\psi(\boldsymbol{\theta})$ 给出，$\boldsymbol{\theta}=(\theta_1,\theta_2)$ 为两个角坐标。环面函数给出含位置与速度的状态，编队设计关心位置距离，取其中的位置分量 $\psi_p(\boldsymbol{\theta})$。主星与副星位于同一环面，主星角坐标 $\boldsymbol{\theta}_c(t)=\boldsymbol{\theta}_c(0)+\boldsymbol{\omega}t$，副星角坐标 $\boldsymbol{\theta}_d(t)=\boldsymbol{\theta}_c(t)+\delta\boldsymbol{\theta}$。两星在同一环面上运动，角位移 $\delta\boldsymbol{\theta}$ 不随时间变化 \cite{henrySpacecraftTrajectoryDesign2024}。相对位置为

$$
\delta\mathbf{r}(\boldsymbol{\theta}_c)
=\psi_p(\boldsymbol{\theta}_c+\delta\boldsymbol{\theta})
-\psi_p(\boldsymbol{\theta}_c).
$$

当 $|\delta\boldsymbol{\theta}|$ 足够小时，相对位置距离平方线性化为

$$
\|\delta\mathbf{r}\|^2
\approx \delta\boldsymbol{\theta}^{\top}S_r(\boldsymbol{\theta}_c)\delta\boldsymbol{\theta},
\qquad
S_r(\boldsymbol{\theta}_c)=J_p^{\top}J_p,
\qquad
J_p=\frac{\partial\psi_p}{\partial\boldsymbol{\theta}},
$$

其中 $S_r$ 称位置敏感矩阵 \cite{henrySpacecraftTrajectoryDesign2024}。$S_r$ 是 $2\times 2$ 对称半正定矩阵。设其最小与最大特征值为 $\lambda_{\min}$ 与 $\lambda_{\max}$，对应的单位特征向量为 $\hat{\mathbf{s}}_{\min}$ 与 $\hat{\mathbf{s}}_{\max}$。给定角位移大小 $\delta\theta=|\delta\boldsymbol{\theta}|$，相对位置距离的极值为

$$
\delta r_{\min}=\sqrt{\lambda_{\min}(\boldsymbol{\theta}_c)}\,\delta\theta,
\qquad
\delta r_{\max}=\sqrt{\lambda_{\max}(\boldsymbol{\theta}_c)}\,\delta\theta,
$$

分别在 $\delta\boldsymbol{\theta}$ 沿 $\hat{\mathbf{s}}_{\min}$ 与 $\hat{\mathbf{s}}_{\max}$ 时取到 \cite{henrySpacecraftTrajectoryDesign2024}。若要约束速度或其他状态分量的极值，把 $\psi_p$ 换成对应分量，重复同一推导。

## 图谱的读法

以环面角 $\boldsymbol{\theta}_c$ 为网格逐点计算 $S_r$，把特征向量画在网格上，颜色梯度表示对应的最小或最大相对距离。特征向量有正负两个方向，图上同时画出 $\pm\hat{\mathbf{s}}_{\min}$ 与 $\pm\hat{\mathbf{s}}_{\max}$。为便于阅读，展开映射通常拆成最小图与最大图两张 \cite{henrySpacecraftTrajectoryDesign2024}。

- 箭头：在该环面相位上，沿箭头方向的角位移使两星距离取到该图对应的极值。
- 颜色：距离极值按角位移大小 $\delta\theta$ 缩放后的量级。图上的数值乘以实际 $\delta\theta$ 才是距离。
- 最小图与最大图：同一相位下两星距离的下界与上界。两图差异大的区域，距离对相位和角位移方向更敏感。
- directed expansion map：固定角位移方向 $\delta\hat{\boldsymbol{\theta}}$ 后，在整个环面上计算相对距离得到的图，直接给出该方向下的距离上下界 \cite{henrySpacecraftTrajectoryDesign2024}。

若所选方向与图中的极值箭头一致，距离接近该图颜色给出的值。方向偏离箭头时，距离向另一张图的极值靠近。因此，最大图给出该相位下可能达到的最大间距，最小图给出可能达到的最小间距，两图合起来界定同一环面上任意小角位移编队在线性化范围内的距离包络。

## 被动编队设计流程

给定相对距离的期望区间 $[\delta r_{L,d},\delta r_{U,d}]$，设计流程如下 \cite{henrySpacecraftTrajectoryDesign2024}。

1. 在最大图上比较各相位的距离上界，选择一个常值角位移方向 $\delta\hat{\boldsymbol{\theta}}$，使整个环面上的距离上界尽量低，从而使允许的 $\delta\theta$ 范围尽量大。
2. 用选定的方向计算 directed expansion map，读出整个环面上的最小距离 $L_e$ 与最大距离 $U_e$，两者均以单位角位移计。
3. 由期望区间反解角位移大小的允许范围：

   $$
   \delta\theta_L=\frac{\delta r_{L,d}}{L_e},
   \qquad
   \delta\theta_U=\frac{\delta r_{U,d}}{U_e}.
   $$

   当 $\delta\theta_L<\delta\theta_U$ 时，任取区间内的 $\delta\theta$ 都能让两星距离保持在期望区间内。若 $\delta\theta_L\ge\delta\theta_U$，常值角位移无法在整个环面上满足约束，图仍可用来找出满足约束的相位区间，即编队可工作的弧段。

4. 选定主星初始环面角 $\boldsymbol{\theta}_c(0)$ 与角位移向量 $\delta\boldsymbol{\theta}=\delta\theta\,\delta\hat{\boldsymbol{\theta}}$，副星初始角为 $\boldsymbol{\theta}_d(0)=\boldsymbol{\theta}_c(0)+\delta\boldsymbol{\theta}$。把两个角坐标映射回环面函数，得到两星的笛卡尔状态 \cite{henrySpacecraftTrajectoryDesign2024}。

## 与椭圆映射的关系

2020 年 AIAA SciTech 论文把同一套环面相对运动分析与设计工具称为 ellipse map，2021 年期刊论文在同一框架下称 expansion maps \cite{henryGeneralizedSpacecraftFormation2020,henryExpansionMapsDesigning2021}。两篇论文的摘要给出相同的设定：两星位于同一准周期环面，以小角位移分隔，考察相对距离，并应用于平均 J2 问题与 CR3BP 的 Lissajous 与 quasi-halo 编队。

在线性化下，固定相对位置距离 $\delta r$ 的等值线在二维角位移平面上由 $\delta\boldsymbol{\theta}^{\top}S_r\delta\boldsymbol{\theta}=\delta r^2$ 给出，是以 $S_r$ 特征向量为轴的椭圆。这与 ellipse map 的名称一致。2021 年论文的摘要同样把分析限定在小角位移，Henry 2024 学位论文的推导以线性化敏感矩阵为起点，现有材料没有把 expansion maps 写成去掉近似后的完整版本 \cite{henryExpansionMapsDesigning2021,henrySpacecraftTrajectoryDesign2024}。两代名称的差别按论文可核对的内容处理，不补未证实的演化关系。

## 应用

2021 年论文把展开映射用于平均 J2 问题与 CR3BP，CR3BP 中考察 Lissajous 与 quasi-halo 编队，覆盖平均 J2 与地月 CR3BP 两类环境 \cite{henryExpansionMapsDesigning2021}。方法的价值在于把相对距离的极值信息一次性铺在整个环面上，设计者可以直接读出可选相位与角位移范围，替代逐对初值的数值积分筛选。

在地月空间，Capannolo 等把准周期环面参数化用于 Gateway 附近 NRHO 的编队重构，以模型预测控制在线修正相对构型 \cite{capannoloModelPredictiveControl2023}。这条应用链说明环面参数化不只用于离线设计，也可作为在线控制的相对运动描述。展开映射本身给出的是无控被动编队的距离包络，控制策略与它解决的问题不同，引用时不要混为一谈。

## 相关概念

- [不变环面与准周期轨道（Invariant Torus & Quasi-Periodic Tori）](/glossary/fundamentals/invariant-torus/)
- [拟晕轨道（Quasi-Halo Orbit）](/glossary/orbits/quasi-halo-orbit/)
- [编队飞行（Formation Flight）](/glossary/orbits/formation-flight/)
- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
- [准周期轨道（Quasi-Periodic Orbit, QPO）](/glossary/orbits/qpo/)

## 参考文献

- Henry, D. B., Scheeres, D. J. Expansion Maps: Designing Relative Trajectories on Quasi-Periodic Orbits. Journal of Guidance, Control, and Dynamics, 2021, 44(3): 457-468.
- Henry, D. B., Scheeres, D. J. Generalized Spacecraft Formation Design through Exploitation of Quasi-Periodic Tori Families. AIAA Scitech 2020 Forum, 2020.
- Henry, D. B. Spacecraft Trajectory Design and Control Leveraging Quasi-Periodic Orbits. Ph.D. dissertation, University of Colorado, 2024.
- Capannolo, A., Zanotti, G., Lavagna, M., Cataldo, G. Model Predictive Control for Formation Reconfiguration Exploiting Quasi-Periodic Tori in the Cislunar Environment. Nonlinear Dynamics, 2023, 111(8): 6941-6959.
