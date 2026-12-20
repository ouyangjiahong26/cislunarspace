---
title: 模态分解（Modal Decomposition）
description: 把参考轨道附近线性化相对运动按 Floquet 谱分解为一组独立模态的方法。周期参考轨道由单值矩阵特征分解给出，拟周期参考轨道在准周期上近似周期化后推广。覆盖不稳定、稳定、中心三类模态的几何含义、2:1 DRO 的一周期加两拟周期模态结构，以及模态分解在编队设计与轨道保持中的用法。
keywords: 模态分解, Modal Decomposition, modal decomposition, Floquet 模态分解, 相对运动, 基础解集, 周期轨道, 准周期轨道, 拟周期轨道, 单值矩阵, Floquet 乘子, DRO, 编队飞行
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 模态分解（Modal Decomposition）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 模态分解详解 | 术语定义
  description: 线性化相对运动按 Floquet 谱分解为独立模态，覆盖周期与拟周期参考轨道两种情形，以及 DRO 编队与轨道保持中的用法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 模态分解详解 | 术语定义
  description: 线性化相对运动按 Floquet 谱分解为独立模态，覆盖周期与拟周期参考轨道两种情形，以及 DRO 编队与轨道保持中的用法。
  image: /logo.png
permalink: /glossary/dynamics/foundations/modal-decomposition/
aliases:
  - modal decomposition
  - Floquet modal decomposition
  - Floquet 模态分解
related:
  - ref: dynamics/foundations/fundamental-solution-set
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-multiplier
    relation: related
  - ref: dynamics/libration-point-orbits/monodromy-matrix
    relation: related
  - ref: dynamics/libration-point-orbits/floquet-modal-method
    relation: related
  - ref: dynamics/libration-point-orbits/center-manifold
    relation: related
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: dynamics/libration-point-orbits/arnold-tori
    relation: related
---

# 模态分解（Modal Decomposition）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

模态分解（modal decomposition）是把参考轨道附近的线性化相对运动按 Floquet 谱分解为一组独立模态的方法。周期参考轨道上，它由单值矩阵的特征分解给出。拟周期参考轨道上，它在准周期上把动力学近似为周期系统后按同一套特征分解推广。每个模态有独立的增长、衰减或振荡行为，任意相对运动可表示为一组模态的线性组合\cite{yangCloseRelativeMotion2023,burnettModalDecompositionSpacecraft2021}。模态分解给出相对运动的自然基底，编队构型设计、交会停泊轨道选择、模态控制都从这套基底出发。

## 周期参考轨道上的模态分解

设参考轨道为周期 $T$ 的解 $\mathbf{x}^\ast(t)$，相对状态 $\boldsymbol{\xi}$ 的线性化方程为

$$
\dot{\boldsymbol{\xi}}=A(t)\boldsymbol{\xi},
\qquad
A(t+T)=A(t).
$$

Floquet 定理给出基本解矩阵的分解

$$
\Phi(t,0)=P(t)e^{Kt},
\qquad
P(t+T)=P(t),
$$

其中 $K$ 为常数矩阵，单值矩阵 $M=\Phi(T,0)=e^{KT}$。对 $M$ 做特征分解 $M\mathbf{v}_i=\lambda_i\mathbf{v}_i$，取 $\lambda_i=e^{\rho_iT}$，第 $i$ 个模态为

$$
\boldsymbol{\xi}_i(t)=P(t)\mathbf{v}_i e^{\rho_i t}.
$$

当 $M$ 在 $\lambda_i$ 处有非平凡 Jordan 块时，$\mathbf{v}_i$ 换成广义特征向量，模态多一个多项式因子，形如 $P(t)(\mathbf{v}_i+t\mathbf{w}_i)e^{\rho_it}$，其中 $\mathbf{w}_i$ 为广义特征向量。

$P(t)$ 是周期矩阵，所以模态每隔一个周期只差因子 $\lambda_i$。按乘子模长与单位圆的关系，六个模态分为三类\cite{gomezDynamicsMissionDesign2001Vol1,meyerIntroductionHamiltonianDynamical2017}。

