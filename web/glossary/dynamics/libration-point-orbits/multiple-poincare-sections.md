---
title: 多重庞加莱截面（Multiple Poincaré Sections）
description: 用多张截面把二维不变环面切成多段，在每张截面上以截断傅里叶级数表示一维不变闭曲线，再由段间映射与牛顿迭代联立求解、借同伦延拓扩成整族的纯数值方法。覆盖长积分不稳定的动机、Lissajous 半周期四截面与拟晕垂直截面的选面策略、日地 L2 算例与计算量对比，以及只适用于二维不变环面的限制。
keywords: 多重庞加莱截面, Multiple Poincaré Sections, 多截面法, multiple sections, 不变环面, 不变闭曲线, 截断傅里叶级数, 同伦延拓, 准周期轨道, 拟晕, Lissajous, 地月空间
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 多重庞加莱截面（Multiple Poincaré Sections）
  desc: 多截面切分不变环面，逐段解闭曲线并联立扩族。
  image: /logo.png
og:
  title: 多重庞加莱截面详解 | 术语定义
  description: 用多张截面把二维不变环面切成多段，逐段以截断傅里叶级数表示不变闭曲线，再由段间映射与牛顿迭代联立求解。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 多重庞加莱截面详解 | 术语定义
  description: 用多张截面把二维不变环面切成多段，逐段以截断傅里叶级数表示不变闭曲线，再由段间映射与牛顿迭代联立求解。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/multiple-poincare-sections/
aliases:
  - Multiple Poincaré Sections
  - Multiple Poincaré Sections Method
  - 多截面法
  - multiple sections
related:
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-map
    relation: related
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: fundamentals/lindstedt-poincare-method
    relation: related
  - ref: dynamics/numerical-methods/continuation
    relation: related
  - ref: orbits/lissajous-orbit
    relation: related
  - ref: orbits/quasi-halo-orbit
    relation: related
---

# 多重庞加莱截面（Multiple Poincaré Sections）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

多重庞加莱截面是一种求[圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)准周期轨道族的纯数值方法。它不把一条轨道一次积分满一个周期，而用若干张截面把二维不变环面切成多段，在每张截面上把环面的截痕表示成一维不变闭曲线，用截断傅里叶级数参数化。相邻截面之间的映射把一条闭曲线约束到下一条，全部截面的傅里叶系数放进同一个牛顿迭代联立求解，再由同伦延拓从单条轨道扩到整族\cite{kolemenMultiplePoincareSections2012}。

方法把找环面的问题转化为找一组闭曲线的问题，每条闭曲线是环面与一张截面的交线，一组闭曲线拼起来才是完整的二维环面。

## 单截面方法的困难

单张截面也能求不变环面。选取与参考周期轨道速度方向接近垂直的截面，把环面在该截面上的截痕写成闭曲线，从曲线采样点出发积分到下一次穿越同一截面，要求落点仍在曲线上，迭代修正傅里叶系数即可。

困难在积分弧长。单截面法要积分参考周期轨道的一个周期才回到截面，弧段长，非线性误差累积快，靠近混沌区的初值容易发散。单条闭曲线又只是环面的一个切片，求出它不直接给出相邻切片，延拓要另做处理。

多重截面法把长弧段切成几段短的。每张截面只负责解一条闭曲线，积分只到下一张截面为止，误差来不及放大，收敛域随之扩大。代价是未知量随截面数增加，段间映射与角度参数要单独处理\cite{kolemenMultiplePoincareSections2012}。

## 计算流程

1. 选面与切分。按准周期族的几何选若干截面，使环面与每张截面横截相交，并把环面切成首尾相接的段。

2. 闭曲线的傅里叶表示。第 $i$ 张截面上的不变闭曲线 $\gamma_i(\theta)$ 展开为截断傅里叶级数，$\theta$ 是曲线上的角度参数：

    $$\gamma_i(\theta)=\frac{\mathbf{a}_{i,0}}{\sqrt{2}}+\sum_{n=1}^{n_{\max}}\left[\mathbf{a}_{i,n}\cos(n\theta)+\mathbf{b}_{i,n}\sin(n\theta)\right]$$

    其中 $\mathbf{a}$、$\mathbf{b}$ 是六维系数向量，分别对应三个位置分量与三个速度分量，示例取 $n_{\max}=20$。

3. 段间映射与残差。把第 $i$ 张截面上的采样点积分到第 $i+1$ 张截面，得到映射 $\mathbf{X}_0\mapsto\varphi(\tau,\mathbf{X}_0)$，其中 $\mathbf{X}_\tau=\varphi(\tau,\mathbf{X}_0)$ 是落点状态的拼接向量，$\tau$ 为从出发截面到下一张截面的穿越时刻。环面不变的要求是，映射后的点仍落在第 $i+1$ 张截面的同一条闭曲线上。全部落点与对应闭曲线的偏差写成

    $$\mathbf{F}(\mathbf{Q})=\mathbf{X}_\tau-A_{\theta_\tau}\mathbf{Q}$$

    $\mathbf{Q}$ 是全部截面傅里叶系数的拼接向量，$A_{\theta_\tau}$ 是离散傅里叶矩阵，$\theta_\tau$ 是落点投影到闭曲线上的角度。

4. 牛顿迭代联立求解。以 $\mathbf{F}(\mathbf{Q})=\mathbf{0}$ 为目标做牛顿迭代，雅可比矩阵由各段映射的变分积分拼成。所有截面的系数同时修正，初值足够接近时收敛是二阶的。

5. 同伦延拓扩族。以一条轨道为起点，用已算轨道的傅里叶系数做多项式外推，预测下一个延拓点的系数，再回到第 4 步。步长按上一步是否收敛自适应调整，收敛则放大，不收敛则回退缩小。如此从单条轨道扩到整族。

