---
title: 有限时间李雅普诺夫指数（Finite-Time Lyapunov Exponent）
description: 固定积分窗内相邻轨迹最大分离率的对数度量，由状态转移矩阵的最大奇异值给出。给出定义与前后向约定、与渐近指数和局部指数的关系、三条计算路径、FTLE 场脊线与拉格朗日相干结构的关系，并落到 ER3BP 的场结构差异与 DRO 低能转移的工程用法。
keywords: 有限时间李雅普诺夫指数, finite-time Lyapunov exponent, Finite-Time Lyapunov Exponent, FTLE, 有限时间指数, 拉格朗日相干结构, Lagrangian coherent structures, LCS, FTLE 场, 初始条件敏感, 非自治系统, 状态转移矩阵, 最大奇异值
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 有限时间李雅普诺夫指数（Finite-Time Lyapunov Exponent）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 有限时间李雅普诺夫指数详解 | 术语定义
  description: 固定积分窗内的最大分离率，由状态转移矩阵最大奇异值给出。涵盖定义、计算路径、FTLE 场、拉格朗日相干结构、DRO 低能转移用法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 有限时间李雅普诺夫指数详解 | 术语定义
  description: 固定积分窗内的最大分离率，由状态转移矩阵最大奇异值给出。涵盖定义、计算路径、FTLE 场、拉格朗日相干结构、DRO 低能转移用法。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/finite-time-lyapunov-exponent/
aliases:
  - finite-time Lyapunov exponent
  - FTLE
  - 有限时间李雅普诺夫指数
  - 有限时间指数
related:
  - ref: dynamics/libration-point-orbits/lyapunov-exponent
    relation: broader
  - ref: dynamics/foundations/cauchy-green-tensor-method
    relation: related
  - ref: fundamentals/stm
    relation: related
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: related
  - ref: dynamics/libration-point-orbits/separatrix
    relation: related
---

# 有限时间李雅普诺夫指数（Finite-Time Lyapunov Exponent）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

有限时间李雅普诺夫指数（finite-time Lyapunov exponent，FTLE）度量固定积分窗内相邻轨迹的最大分离率。对系统 $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},t)$，从 $t_0$ 时刻状态 $\mathbf{x}$ 出发的流映射记为 $\varphi_{t_0}^{t_0+T}$，定义

$$\sigma_{t_0}^{T}(\mathbf{x})=\frac{1}{|T|}\ln\left\|\frac{\partial\varphi_{t_0}^{t_0+T}(\mathbf{x})}{\partial\mathbf{x}}\right\|_2$$

右端的导数即状态转移矩阵 $\boldsymbol{\Phi}(t_0+T,t_0)$。矩阵范数取 L2 诱导范数，等于最大奇异值。用柯西-格林张量 $C=\boldsymbol{\Phi}^{\top}\boldsymbol{\Phi}$ 写作

$$\sigma_{t_0}^{T}(\mathbf{x})=\frac{1}{2|T|}\ln\lambda_{\max}(C)$$

两式是同一个量。取 $T>0$ 为前向时间，$T<0$ 为后向时间，分母取绝对值。同一条轨迹上取最大奇异值意味着指数只反映窗内最强的膨胀方向，与逐方向分解得到的一组指数不同。

指数依赖窗长 $|T|$，同一初值在不同窗口下的数值不同，跨文献比较之前先对齐窗长。非自治系统中流映射显含时间，指数还依赖起点时刻 $t_0$，同一初值在不同时刻出发得到不同数值。这两点是有限时间指数区别于渐近指数的全部来源，也是写作时必须交代的两个限定 \cite{shaddenDefinitionPropertiesLagrangian2005,chenTransferDistantRetrograde2025}。

## 与渐近指数、局部指数的关系

窗长趋于无穷时，上式对几乎所有初值收敛到李雅普诺夫谱中的最大指数，有限时间指数因此是渐近指数在有限窗口上的截断。窗口内的值随窗长振荡，不是动力学不变量，只有量级与符号在工程判断中有意义 \cite{guzzoTheoryApplicationsFast2023}。

局部李雅普诺夫指数用同一个表达式，区别在使用方式。它指单条轨迹上的一个标量，有限时间指数指同一个量在初值空间上逐点计算得到的分布。中文文献有时把最大指数、局部指数、有限时间指数混写，行文时按是否扫描初值空间区分。

