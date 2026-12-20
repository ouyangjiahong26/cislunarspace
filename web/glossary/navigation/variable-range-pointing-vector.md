---
title: 可变距离指向矢量（Variable Range Pointing Vector）
description: 仅测角跟踪中由预测距离与测得的视线方向构造三维伪量测，并在径向上注入人工噪声、放大径向伪量测方差的观测建模方式。它把不可直接测量的斜距排除在有效信息之外，保留横向两维角度约束，用于抑制观测间隙与目标机动后测量重捕时的过度径向修正。
keywords: Variable Range Pointing Vector, VRPV, variable range pointing vector, pointing vector, pseudo-measurement, pseudomeasurement, 伪量测, 仅测角跟踪, angles-only tracking, 仅测角定轨, 地月空间, 非合作机动目标, 观测间隙, 强跟踪滤波, 渐消因子, 径向噪声
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-20
wechatShare:
  title: 可变距离指向矢量（Variable Range Pointing Vector）
  desc: 由预测距离与视线方向构造三维伪量测并注入人工径向噪声的仅测角跟踪建模方式。
  image: /logo.png
og:
  title: 可变距离指向矢量（Variable Range Pointing Vector）详解 | 术语定义
  description: 仅测角跟踪中由预测距离与测得的视线方向构造三维伪量测并注入人工径向噪声的建模方式，含指向坐标系残差分解、径向伪量测方差放大与 LD-APV 滤波用法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 可变距离指向矢量（Variable Range Pointing Vector）详解 | 术语定义
  description: 由预测距离与视线方向构造三维伪量测并注入人工径向噪声，用于地月空间仅测角机动目标跟踪。
  image: /logo.png
permalink: /glossary/navigation/variable-range-pointing-vector/
aliases:
  - Variable Range Pointing Vector
  - variable range pointing vector
  - VRPV
  - 可变距离指向矢量
related:
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/very-short-arc
    relation: related
  - ref: navigation/oc-residual
    relation: related
  - ref: navigation/strong-tracking-filter
    relation: related
---

# 可变距离指向矢量（Variable Range Pointing Vector）

> 本文作者：天疆说
>
> 术语来源：Robust Angles-Only Tracking of Cislunar Noncooperative Maneuvering Targets with Observation Gaps (Luo, Yang, Li, and Duan, 2026)
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

可变距离指向矢量（Variable Range Pointing Vector，VRPV）是仅测角跟踪中由预测距离与测得的视线方向构造三维伪量测，并注入人工径向噪声的建模方式。设观测航天器位置为 $\boldsymbol{r}_s$，目标相对观测者的预测位置为 $\hat{\boldsymbol{\rho}}=\hat{\boldsymbol{r}}-\boldsymbol{r}_s$，预测距离为 $\hat{\rho}=\lVert\hat{\boldsymbol{\rho}}\rVert$，预测单位视线方向为 $\hat{\boldsymbol{u}}=\hat{\boldsymbol{\rho}}/\hat{\rho}$，光学传感器测得的单位视线方向为 $\boldsymbol{u}$。VRPV 把量测取为以预测距离为长度的指向矢量，把预测指向矢量取为预测相对位置，即

$$\tilde{\boldsymbol{z}}=\hat{\rho}\,\boldsymbol{u},\qquad \boldsymbol{h}(\hat{\boldsymbol{x}})=\hat{\rho}\,\hat{\boldsymbol{u}}=\hat{\boldsymbol{\rho}},$$

量测残差为 $\boldsymbol{\nu}=\tilde{\boldsymbol{z}}-\boldsymbol{h}(\hat{\boldsymbol{x}})=\hat{\rho}(\boldsymbol{u}-\hat{\boldsymbol{u}})$。指向矢量的长度由滤波器当前预测距离决定并随时间步变化，因此称为可变距离。它把两维角度观测嵌入三维笛卡尔空间，使标准卡尔曼类滤波器可以直接使用加性量测更新，同时把径向伪量测方差人为放大，表示斜距并没有被真正测量，径向信息仍然很弱 \cite{luoRobustAnglesOnlyTracking2026}。

## 指向坐标系下的残差与噪声

将残差投影到以预测视线方向 $\hat{\boldsymbol{u}}$ 为径向轴的指向坐标系，可分解为沿视线的径向分量与垂直于视线的横向分量。设真实视线方向与预测视线方向的夹角为 $\delta\theta$。在小角度失配下，横向分量的大小量级为 $\hat{\rho}\,\delta\theta$，与 $\delta\theta$ 成正比。径向分量为

$$\boldsymbol{\nu}\cdot\hat{\boldsymbol{u}}=\hat{\rho}\left(\cos\delta\theta-1\right)\approx-\frac{1}{2}\hat{\rho}\,\delta\theta^{2},$$