## 选面策略

截面选取决定方法能否收敛，判据是横向性，与[庞加莱截面](/glossary/dynamics/libration-point-orbits/poincare-section/)词条的选面原则一致。Lissajous 族与拟晕族的几何不同，截面构造也不同。

Lissajous 族用平行截面。CR3BP 关于 $z=0$ 平面镜像对称，截面可限制在平面一侧。半周期取四张平行于 $z=0$ 的截面，两张在 $z=0$、两张在 $z=z_{\mathrm{fixed}}$，每层按向上与向下穿越各取一张。全周期由两个镜像的半周期衔接而成。前一半周期的四张依次是 $z=0$ 向上、$z=z_{\mathrm{fixed}}$ 向上、$z=z_{\mathrm{fixed}}$ 向下、$z=0$ 向下，后一半周期镜像为 $z=0$ 向下、$z=-z_{\mathrm{fixed}}$ 向下、$z=-z_{\mathrm{fixed}}$ 向上、$z=0$ 向上。衔接处与首尾闭合处各共用一次穿越，独立的截面共六张。论文把 $t=T$ 回到起始截面的闭合检查计作第七张，故全周期按七张截面计。$z_{\mathrm{fixed}}$ 取 $z$ 向最大位移的一半，使轨迹与截面处处横截。这类族的截面彼此平行，角度参数取截面内的极角 $\theta=\tan^{-1}[(y-y_h)/(x-x_h)]$，$(x_h,y_h)$ 为参考周期轨道与截面的交点。

拟晕族用垂直截面。环面在空间中扭转，平行截面无法处处横截，改用垂直于晕轨道速度方向的平面：

$$0=[\mathbf{x}_h(t_i)-\mathbf{x}_{qh}(\tau_i)]\cdot\dot{\mathbf{x}}_h(t_i)$$

沿轨道等时间间隔取十次穿越，$t_i=iT/9$，$i=0,1,\dots,9$，$T$ 为晕轨道周期。$t_0$ 与 $t_9$ 落在晕轨道的同一相位，两张截面是同一平面，首尾两次穿越共用一条闭曲线，九张不同的平面把环面切成九段。角度参数取 $\tan^{-1}(\dot z/\dot y)$。

横截条件不满足时，积分点可能不再回到同一截面，联立系统直接失效。加密采样救不回与截面相切的流形，这一点与其他截面方法相同。

## 算例与计算量

日地 L2 处 $\mu=3.0404\times10^{-6}$ 的 CR3BP 中，Lissajous 族与拟晕族全族用该方法算完，2.15 GHz Intel Pentium 单核耗时三分钟。初值取自对应周期轨道的线性近似，扰动量 $\kappa$ 取 $10^{-6}$ 量级\cite{kolemenMultiplePoincareSections2012}。

对比两条半解析路线。Lindstedt-Poincaré 构造把解展开为振幅的幂级数，收敛半径有限，换一个轨道族要重写一套展开代码，实现成本高\cite{gomezQuasihaloOrbitsAssociated1998,kolemenMultiplePoincareSections2012}。Gómez 与 Mondelo 的精细傅里叶分析能算出整族，但计算慢到必须放到并行机群上\cite{kolemenMultiplePoincareSections2012}。多重截面法不需要为每个族重写代码，内存占用也小。

方法还能指定准周期轨道的周期、尺寸、能量，这是打靶类方法难以做到的。对编队飞行任务，周期可控意味着各航天器可按同一周期保持相对构型。

## 从 CR3BP 到星历模型

CR3BP 解要换到星历模型所用的惯性系。换系时先把坐标原点从日地质心移到地月质心，避免日地距离把微小误差放大，再按会合系与惯性系的旋转关系换算位置与速度。以换算后的轨道为初值，在 DE-406 星历下用配点法求自然轨道，离散格式取 Simpson 公式，用牛顿法解配点方程组。

Kolemen 等与多重打靶法做了对比，两者所得结果与耗时相近。多重打靶在地月系这类更难算例上有已知的收敛问题，配点法可能更稳，严格对比留作后续工作\cite{kolemenMultiplePoincareSections2012}。

## 局限

- 只处理二维不变环面，即平动点四维中心流形中的环面。三维以上环面的截面表示要另一套方法，见[庞加莱映射](/glossary/dynamics/libration-point-orbits/poincare-map/)词条对高维映射与字形表示的讨论\cite{haapalaRepresentationsHigherdimensionalPoincare2014}。

- 需要一条周期轨道作基底，初值来自其线性近似。扰动量过大时牛顿迭代不收敛，族的首条轨道要靠别的办法给出。

- 角度参数化要求闭曲线上一点对应唯一参数。截痕形状复杂时，$\tan^{-1}$ 参数会失效，需换成弧长比一类参数。

- 傅里叶截断阶数决定精度上限。截痕越不规则，达到同等精度所需阶数越高，未知量随截面数与阶数相乘增长。

- 方法给出环面上的解，不直接给出稳定性指标。稳定性与不变流形仍需在闭曲线与段间映射上另行线性化。

## 相关概念

- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)

- [庞加莱映射（Poincaré Map / Poincaré Return Map）](/glossary/dynamics/libration-point-orbits/poincare-map/)

- [不变环面与准周期轨道（Invariant Torus & Quasi-Periodic Tori）](/glossary/fundamentals/invariant-torus/)

- [Lindstedt-Poincaré 方法（Lindstedt-Poincaré Method）](/glossary/fundamentals/lindstedt-poincare-method/)

- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)

- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)

- [拟晕轨道（Quasi-Halo Orbit）](/glossary/orbits/quasi-halo-orbit/)

- [微分修正（Differential Correction）](/glossary/dynamics/numerical-methods/differential-correction/)