| 乘子 | 模态 | 相对运动 |
| --- | --- | --- |
| $\lvert\lambda_i\rvert>1$ | 不稳定 | 每个周期放大，指数发散 |
| $\lvert\lambda_i\rvert<1$ | 稳定 | 每个周期衰减，指数收敛 |
| $\lvert\lambda_i\rvert=1$ | 中心 | 单重时振荡或拟周期，广义特征向量方向线性增长 |

单位圆上的乘子只有单重且没有非平凡 Jordan 块时，模态才有界振荡或拟周期。乘子 $1$ 的广义特征向量给出随时间线性增长的解，2:1 DRO 去掉的发散解属于这种情形，判据细节见[Floquet 乘子（Floquet Multiplier）](/glossary/dynamics/libration-point-orbits/floquet-multiplier/)。

周期参考轨道的模态与相对运动的几何形态有一一对应\cite{yangCloseRelativeMotion2023}。

- 相位方向。平凡乘子 $\lambda=1$ 的一个特征向量沿参考轨道的切向，对应同一轨道上不同相位的航天器。该模态仍是周期解。
- 周期方向。圆形限制性三体问题中的周期轨道族是一维的，邻近轨道通常周期不同。同一个乘子 $1$ 的广义特征向量对应这种周期改变，线性化后给出随时间增长的解。二体问题的 HCW 与 TH 方程里，半长轴差同样给出沿迹漂移项，有界相对运动要求半长轴一致，此时解才是周期解。三体的差别在于周期方向来自周期轨道族的乘子结构，二体只有半长轴决定周期。
- 稳定与不稳定流形。圆外实乘子与圆内实乘子给出指数发散与收敛的解，特征向量是流形在轨道上的局部切向。
- 中心流形。单位圆上的非平凡乘子给出有界振荡，模态的周期部分叠加参考轨道运动后形成拟周期解。

在 2:1 DRO 上，单值矩阵有两对单位模共轭乘子和一对实单位乘子。去掉随时间增长的发散解后，五个有界解按周期分量归并为三个模态：一个平面周期模态，一个平面拟周期模态，一个法向拟周期模态。任意有界相对运动写成一个周期模态与两个拟周期模态的线性组合\cite{yangCloseRelativeMotion2023,YangChiHangYuanJuChiNiXingGuiDaoShangDeJinJuChiZiRanJiShouKongBianDui2023}。Yang 等对每个模态引入参数化，把非解析的周期部分展开为截断 Fourier 级数，使基础解集写成统一表达式。对中心模态，$\rho=\mathrm{i}\alpha/T$（可相差 $2\pi\mathrm{i}/T$ 的整数倍），$P(t)\mathbf{v}_i$ 以 $T$ 为周期，模态由角频率 $\alpha/T$ 的振荡与 $T$ 周期的调制叠加而成，其周期部分同样按截断 Fourier 级数表示。

## 拟周期参考轨道上的推广

拟周期参考轨道不闭合，但局部线性化矩阵是几乎周期的，存在准周期 $T$ 使 $A(t)\approx A(t+T)$。Burnett 与 Schaub 取最接近的周期部分，在一个准周期上对 $A(t)$ 的周期部分做 Fourier 采样，用状态转移矩阵得到单值矩阵，再按 Floquet 变换

$$
P(t)=\Phi(t,t_0)e^{-\Lambda(t-t_0)},
\qquad
\Lambda=\frac{1}{T}\ln\Phi(t_0+T,t_0)
$$

把相对状态变换到 $\mathbf{z}=P^{-1}\boldsymbol{\xi}$。在 $\mathbf{z}$ 坐标下，未受扰系统的动力学是常系数线性系统，模态为 $\mathbf{z}_i=c_i\boldsymbol{\nu}_ie^{\eta_it}$，$\boldsymbol{\nu}_i$ 与 $\eta_i$ 是 $\Lambda$ 的特征向量与特征值。非周期部分 $\delta A(t)$ 变换为 $\delta\Lambda(t)$，只作为小扰动处理。特征值与特征向量在一个准周期到下一个准周期变化小的模态称为持久模态，对 $\delta\Lambda$ 不敏感的模态称为鲁棒模态。持久且鲁棒的模态可以在多个准周期内近似跟随，偏差用小幅修正机动消除。该文在 162173 Ryugu 的拟周期晨昏轨道上演示了这条路线\cite{burnettModalDecompositionSpacecraft2021}。

