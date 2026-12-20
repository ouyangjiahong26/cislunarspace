---
title: 几何构型不变量（Geometric Configuration Invariant）
description: "平动点周期轨道附近线性化相对运动的 Floquet 坐标变换下保持不变的六维初始坐标：无控时恒定，受控时演化，把一般相对构型写成六个基向量的加权组合，是编队重构降维与脉冲时刻优化的参数化工具。覆盖定义、与轨道根数的类比、受控演化与泛函积分参数化、脉冲最优性与避碰重规划、适用边界，以及它与雅可比积分、积分不变量、不变流形、Floquet 乘子的区别。"
keywords: 几何构型不变量, 构型不变量, Geometric Configuration Invariant, Configuration Invariant, Floquet 坐标变换, 相对运动, 平动点编队, 编队重构, 脉冲机动, 避碰重规划
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 几何构型不变量（Geometric Configuration Invariant）
  desc: Floquet 变换后的六维不变量，把平动点附近的相对构型参数化，用于编队重构降维与脉冲时刻优化。
  image: /logo.png
og:
  title: 几何构型不变量详解 | 平动点编队重构
  description: 平动点周期轨道附近线性化相对运动的 Floquet 坐标变换下保持不变的六维初始坐标，把一般相对构型写成六个基向量的加权组合，用于编队重构降维、脉冲时刻优化与避碰重规划。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 几何构型不变量详解 | 平动点编队重构
  description: Floquet 变换后的六维不变量，把平动点附近的相对构型参数化，用于编队重构降维与脉冲时刻优化。
  image: /logo.png
permalink: /glossary/dynamics/foundations/geometric-configuration-invariant/
aliases:
  - geometric configuration invariant
  - geometric configuration invariants
  - configuration invariant
  - configuration invariants
  - 构型不变量
related:
  - ref: dynamics/libration-point-orbits/floquet-multiplier
    relation: related
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-modal-method
    relation: related
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: orbits/formation-flight
    relation: related
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: related
  - ref: dynamics/numerical-methods/integral-invariant
    relation: related
  - ref: dynamics/libration-point-orbits/jacobi-integral
    relation: related
---

# 几何构型不变量（Geometric Configuration Invariant）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

几何构型不变量（geometric configuration invariant）是平动点周期轨道附近相对运动在 Floquet 坐标变换下的一组六维坐标。主星沿标称周期轨道运动，副星相对主星的线性化相对运动满足周期系数方程

$$\dot{\delta\mathbf{x}}=A(t)\delta\mathbf{x},\qquad A(t+T_p)=A(t),$$

其中 $T_p$ 为参考轨道周期。设 $\Phi(t,0)$ 为变分方程的基本解矩阵，$M=\Phi(T_p,0)$ 为单值矩阵。对 $M$ 做 Jordan 分解 $M=SJ_MS^{-1}$，其中 $S$ 的列为广义特征向量，$J_M=e^{J_RT_p}$。Floquet 定理给出分解

$$\Phi(t,0)=P(t)S\,e^{J_R t}\,(P_0S)^{-1},\qquad P(t+T_p)=P(t),$$

其中 $P(t)$ 为周期矩阵，$P_0=P(t_0)$ 为常矩阵，$J_R$ 为常矩阵。取 $P_0=I$、$t_0=0$，做坐标变换

$$\delta\mathbf{x}=P(t)S\mathbf{z}.$$

变换后系统化为常系数方程。无控时其解为

$$\mathbf{z}(t)=e^{J_R t}\mathbf{z}_0,$$

因此初始坐标 $\mathbf{z}_0$ 在无控相对运动中保持不变。称 $\mathbf{z}_0$ 为几何构型不变量。

一般相对构型写成

$$\delta\mathbf{x}(t)=V(t)\mathbf{z}_0,\qquad V(t)=P(t)Se^{J_R t}=\left[\mathbf{v}_1(t),\ldots,\mathbf{v}_6(t)\right],$$

即六个基向量 $\mathbf{v}_i(t)$ 的线性组合，权重为 $\mathbf{z}_0$ 的六个分量。$\mathbf{z}_0$ 是六维向量，不是单个标量。Bai、Yuan、Xu 先在圆与椭圆参考轨道上建立这一概念，2025 年的论文把它推广到晕轨道。它在无控相对运动中的作用类似轨道根数在单星运动中的作用：一组常数把整条运动参数化，给定主星标称轨道后，$\mathbf{z}_0$ 确定副星的相对运动\cite{baiOptimalImpulsiveFormation2025}。

类比只在功能层面成立。轨道根数来自二体问题的守恒量，几何构型不变量来自 Floquet 变换把周期时变系统化为常系数系统，只在无控线性化相对运动中严格不变。

## 从 Floquet 模态到不变量

在 Floquet 模态基底 $E(t)=P(t)S$ 下，相对运动写成 $\delta\mathbf{x}(t)=E(t)\mathbf{C}(t)$。即使无控，系数向量 $\mathbf{C}(t)=e^{J_R t}\mathbf{C}_0$ 也随时间变化，因为 $J_R$ 的非零对角元把不稳定与稳定模态的幅值随时间指数缩放，中心模态的对角元为零。直接以 $\mathbf{C}(t)$ 作规划变量，等于在每个时刻重复计入动力学的时间演化，重构问题仍然带着随时间变化的系数。

几何构型不变量的做法是把这一时间因子并入基底，定义 $V(t)=E(t)e^{J_R t}$，于是 $\delta\mathbf{x}(t)=V(t)\mathbf{z}_0$。$V(t)$ 不再周期，但它显式承载了各模态的指数增长、衰减与旋转，$\mathbf{z}_0$ 则保持不变。稳定与不稳定模态在 $V(t)$ 中的列分别收敛与发散，中心模态的列保持有界。相对构型因此有一个几何读法：六个基向量的加权和，权重是不变量。