窗长取一个轨道周期时，指数与单值矩阵乘子有换算关系。乘子给出各特征方向的增长倍数，取对数除以周期得该方向的增长率，与按最大奇异值算出的指数一般不等，只在矩阵正规时相等。两套数值不能互相替代。

## 计算

三条路径，按需要的量选用。

- 变分方程加状态转移矩阵：沿参考轨迹积分 $\dot{\boldsymbol{\Phi}}=\mathbf{Df}\,\boldsymbol{\Phi}$，在窗末端取 $\boldsymbol{\Phi}$ 的最大奇异值。在初值网格上逐点积分即得 FTLE 场，计算量随网格数线性增长，是工程上的标准做法 \cite{chenTransferDistantRetrograde2025}。
- 柯西-格林张量：构造 $C=\boldsymbol{\Phi}^{\top}\boldsymbol{\Phi}$ 并取最大特征值，按上面的第二式换算。与奇异值路径等价。数值实现多直接对 $\boldsymbol{\Phi}$ 做奇异值分解，显式构造 $C$ 会把条件数平方，详细步骤见柯西-格林张量方法词条。
- 有限幅值差分：从相距有限距离的两个初值各积分一个时段，取终点位移与初始位移之比的对数再除以时段。实现简单，得到的是有限幅值下的分离率，数值依赖扰动幅值，与无穷小极限不同。

实现上有三处取舍。

窗长：太短时脊线不成形，太长时不同初值的轨迹大量进入其他区域，场的高值区趋同。Chen 等 2025 比较 2:1 DRO 在两种模型下的稳定性时取 $2\pi$ 的窗，构造插入机动相空间的场时取 $20\pi$ 的后向窗 \cite{chenTransferDistantRetrograde2025}。

分辨率：典型场需要 $10^5$ 到 $10^6$ 条轨迹。Pérez-Palau 等 2015 用 Jet Transport 检测结构与分界 \cite{perez-palauToolsDetectStructures2015}。网格较稀时可用神经网络代理生成更密的场，Chen 等 2025 用两个隐藏层各 500 节点的反向传播网络拟合 FTLE，脊线与边界识别与数值积分一致，个别高值点的误差来自撞击地球或月球，不影响边界判读 \cite{chenTransferDistantRetrograde2025}。

前后向：前向窗给出初值附近轨迹在窗内向前分离的多寡，用来判断轨迹的去向。后向窗给出哪些初值会在窗内汇入该处，用来判断轨迹的来源。按 Haller 2001 的定义与 Shadden 等 2005 的说明，前向窗的脊线称 repelling LCS，近似稳定流形，后向窗的脊线称 attracting LCS，近似不稳定流形 \cite{hallerDistinguishedMaterialSurfaces2001,shaddenDefinitionPropertiesLagrangian2005}。

## FTLE 场与拉格朗日相干结构

在初值空间的一组点上逐点计算指数得到 FTLE 场。场中数值高且沿某个方向连续延伸的脊线即拉格朗日相干结构（Lagrangian coherent structures，LCS），把相空间划分为输运行为不同的区域，穿越脊线的轨迹与留在两侧的轨迹去向不同 \cite{shaddenDefinitionPropertiesLagrangian2005,hallerDistinguishedMaterialSurfaces2001}。

自治系统中，沿周期轨道或双曲轨迹充分长时间积分后，脊线落到稳定流形与不稳定流形上，两类结构的差别由积分方向区分。非自治系统中不变流形随起点时刻变化，不再是自治意义下的固定几何对象，脊线提供可计算的有限时间近似，这是它在椭圆限制性三体问题与星历模型中被采用的原因 \cite{gawlikLagrangianCoherentStructures2009,canalesUnderstandingFlowPlanetary2024}。脊线是场的几何特征，不是轨迹，也不保证对任意扰动与任意窗长都稳定存在。判读时同时交代积分窗、网格分辨率、模型层级。

## 非自治系统中的场结构

椭圆限制性三体问题用脉动会合坐标系，主天体距离与坐标系角速度随真近点角变化，系统显含时间，指数因此显含起点时刻。Chen 等 2025 对 2:1 DRO 的计算给出三条差异：同一轨道在 ER3BP 中的指数大于在 CR3BP 中，场的对应层在 $y$ 轴方向更长，ER3BP 的场多出 CR3BP 中没有的钩形区域，意味着进入或离开 DRO 的机会更多 \cite{chenTransferDistantRetrograde2025}。差异的主要来源是月球轨道的偏心率，指数随偏心率增大而增大。同一个窗口在两种模型下给出不同数值，用 CR3BP 的场指导 ER3BP 或星历模型设计时要重新计算。

