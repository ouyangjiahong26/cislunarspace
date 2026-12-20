---
title: 庞加莱截面（Poincaré Section / Surface of Section）
description: 连续动力系统相空间中用于降维与可视化的低维子流形。与雅可比常数等能量积分联用可将 CR3BP 等保守系统的有效维数降低 2 维。覆盖位置超平面（y=0、x=1−μ）、事件型截面（近星点 ρ̇=0, ρ̈>0）与伪弧长超平面等构造，说明 m:n 共振轨道在近星点截面上的 m 点循环，并以横向性解释固定坐标截面为何在流形图上出现断点。应用于平动点轨道族辨识、转移初值筛选、天基态势感知搜索面。
keywords: 庞加莱截面, Poincaré Section, Surface of Section, SOS, 相空间降维, 雅可比常数, 近星点截面, 平动点轨道, 不变流形, 庞加莱搜索面, 天基态势感知, 共振轨道, 横向性, 地月空间
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-15
wechatShare:
  title: 庞加莱截面（Poincaré Section / Surface of Section）
  desc: 连续动力系统相空间的低维子流形。与雅可比常数联用降维 2 维，共振轨道在截面上呈多点循环。
  image: /logo.png
og:
  title: 庞加莱截面（Poincaré Section）详解 | 术语定义
  description: 连续动力系统相空间中用于降维与可视化的低维子流形。与雅可比常数等能量积分联用可将 CR3BP 等保守系统的有效维数降低 2 维。覆盖位置超平面、事件型截面与伪弧长超平面等构造，说明 m:n 共振轨道在近星点截面上的 m 点循环，并以横向性解释固定坐标截面为何在流形图上出现断点。应用于平动点轨道族辨识、转移初值筛选、天基态势感知搜索面。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 庞加莱截面（Poincaré Section）详解 | 术语定义
  description: 连续动力系统相空间中用于降维与可视化的低维子流形。与雅可比常数等能量积分联用可将 CR3BP 等保守系统的有效维数降低 2 维。覆盖位置超平面、事件型截面与伪弧长超平面等构造，说明 m:n 共振轨道在近星点截面上的 m 点循环，并以横向性解释固定坐标截面为何在流形图上出现断点。应用于平动点轨道族辨识、转移初值筛选、天基态势感知搜索面。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/poincare-section/
aliases:
  - Poincaré 截面
  - Poincare 截面
  - perigee Poincaré section
  - perigee Poincare section
  - perigee section
  - 近地点截面
  - 近地点庞加莱截面
related:
  - ref: observation/space-threat-assessment
    relation: related
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
---

# 庞加莱截面（Poincaré Section / Surface of Section）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

庞加莱截面（Poincaré section，又称截面 surface of section、SOS）是相空间中一个低维子流形 $\Sigma$，用于把连续动力系统的轨道约化为离散点列。经典定义：对自治流 $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x})$，$\mathbf{x}\in\mathbb{R}^N$，取一个 $N-1$ 维超曲面 $\Sigma$，记录轨道每次沿同一方向（单侧截面）穿越 $\Sigma$ 时的交点。这些交点构成的集合即为庞加莱截面图。当系统具有能量积分（如 CR3BP 的 [雅可比常数](/glossary/dynamics/libration-point-orbits/jacobi-integral/) $C$）时，相流被等能面约束，与截面联用共降 2 维：CR3BP 平面问题降为二维、空间问题降为四维\cite{henripoincareMethodesNouvellesMecanique1892,henonNumericalExplorationRestricted1969,haapalaRepresentationsHigherdimensionalPoincare2014}。

截面只是切面，与之配套的首次回归映射 $P:\Sigma\to\Sigma$ 才是 [庞加莱映射](/glossary/dynamics/libration-point-orbits/poincare-map/)。两者在文献中常混称，但严格区分截面（几何对象）与映射（离散动力系统）有助于厘清概念。

## 截面构造的三大类

### 1. 位置超平面截面

最常用的一类，$\Sigma$ 取为某一坐标等于常数的平面。在 CR3BP 会合系中典型选择：

- $y=0$ 截面：记录轨道穿过主天体连线时的状态，常配合 $\dot{y}>0$ 或 $\dot{y}<0$ 取单侧，避免同一周期轨道在截面上重复计数。适合展示 $x$-$\dot{x}$ 相平面。

- $x=1-\mu$ 截面（次天体 $P_2$ 所在 $x$ 位置）：地月系或日地系中研究 $L_1$/$L_2$ 流形拼接、平动点附近转移的事实标准\cite{gomezDynamicsMissionDesign2001Vol2}。

