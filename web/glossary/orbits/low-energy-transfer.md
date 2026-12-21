---
title: 低能转移（Low-Energy Transfer）
description: 相对 Hohmann 转移省能、耗时更长的地月转移轨道统称。省能机理有三条技术路线：不变流形、弱稳定边界与弹道捕获，文献中的低能判据有总 ΔV、瞬时偏心率、到达端二体能量三种。
keywords: 低能转移, Low-Energy Transfer, 不变流形, 弱稳定边界, 弹道捕获, 地月转移
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 低能转移（Low-Energy Transfer）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 低能转移详解 | 术语定义
  description: 相对 Hohmann 转移省能、耗时更长的地月转移轨道统称。省能机理有三条技术路线：不变流形、弱稳定边界与弹道捕获，文献中的低能判据有总 ΔV、瞬时偏心率、到达端二体能量三种。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 低能转移详解 | 术语定义
  description: 相对 Hohmann 转移省能、耗时更长的地月转移轨道统称。省能机理有三条技术路线：不变流形、弱稳定边界与弹道捕获，文献中的低能判据有总 ΔV、瞬时偏心率、到达端二体能量三种。
  image: /logo.png
permalink: /glossary/orbits/low-energy-transfer/
related:
  - ref: orbits/ballistic-lunar-transfer
    relation: related
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
  - ref: orbits/lmo
    relation: related
---

# 低能转移（Low-Energy Transfer）

## 定义与判据

低能转移是与 Hohmann 转移相比能量消耗较低、转移时间更长的地月转移轨道统称 \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010,ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}。文献中并存三种低能判据，引用时应指明：

- 代价判据：总 ΔV 低于同端点 Hohmann 转移。量级依端点而定：WSB 转移比 Hohmann 省约 18% \cite{belbrunoSunperturbedEarthtomoonTransfers1993}，典型省 80~270 m/s（\cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} 转引算例约 150 m/s。\cite{sousa-silvaFastEarthMoon2018} 约 80 m/s）。参照下限：Sweetser 估计 CR3BP 中 167 km 地球圆轨道 到 100 km 月球圆轨道的全局最小 ΔV 约 3.72 km/s。计入太阳摄动的低能转移可以低于这个 CR3BP 理论下限 \cite{andersonSurveyBallisticTransfers2012}。
- 几何判据：转移全程瞬时偏心率小于 1，即相对地球/月球始终保持二体束缚（椭圆）状态。Hohmann 转移到达月球附近时为双曲线速度，绝不可能被弹道捕获 \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010,xuConstructionLowenergyCislunar2013}。
- 到达端能量判据：接近月球时相对月球的二体（开普勒）能量由正转负 \cite{topputoOptimalTwoimpulseEarth2013a,parker2014low}，见[弹道捕获](/glossary/dynamics/foundations/ballistic-capture/)。

时间上，低能转移典型为 2.5~5 个月 \cite{belbrunoSunperturbedEarthtomoonTransfers1993,parker2014low}，对比 Hohmann 的约 3 天。

## 三条技术路线

低能转移不是单一技术，而是三条相互咬合的路线：

1. 不变流形路线（地月系内）：Conley \cite{conleyLowEnergyTransit1968} 建立平动点颈部区域的轨道分类（穿越/非穿越/渐近/周期轨道，流形是分界线）。Koon 等把日地、地月两个 CR3BP 的流形管在庞加莱截面内拼接，位置与速度均连续的轨迹即低能转移（\cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} 称其解决了困扰天体力学界十余年的理论问题）。纯地月系内的内部转移不需要太阳摄动，可在地月三体模型内定义 \cite{topputoOptimalTwoimpulseEarth2013a}。
2. WSB/外部路线：借月球借力飞出到地球弱稳定边界（约 4 倍地月距离），利用该区域的动力学敏感性以近零机动衔接月球 WSB 上的弹道捕获轨道 \cite{belbrunoSunperturbedEarthtomoonTransfers1993}。见[弱稳定边界转移轨道](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)。
3. 弹道捕获是到达端机制而非独立路线：WSB 转移与流形路线都以弹道捕获收尾：瞄准地月 L2 Lyapunov 轨道稳定流形管内部的区域，即构造被月球弹道捕获的轨道 \cite{rossDynamicalSystemsThreebody2022}。

三条路线由 Belbruno \cite{belbrunoWeakStabilityBoundary2010} 统一：一定能量范围内，次主天体 WSB 中的点就是 L1/L2 Lyapunov 轨道稳定流形上径向速度为零、相对次主天体开普勒能量为负的点。