名称中的几何指这种参数化方式。$\mathbf{z}_0$ 不是能量或动量这类物理守恒量，而是相对构型在 Floquet 基下的坐标。它的六个分量与 Floquet 模态同源，模态排序与归一化改变时，分量数值随之改变，不变量所描述的运动不变。

## 受控演化与重构参数化

施加外部轨道控制后，线性化方程变为

$$\dot{\delta\mathbf{x}}=A(t)\delta\mathbf{x}+B\mathbf{u},$$

变换得

$$\dot{\mathbf{z}}=J_R\mathbf{z}+\left[P(t)S\right]^{-1}B\mathbf{u}.$$

把解写成 $\mathbf{z}(t)=e^{J_R t}\mathbf{z}_0(t)$，代入上式得不变量的受控演化方程

$$\dot{\mathbf{z}}_0(t)=e^{-J_R t}\left[P(t)S\right]^{-1}B\mathbf{u}(t).$$

控制的作用完全体现为 $\mathbf{z}_0$ 随时间的变化。对 $N$ 次脉冲，设第 $k$ 次脉冲在 $t_k$ 施加，速度增量为 $\Delta\mathbf{v}_k$，则

$$\mathbf{z}_0(t_d)-\mathbf{z}_0(t_0)=\int_{t_0}^{t_d}e^{-J_R t}\left[P(t)S\right]^{-1}B\mathbf{u}(t)\,\mathrm{d}t=\sum_{k=1}^{N}e^{-J_R t_k}\left[P(t_k)S\right]^{-1}B\Delta\mathbf{v}_k.$$

重构轨迹由 $\mathbf{z}_0(t)$ 在重构区间上的泛函积分参数化，轨迹规划从逐时刻选择六个状态分量降为选择不变量在区间两端的取值与中间的演化路径。脉冲时刻同时出现在指数因子与周期矩阵中，轨迹对时刻的依赖是非线性的。

Bai、Yuan、Xu 2025 用泛函积分参数化重构轨迹，以变分法导出脉冲幅值与时刻的解析最优性条件，把优化变量最终压缩到脉冲时刻，得到一组局部最优解。该论文的数值算例报告计算时间下降 74%，能量代价同时低于传统方法。局部最优解集还可用于避碰重规划：检测到碰撞时从解集中换一组脉冲序列，不必重新求解完整优化问题\cite{baiOptimalImpulsiveFormation2025}。

在地月空间的 DRO 与晕轨道近距离[航天器编队飞行](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)任务中，这种低维参数化可用于重构与避碰规划，几何构型不变量因此成为 Floquet 分解之后衔接机动设计的一环。

## 适用边界

不变量来自线性化相对运动与 Floquet 变换，适用条件有三条。

参考轨道必须周期。$A(t)$ 的周期性是 Floquet 分解的前提，晕轨道与 DRO 等周期轨道满足这一条件，准周期轨道与 Lissajous 轨道不满足。

相对位移必须足够小。线性化忽略相对运动的非线性项，相对距离增大或重构时间拉长时，按不变量设计的轨迹需要用非线性传播或微分修正来修正，不变量只在标称解附近有效。

不变量只在无控时保持不变。外部控制、未建模摄动与线性化误差都会让 $\mathbf{z}_0(t)$ 漂移，受控重构正是利用这种漂移，而不是把它当作误差。

数值实现依赖具体系统与 Floquet 分解的归一化。论文算例取日地 L2 晕轨道，最大面外幅值 $A_z=125\,000$ km。用于地月系统的晕轨道或 DRO 时，需要按对应周期轨道重新计算单值矩阵、Floquet 分解与基向量，不变量本身的定义不变，数值与模态排序会变。跨算例比较分量数值时，应先统一归一化与排序约定。

## 概念辨析

与雅可比积分。雅可比积分是单个航天器在会合系中的能量型积分，沿任意轨迹守恒，见 [雅可比积分（Jacobi Integral）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)。几何构型不变量是相对运动在 Floquet 基下的六维坐标，只在无控线性化相对运动中守恒。两者的对象、维度与守恒条件都不同。

与积分不变量。积分不变量指相空间体积或微分形式在流作用下保持的性质，是流的整体性质，见 [积分不变量（Integral Invariant）](/glossary/dynamics/numerical-methods/integral-invariant/)。几何构型不变量是一个六维参数向量，不是相空间测度。

与不变流形。不变流形是在流作用下保持不变的集合，如稳定流形、不稳定流形与中心流形，见 [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)。几何构型不变量的基向量对应这些模态方向，但不变量本身是坐标，不是集合。

与 Floquet 乘子。Floquet 乘子是单值矩阵的特征值，给出各模态一圈的放大或衰减倍数，是稳定性判据，见 [Floquet 乘子（Floquet Multiplier）](/glossary/dynamics/libration-point-orbits/floquet-multiplier/)。几何构型不变量用同一套 Floquet 分解，目标却是相对构型的参数化与重构规划。

与轨道根数。轨道根数在二体问题中确定一条轨道。几何构型不变量在主星标称轨道给定的前提下确定一条相对运动，主星换轨道后需要重新计算，二者不是同一类量。

## 相关概念

- [Floquet 乘子（Floquet Multiplier）](/glossary/dynamics/libration-point-orbits/floquet-multiplier/)
- [单值矩阵与Floquet稳定性分析](/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Floquet模态法与平动点轨道保持](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [编队飞行（Formation Flight）](/glossary/orbits/formation-flight/)
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [积分不变量（Integral Invariant）](/glossary/dynamics/numerical-methods/integral-invariant/)
- [雅可比积分（Jacobi Integral）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