- $x=x_{L_i}$ 截面：取在某个平动点位置，用于研究穿越平动点门户的 transit/non-transit 轨道，见 Koon 等 2000。

固定坐标截面的前提是相流横向穿过平面。固定 $x$ 或 $y$ 的平面与 $m{:}n$ 共振轨道的不稳定流形大量相切，相切处的交点不满足横截条件，流形在截面图上断成互不连接的曲线段\cite{kumarCislunarResonantTransport2026}。断点来自截面与流形的相对几何，不是插值误差，加密采样不能消除。选面的判据因此是横向性与可穿越性，坐标书写方便不能替代横向性检查。

### 2. 事件型截面

由事件条件（而非固定坐标平面）定义。最重要的是近星点截面（periapse surface of section），见 Villac 和 Scheeres 2004 与 Paskowitz 和 Scheeres 2006：

$$\Sigma = \{\mathbf{x}\mid \dot{\rho}=0,\ \ddot{\rho}>0\},\qquad \rho=\sqrt{(x-x_{P_i})^2+y^2+z^2}$$

即探测器到指定主天体 $P_i$ 的距离取极小（$\dot{\rho}=0$）且径向加速度向外（$\ddot{\rho}>0$，确保是近星点而非远星点）。近星点截面的物理优势：穿越点的速度天然切向，是脉冲机动、月球借力窗口分析的最小能耗基线。对应的远星点截面取 $\ddot{\rho}<0$。Haapala 和 Howell 将其推广到空间问题，用以分类 transit 轨道、识别月球长期捕获轨道族\cite{villacConceptPeriapsisHills2004}。

地月系、日地系、行星卫星系工程中常见的命名变体：近地点截面（perigee section，相对地球，也写作近地点庞加莱截面 perigee Poincaré section）、近月点截面（perilune section，相对月球）、近拱点截面（periapsis section，相对任意主天体）、远地点截面（apogee section）。这些只是中心天体不同的近/远星点截面，构造等价。

Kumar 等采用的近地点截面以地心密切平近点角 $\ell=0$ 定义，与按 $\dot\rho=0$ 定义的事件截面在二体极限下一致。平近点角随时间单调增加，轨道通常不与截面相切，横向性明显优于固定 $x$ 或 $y$ 平面，因此适合绘制共振轨道的不稳定流形与异宿连接\cite{kumarCislunarResonantTransport2026}。代价是截面不再是笛卡尔坐标平面，截面内需另取坐标，例如会合系近地点经度 $g$ 与半长轴 $a$，与 $x$-$\dot{x}$ 图不能逐点对应。近月区域地球引力不再主导，地心密切真近点角与平近点角可能反向，截面横向性在这一区域同样会退化。

### 3. 伪弧长超平面截面

伪弧长超平面（pseudo-arclength hyperplane）用自适应法向缓解相切问题：

$$\Sigma = \{\mathbf{x}\mid (\mathbf{x}-\mathbf{x}_0)\cdot\mathbf{n}=0\}$$

法向 $\mathbf{n}$ 不固定为某一坐标轴，而是沿参考轨道自适应选取，使每次穿越都接近法向、降低插值误差。常用于四维流形的高维截面表示。

## 单侧与双侧、截面方向

记录穿越时通常限定方向（如 $\dot{x}>0$），称为单侧截面（one-sided section），可避免一条周期轨道在截面上产生两个对称的孤立点。在单侧截面上，一个周期内只穿越截面一次的周期轨道对应孤立离散点。准周期轨道对应闭合曲线（环面截痕）。混沌轨道对应密集散点填充区域\cite{arnoldMathematicalMethodsClassical1989,wigginsIntroductionAppliedNonlinear2003}。

按航天器圈数在前的写法，$m{:}n$ 共振轨道不满足一个周期只穿越一次的前提。这类轨道在一个共振周期内经过近地点 $m$ 次。Gupta 以 3:4 共振轨道为例，会合系中的 3 个环对应 3 次近地点通过\cite{guptaFindingOrderChaos2020}。因此在近地点截面上留下 $m$ 个交点，且这 $m$ 个点不是庞加莱映射的不动点，而是同一条 $m$ 次迭代周期轨道上的点。它们满足

$$P(X^{(k)})=X^{(k+1\bmod m)},\qquad P^m(X^{(k)})=X^{(k)},\qquad k=0,1,\dots,m-1$$