## 不变流形管道与动力学通道

低能转移的数学核心是 CR3BP 中平动点周期轨道（Lyapunov 或 Halo 轨道）的稳定流形 $W^s$ 与不稳定流形 $W^u$。令 $\mathbf{X}_0$ 为周期轨道上一点，$\Phi(T, 0)$ 为其单值矩阵，其特征向量 $\mathbf{v}^s$（对应特征值 $|\lambda_s| < 1$）和 $\mathbf{v}^u$（对应 $|\lambda_u| > 1$）分别给出该点的稳定方向和不稳定方向。从周期轨道上每一点出发，沿 $\mathbf{v}^s$ 方向给一个小扰动并反向积分，即得稳定流形管上的一条轨道。沿 $\mathbf{v}^u$ 方向给扰动并正向积分，即得不稳定流形管上的一条轨道。整族轨道形成状态空间中的管状结构，即不变流形管（invariant manifold tube）。在会合坐标系中，不稳定管把月球附近的航天器排出，稳定管把远处的地球航天器吸入，设计的关键是在 Poincaré 截面上寻找稳定管与不稳定管的交叠区域\cite{andersonComparisonLowenergyLunar2013}。

### 弹道段（Ballistic Arc）

沿不变流形管飞行的弧段称为弹道段，航天器不施加推力，仅受天体引力作用。在 CR3BP 中沿弹道段雅可比常数守恒。完整的低能转移轨迹由弹道段与推力段交替拼接而成，推力段调节能量使不同系统或不同能量水平的流形在截面处匹配，见 Ren 等 2012 年的工作。

### 颈部穿越与瞬变通道

在零速度面的拓扑中，$L_1$ 和 $L_2$ 平动点是连接不同区域的关口。当雅可比常数满足 $C_2 < C < C_1$ 时，$L_1$ 处打开瞬变通道（transit gate），航天器可在地球区域和月球区域之间来往\cite{campanaLowenergyEarthMoon2024}。$C$ 进一步降低到 $C_3 < C < C_2$ 时，$L_2$ 处也打开，提供通往外部空间的通道。这些通道在状态空间中构成动力学通道（dynamical channel），既用于航天器转移设计，也解释太阳系中流星、彗星等的迁移\cite{belbrunoCaptureDynamicsChaotic2004}。

### 转移性（Transitability）

转移性由 Cox 等（2021）提出，是在给定低推力加速度、推力角和低推力哈密顿量组合下判断是否存在穿越 $L_1/L_2$ 通道可行轨道的二元指标。转移性为是表示无需高代价机动即可实现区域间穿越，为否则表示该参数组合下不可能，可作为低推力轨道搜索的初步筛查工具。

## 行星际超级高速公路与低能转移门户

行星际超级高速公路（Interplanetary Superhighway, IPS）是低能转移概念的行星际尺度推广，由 Lo 在 2002 年提出\cite{loInterPlanetarySuperhighwayOrigins2003}。它把不同三体系统（如日地系统与地月系统）的平动点轨道不变流形拼接起来，形成跨越内行星区域甚至延伸到外行星的低能量传输网络。典型过程是航天器进入日地 $L_1/L_2$ Halo 轨道的稳定流形管道，沿流形自然漂移至平动点轨道附近，再施加小脉冲在 Poincaré 截面上跳转到另一个三体系统的流形管，最终到达目标天体附近。脉冲只用于流形管之间换乘，大部分飞行里程是无推力滑行。NASA 的 Genesis 任务与 MAP（现名 WMAP）任务是 IPS 的实际应用。在地月尺度上，IPS 的对应概念常称为引力高速公路或地月低能转移通道。

低能转移门户（Low-Energy Transfer Gateway, LETG）是弱稳定边界转移中的具体概念，指在 DRO 捕获投影面上转移轨道与 DRO 捕获轨道实现机械能匹配的交汇区域\cite{wangMechanismAnalysisDRO2025}，从能量角度表征在哪里插入 DRO 最省燃料。

## 局限性

- 转移时间：低能转移通常需要 80 至 120 天（地月系），直接转移仅需 3 至 5 天，时间成本是限制工程应用的首要因素。
- 转移窗口：受日地月相对几何约束，通常每月只有数天可用。
- 数值敏感：流形管道区域尤其在颈部附近对初始条件极其敏感，小幅扰动会导致轨道急剧发散，增加导航和轨道确定的难度。
- 发射能量：某些方案在出发端要求较大的初始能量，例如进入弱稳定边界所需的大椭圆轨道。