## 地月空间用法

DRO 低能转移。DRO 线性稳定，自身没有可用的稳定流形与不稳定流形，按 DRO 自身流形拼接的转移没有可用对象，既有做法借用 L1/L2 Lyapunov 轨道等其他不稳定轨道的流形。Chen 等 2025 改从插入机动一侧入手，把机动本身当作相空间初值：相空间由 DRO 上的插入点、机动大小、两个方向角构成，平面 DRO 的机动限制在会合系 $xy$ 平面内，按插入点分别处理后降为机动大小与方向两维，在网格上做后向积分得到 FTLE 场 \cite{chenTransferDistantRetrograde2025}。场中不同区域对应不同转移行为，可分出直接转移、近月飞越型、平动点过渡型、地月空间内低能转移型。机动沿或逆局部速度方向时更容易得到低能转移，垂直局部速度方向机动对应更高代价。机动较小时相对方向的影响大，机动较大时绝对方向的影响大。

数值结论按来源论文：百天以内的转移，插入机动从超过 300 m/s 降到 72 m/s，原文表 1 记 72.5 m/s，对应深空机动 244.1 m/s，合计 316.6 m/s。百天以上的转移，插入机动从约 100 m/s 降到约 10 m/s。把地月空间内的低能段与日地 L2 平动点 Lyapunov 轨道的不稳定流形在距地球 960 000 km 的庞加莱截面上拼接后，插入机动 14.8 m/s，深空机动 22.6 m/s，转移时长 502 天。原文把 EL2 写作 Sun-Earth L2，截面以到地球的距离定义，拼接在 ER3BP 设计一节完成。这些数值是 ER3BP 设计结果，星历模型下还需优化与修正 \cite{chenTransferDistantRetrograde2025}。

流场分区。用 FTLE 场识别低能通道与设计空间区域，在木星系与地月系的分析中都有应用，脊线两侧的轨迹在捕获、逃逸、穿越等行为上不同 \cite{canalesUnderstandingFlowPlanetary2024,shortLagrangianCoherentStructures2014}。

## 概念辨析

与李雅普诺夫指数。有限时间指数是同一表达式在有限窗口上的取值，窗长趋于无穷回到渐近谱。写作时不能把有限窗的数值当作系统的不变量。

与局部李雅普诺夫指数。两者用同一个范数表达式，区别是单条轨迹上的标量还是初值空间上的场。文献里的最大李雅普诺夫指数多指渐近谱中的最大者，不是有限窗口的值。

与快速李雅普诺夫指标。快速指标取窗内增长对数的上确界，是判据型指标，数值依赖参考值。有限时间指数是按窗长时间平均的分离率，两者不是同一个量。

与 Floquet 乘子、[稳定性指数（Stability Index）](/glossary/dynamics/libration-point-orbits/stability-index/)。乘子是单值矩阵的特征值，稳定性指数是无量纲的乘子组合。有限时间指数按最大奇异值给出，与按乘子逐方向换算的增长率一般不等。

与不变流形、分界线。不变流形是自治系统里严格的几何对象，分界线是二维相空间中流形管构成的分界。有限时间指数的脊线是有限时长内的近似，在非自治系统中替代前两者承担分区功能。

同名辨析。有限时间李雅普诺夫指数与李雅普诺夫稳定性、李雅普诺夫函数无关，后两者判的是平衡点或闭轨在扰动下是否稳定，判据里没有指数增长率。

## 相关概念

- [李雅普诺夫指数（Lyapunov Exponent）](/glossary/dynamics/libration-point-orbits/lyapunov-exponent/)
- [柯西-格林张量方法（Cauchy-Green Tensor Method）](/glossary/dynamics/foundations/cauchy-green-tensor-method/)
- [状态转移矩阵（State Transition Matrix）](/glossary/fundamentals/stm/)
- [变分方程（Variational Equation）](/glossary/fundamentals/variational-equation/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [分界线（Separatrix）](/glossary/dynamics/libration-point-orbits/separatrix/)
- [单值矩阵（Monodromy Matrix）](/glossary/dynamics/libration-point-orbits/monodromy-matrix/)
- [庞加莱截面（Poincaré Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [椭圆限制性三体问题（ER3BP）](/glossary/dynamics/libration-point-orbits/er3bp/)
- [远距离逆行轨道（Distant Retrograde Orbit）](/glossary/orbits/distant-retrograde-orbit-dro/)