其中 $P$ 是近地点截面的庞加莱映射。地月 3:1 与 2:1 共振族在近地点截面上分别呈 3 个点与 2 个点的循环\cite{kumarCislunarResonantTransport2026}。把每个交点当作单独的不动点，会把同一条轨道重复计成 $m$ 条。稳定性须由 $P^m$ 在该点的线性化判定，不能只分析单次映射 $P$。

## 数值实现要点

- 积分器精度：长时间积分需高阶 Runge-Kutta（如 DOP853，绝对/相对容差 $10^{-14}$）或辛积分器，避免能量漂移污染截面图。

- 事件检测：用根求解（如 Brent 法）精确锁定 $\Sigma$ 穿越时刻，再插值得到交点状态。粗步扫描会引入系统误差。

- 网格扫描法：在 $\Sigma$ 上铺均匀网格、逐点积分并按穿越行为分类（穿越 $L_1$/$L_2$ 边界、长期捕获等），是系统寻找弹道捕获解、转移初值的常用方法。

- 能量叠加：在 $\theta_3=\pi/2$ 等截面上叠加不同雅可比常数的等值线，可在一幅图上展示所有轨道族的地图\cite{qiaoOrbitalParameterCharacterization2025}。

## 应用要点

- 平动点轨道族辨识：在中心流形坐标的 $\theta_2=0$ 或 $\theta_3=\pi/2$ 截面上，Lyapunov、垂直 Lyapunov、Lissajous、准 Halo、Halo（北/南）等轨道族呈现截然不同的几何特征。从截面图中可读出 Halo 起源于 Lyapunov 分叉、北/南族 Halo 对称性等结论。

- 流形拼接与转移初值：在 $x=1-\mu$ 截面上比较 $L_1$ 不稳定流形与 $L_2$ 稳定流形的交点，可识别 [heteroclinic/homoclinic 连接](/glossary/dynamics/libration-point-orbits/poincare-map/) 的初值。

- 捕获与逃逸分析：近星点截面上 transit 与 non-transit 点的边界由 Lyapunov 轨道的不变流形管刻画\cite{conleyLowEnergyTransit1968}，见 Koon 等 2000\cite{koonHeteroclinicConnectionsPeriodic2000}。

- 轨道辨识与编目：将观测状态投影到截面地图上，可像查字典一样辨识未知航天器所在轨道族，绕过混沌环境中直接数值积分的困难。

- 态势感知搜索面：把庞加莱搜索面（Poincaré search map，PSM）布置在平动点等轨迹汇聚的高流通位置，以穿越点集合代表全部可能轨迹，把体搜索降为面搜索\cite{wrightApplicationsPoincareSearch2024}。BAE Space Mission Systems 的 AMOS 2024 工作在地月之间靠近 $L_1$ 的 7.97 至 8.15 倍 GEO 半径处设面，捕获直接转移、低能流形、周期轨道三类穿越点，9 颗卫星的构型在最有利观测日 0.35 小时内覆盖全部穿越点的 90%，全部穿越点的容量（实际可观测比例）峰值为 96.07%，霍曼型直接转移的容量峰值达 100%，其最差观测日仍有 99.39%。该工作的周期族清单把 [DRO](/glossary/orbits/distant-retrograde-orbit-dro/) 按整支绕月逆行族列入，周期 0.15 至 28 天，含近月的小尺度成员，宽于本站词条按远距离尺度给出的定义。但在由周期族生成流形管时，因 DRO 与南蜻蜓族（Southern Dragonfly）无法生成成形的流形管而将两者剔除，只保留其余周期族。

## 相关概念

- [庞加莱映射（Poincaré Map）](/glossary/dynamics/libration-point-orbits/poincare-map/)

- [多重庞加莱截面（Multiple Poincaré Sections）](/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)

- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [雅可比常数（Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [中心流形（Central Manifold）](/glossary/dynamics/libration-point-orbits/center-manifold/)

- [延拓（Continuation）](/glossary/dynamics/numerical-methods/continuation/)
- [拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）](/glossary/orbits/quasi-periodic-dro/)
- [空间目标威胁评估（Space Threat Assessment）](/glossary/observation/space-threat-assessment/)

- [共振轨道族（Resonant Orbit Family）](/glossary/orbits/resonant-orbit-family/)

## 参考文献

- Paskowitz M E, Scheeres D J. Geometry of quasiperiodic orbits in the Hill problem[J]. Celestial Mechanics and Dynamical Astronomy, 2006，题录待补