这条路线在准周期上把系统近似为周期系统，不把参考轨道显式写成不变环面的两个角变量。环面角变量上的相对运动参数化是另一条路线，见[不变环面与准周期轨道](/glossary/fundamentals/invariant-torus/)与[展开映射（Expansion Maps）](/glossary/dynamics/foundations/expansion-maps/)。两条路线都给出相对运动的模态式描述，适用条件与计算方式不同。

## 与相邻概念的关系

与基础解集。基础解集是模态分解的结果：分解给出基底，基础解集是这组基底的显式解。2:1 DRO 的五个有界独立解归并为上节的一个周期模态与两个拟周期模态，另有第六个发散解，见[基础解集（Fundamental Solution Set）](/glossary/dynamics/foundations/fundamental-solution-set/)。

与 Floquet 乘子和单值矩阵。模态分解的输入是单值矩阵及其特征分解，乘子决定模态属于不稳定、稳定还是中心类。单值矩阵的构造与数值计算见[单值矩阵与Floquet稳定性分析](/glossary/dynamics/libration-point-orbits/monodromy-matrix/)，乘子的性质见[Floquet 乘子（Floquet Multiplier）](/glossary/dynamics/libration-point-orbits/floquet-multiplier/)。

与 Floquet 模态法。模态分解是分析工具，Floquet 模态法是把分解结果用于轨道保持的控制策略：把偏差投影到模态基底，只消去指数增长的不稳定分量。前者回答相对运动由哪些模态组成，后者回答按哪个模态施加控制，见[Floquet模态法与平动点轨道保持](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)。

与中心流形和不变环面。中心模态对应参考轨道中心流形上的有界运动。拟周期模态的轨迹在相空间中密布于不变环面，环面参数化与模态分解是描述同一类相对运动的两种语言，见[中心流形与法向双曲不变流形](/glossary/dynamics/libration-point-orbits/center-manifold/)。

## 应用

编队与交会设计从模态分类开始。先按乘子分清哪些解有界、哪些发散，再在有界模态上选构型。2:1 DRO 的平面周期模态位于目标航天器单侧，适合作交会停泊轨道。两个拟周期模态给出有界的绕飞区域，可设计准椭圆绕飞编队\cite{yangCloseRelativeMotion2023}。

轨道保持按模态施加控制。不稳定模态支配长期误差发散，只消去该分量就能以较低代价维持参考轨道，脉冲间隔由误差重新累积到阈值的时间决定。这条思路在平动点轨道上发展为 Floquet 模态法。

拟周期或慢变环境下，模态分解用于制导。挑选持久且鲁棒的模态作为目标运动，航天器按模态初始条件出发，在偏差超出线性化有效范围前用短时修正机动更新，避免连续反馈控制\cite{burnettModalDecompositionSpacecraft2021}。

## 相关概念

- [基础解集（Fundamental Solution Set）](/glossary/dynamics/foundations/fundamental-solution-set/)
- [Floquet 乘子（Floquet Multiplier）](/glossary/dynamics/libration-point-orbits/floquet-multiplier/)
- [单值矩阵与Floquet稳定性分析](/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [Floquet模态法与平动点轨道保持](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [中心流形与法向双曲不变流形（Center Manifold & NHIM）](/glossary/dynamics/libration-point-orbits/center-manifold/)
- [不变环面与准周期轨道（Invariant Torus & Quasi-Periodic Tori）](/glossary/fundamentals/invariant-torus/)
- [阿诺德环面（Arnold Tori）](/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [展开映射（Expansion Maps）](/glossary/dynamics/foundations/expansion-maps/)

## 参考文献

- Yang, C., Wang, M., Zhang, H. Close Relative Motion on Distant Retrograde Orbits. Chinese Journal of Aeronautics, 2023, 36(3): 335-356.
- 杨驰航, 符弘岚, 张皓. 远距离逆行轨道上的近距离自然及受控编队. 航空学报, 2023, 44(5): 229-241.
- Burnett, E. R., Schaub, H. Modal Decomposition of Spacecraft Relative Motion in Quasi-Periodic Orbits. AAS/AIAA Astrodynamics Specialist Conference, AAS 20-506, 2021. 公开副本见[论文 PDF](https://www.hanspeterschaub.info/Papers/Burnett2020a.pdf)。