## 分类

- 按轨迹几何 \cite{topputoOptimalTwoimpulseEarth2013a}：外部（exterior）转移远地点约 4 倍地月距离，且远地点须位于地心系第二或第四象限（x 轴取反日方向）。内部（interior）转移大部分在月球轨道以内，可借共振缩短时间。
- 按所用平动点 \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}：L1 点流形为内俘获型（始终在地月系内、时间较短）。L2 点流形为外俘获型（=WSB 路线、需太阳引力辅助、时间长）。
- 按穿越对象 \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}：LL1 穿越（最小能量转移）、LL1-Halo 穿越、LL2 穿越（内侧/外侧，外侧即 WSB）、LL2-Halo 穿越。
- 按任务剖面 \cite{parker2014low}：直接（3~6 天）、直接-staging（2~10 周）、直到地月 L1（1~5 周）、小推力（数月）、低能（2.5~4 个月）。

## 设计方法与数值

- 双脉冲全弹道解：全局最优 82.6 天、3769 m/s \cite{topputoOptimalTwoimpulseEarth2013a}。含一次月借力的外部转移 162 天、3775 m/s \cite{campanaLowenergyEarthMoon2024}。
- 三/四脉冲方案（EML1 Halo 到 GEO 方向）\cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024}：三脉冲能量最优 1.55 km/s/40 天。四脉冲 1.47 km/s/48 天：在不稳定流形速度极小点调向、极大点减速，Lambert 弧起止各一次机动。
- 单条稳定流形直连近地与近月轨道：总 ΔV 约 3921 m/s、62 天 \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}。
- 异系统流形拼接双层优化：拼接点脉冲最小约 12.6 m/s \cite{LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}。

## 任务应用

地月系：Hiten（1991，首个 WSB/弹道捕获转移）、GRAIL（2011，首个以低能转移为主任务段并直接实施月球轨道插入）、ARTEMIS（2010，低能转移到平动点轨道 \cite{foltaApplicationsMultibodyDynamical2012}；所用为近弹道转移，含统计修正与小确定机动）。日地系参照：Genesis。SMART-1 为小推力+WSB 概念的组合 \cite{parker2014low,rossDynamicalSystemsThreebody2022}。

## 术语变体对照

| 术语 | 含义 | 出处 |
|------|------|------|
| 低能转移轨道（LET） | 同低能转移。文献缩写 LET | \cite{fantinoNoteLibrationPoint2010} |
| 低能月球转移 | 2.5~4 个月、利用太阳引力的地月转移 | \cite{parker2014low} |
| 外部转移（exterior） | 远地点约 4 倍地月距离的低能转移 | \cite{topputoOptimalTwoimpulseEarth2013a} |
| 外俘获型 / 内俘获型 | 按所用平动点（L2/L1）划分 | \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023} |
| 三/四脉冲低能转移 | 流形速度极值点机动 + Lambert 弧拼接方案 | \cite{QiaoChenYuanDiYueL1DianDiNengZhuanYiGuiDaoSheJiYuYouHua2024} |
| 月球弹道转移轨道 | WSB 转移的别名（最小能量约 3787 m/s、约 100 天；载人登月因耗时长宜用 Hohmann） | \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016} |

## 相关概念

- [弱稳定边界转移轨道（Weak Stability Boundary Transfer Trajectory）](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [弹道捕获（Ballistic Capture）](/glossary/dynamics/foundations/ballistic-capture/)
- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [流形连接（Manifold Connection）](/glossary/orbits/manifold-connection/)
- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
- [低火星轨道（Low Mars Orbit, LMO）](/glossary/orbits/lmo/)
- [弹道逃逸（Ballistic Escape）](/glossary/dynamics/foundations/ballistic-escape/)
- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [不变流形管（Invariant Manifold Tube）](/glossary/dynamics/libration-point-orbits/flow-tube/)
- [弱稳定边界（WSB）](/glossary/dynamics/libration-point-orbits/wsb/)
- [零速度曲面（Zero-Velocity Surface）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [雅可比积分（Jacobi Integral）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [庞加莱截面（Poincaré Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [平动点（Libration Point）](/glossary/dynamics/libration-point-orbits/libration-point/)
- [会合坐标系（Synodic Frame）](/glossary/fundamentals/synodic-frame/)
- [Halo 轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [空间流形动力学（Space Manifold Dynamics）](/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