是 $\delta\theta$ 的二阶小量。径向新息对小的视线失配不敏感，横向新息是主导项，这一阶次差异是把径向与横向判断分开处理的基础 \cite{luoRobustAnglesOnlyTracking2026}。

VRPV 在指向坐标系中给量测噪声协方差取分块形式。径向伪量测方差在测角精度对应的横向方差之外再加入人工径向噪声，使其明显放大，横向方差仍由测角精度决定：

$$\boldsymbol{R}=
\begin{bmatrix}
\sigma_r^{2} & 0 & 0\\
0 & \hat{\rho}^{2}\sigma_\theta^{2} & 0\\
0 & 0 & \hat{\rho}^{2}\sigma_\theta^{2}
\end{bmatrix},$$

其中 $\sigma_r^{2}$ 是带长度平方量纲的径向伪量测方差，包含人工径向噪声，处于放大状态，$\sigma_\theta^{2}$ 是角噪声方差，乘上预测距离平方后成为两个横向方向的等效位置噪声方差，矩阵写在指向坐标系中。人工径向噪声不是传感器误差模型，而是把斜距不可观测这一事实写进量测噪声的建模手段 \cite{luoRobustAnglesOnlyTracking2026}。

## 为什么需要人工径向噪声

仅测角观测在每个时刻只提供视线方向的两个横向约束，斜距与斜距率不能直接测量，沿视线方向的深度弱可观测 \cite{chen2026constellationOptimization}。若把指向矢量当作径向也有精确读数的普通三维量测，滤波器会高估径向可观测性，在协方差中低估斜距误差，更新增益沿视线方向过大。地月空间对非合作机动目标做天基仅测角跟踪时，这一风险在观测间隙之后更突出。机动发生在观测间隙内，先验误差会在间隙中累积，目标再被观测到时，常规强跟踪滤波缺少直接径向信息，容易出现超出合理范围的径向修正 \cite{luoRobustAnglesOnlyTracking2026}。注入人工径向噪声增大径向伪量测方差，使径向卡尔曼增益保持较小，量测更新主要沿横向两维修正状态，既不虚构径向信息，又保留三维量测更新的结构 \cite{luoRobustAnglesOnlyTracking2026}。

## 在仅测角跟踪中的用法

Luo、Yang、Li、Duan 2026 在地月圆型限制性三体问题下研究带观测间隙的天基仅测角跟踪，为地月非合作机动目标提出视线区分自适应指向矢量滤波器（LOS-discriminated adaptive pointing vector filter，LD-APV）\cite{luoRobustAnglesOnlyTracking2026}。该滤波器把 VRPV 残差变换到指向坐标系，分别评估径向与横向的渐消因子候选。横向检验排除放大的径向伪量测方差，因为在推导条件下最终标量因子通常由横向主导。最终标量渐消因子全局乘到协方差上，再以弱径向正则化限制视线方向上的卡尔曼增益，缓解测量重捕后过大的径向修正 \cite{luoRobustAnglesOnlyTracking2026}。仿真结果表明 LD-APV 比既有强跟踪滤波方法更稳健，在目标机动与长期观测间隙重合的共轨跟踪场景中差别尤其明显 \cite{luoRobustAnglesOnlyTracking2026}。

## 与相邻概念的区别

VRPV 与[纯角度定轨](/glossary/navigation/angles-only-orbit-determination/)不同。纯角度定轨指只利用视线方向观测确定轨道的整套问题与方法，VRPV 是其中滤波器处理角度观测时采用的一种伪量测表示。

VRPV 与原始角度观测不同。光学传感器输出的是方位角与俯仰角或赤经与赤纬，物理上只含横向两维信息。VRPV 是由预测距离与实测视线方向合成的三维伪量测，其径向长度来自预测状态而不是独立测距。

VRPV 与笛卡尔位置量测不同。位置量测的噪声在三个方向都比较小，直接给出径向信息。VRPV 的噪声协方差在指向坐标系中沿径向被放大，径向新息又被弱化，二者对协方差的含义不同。

VRPV 残差是滤波器更新时使用的向量，与轨道确定中常用的[O-C 残差（OC Residual）](/glossary/navigation/oc-residual/)属于同一类观测减计算残差，但 VRPV 残差定义在合成出的三维指向量测上，而不是直接的测角或测距数据上。

## 相关概念

- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
- [扩展卡尔曼滤波（Extended Kalman Filter）](/glossary/navigation/ekf/)
- [极短弧（Very Short Arc）](/glossary/navigation/very-short-arc/)
- [O-C 残差（OC Residual）](/glossary/navigation/oc-residual/)
- [强跟踪滤波（Strong Tracking Filter）](/glossary/navigation/strong-tracking-filter/)
