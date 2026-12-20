---
title: 空间目标威胁评估（Space Threat Assessment）
description: 以目标状态、机动能力与可达域为输入，输出威胁等级或概率的评估过程。覆盖观测、检测、分类、可达域、度量五个环节，给出可拦截时间、攻防代价比、安全间距维持能力、碰撞概率四类可量化判据，并辨析其与空间域感知、编目、机动检测的边界。
keywords: 空间目标威胁评估, Space Threat Assessment, 威胁评估, 威胁等级, 可拦截时间, 攻防代价比, 安全间距, 碰撞概率, 可达域, 非合作目标, 地月空间
author: 天疆说
date: 2026-11-06
lastUpdated: 2026-11-12
wechatShare:
  title: 空间目标威胁评估（Space Threat Assessment）
  desc: 从观测、编目、可达域到威胁度量的评估链条与四类量化判据。
  image: /logo.png
og:
  title: 空间目标威胁评估（Space Threat Assessment）详解 | 术语定义
  description: 以目标状态、机动能力与可达域为输入，输出威胁等级或概率的评估过程。覆盖观测、检测、分类、可达域、度量五个环节，给出四类可量化判据。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 空间目标威胁评估（Space Threat Assessment）详解 | 术语定义
  description: 以目标状态、机动能力与可达域为输入，输出威胁等级或概率的评估过程。覆盖观测、检测、分类、可达域、度量五个环节，给出四类可量化判据。
  image: /logo.png
permalink: /glossary/observation/space-threat-assessment/
aliases:
  - Space Threat Assessment
  - Threat Assessment
  - 威胁评估
  - 空间威胁评估
  - 空间目标威胁度评估
related:
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
  - ref: observation/valuable-region
    relation: related
  - ref: observation/cda
    relation: related
  - ref: observation/space-domain-awareness
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
---

# 空间目标威胁评估（Space Threat Assessment）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

空间目标威胁评估（space threat assessment）是以空间目标的状态、机动能力与可达域为输入，结合保护对象的位置、价值与防御资源，输出该目标威胁等级或威胁概率的评估过程 \cite{hanThreatAssessmentNoncooperative2026,patelRapidAutomaticReachability2023}。它回答的问题不是目标在哪里，而是目标在多长时间内、以多大代价、能够对保护对象造成多大损害，以及防御方能否维持所需的安全裕度。评估结果是排序与决策的依据，可驱动规避机动、观测资源调度与外交交涉。

威胁评估建立在空间域感知的信息之上，但比空间域感知更靠近决策。空间域感知描述环境中有哪些目标、它们的状态与可能行为，威胁评估则把目标状态与保护对象放在同一动力学框架内，计算未来可能发生的交会、接近与规避，并给出可比较的量化结论。

## 评估链条

一次完整的威胁评估按观测、检测、分类、可达域、度量五个环节推进。各环节的输出误差沿链条传播，后一环节的结论精度受前一环节限制。

1. 观测。光学与雷达传感器获取目标的视线方向、距离或距离变化率。地月空间距离远、观测机会稀疏，天基光学观测与[纯角度定轨](/glossary/navigation/angles-only-orbit-determination/)是主要信息来源 \cite{baduraMultihypothesisApproachAnglesonly2026,chenResearchObservationMechanism2025}。

2. 检测。在观测数据中识别新目标或重捕获失跟目标，完成初轨确定并把目标关联到已有轨道。检测延迟直接决定威胁评估的可用预警时间。

3. 分类。区分合作目标与非合作目标、活动航天器与碎片、平台类型与任务意图。运动意图、操作意图与任务意图的分层识别可借助时序运动特征或语言模型完成 \cite{jingIntentionRecognitionSpace2025,HuangHeXiangJiYuBiGRUWangLuoDeKongJianFeiHeZuoMuBiaoShouKongYunDongYiTuShiBie2025}。分类结果决定后续采用哪一组判据。

4. 可达域。在给定推力上限、速度增量预算与时间窗口下，计算目标从当前状态出发能够到达的状态集合。可达域把编目给出的单条名义轨迹扩展为一片可能到达的空间，是威胁评估区别于纯轨道预报的关键一步 \cite{patelRapidAutomaticReachability2023,liEfficientReachableDomain2025}。对非合作目标，推力与燃料未知，通常按型谱假设若干档机动能力，分别计算可达域并给出保守包络。

5. 度量。在可达域内计算可拦截时间、攻防代价比、安全间距维持能力与碰撞概率等判据，按保护对象与任务阶段选择权重，综合成威胁等级或威胁概率。权重可由专家规则、层次分析或监督学习标定，并随观测更新滚动修正。

链条中任一步的不确定性都应显式传播。编目协方差大、目标机动未知、动力学模型截断误差都会放大威胁评估的散布，因此结果通常以概率或区间给出，而不是单一确定值。

## 可量化判据

### 可拦截时间

可拦截时间（time to intercept）指在给定拦截器初始状态、推力或速度增量上限与终端交会条件时，存在可行控制使拦截器到达目标的最短飞行时间。写成优化问题

$$t_\text{int} = \min \left\{ t \mid \exists\, \boldsymbol{u}(\cdot),\ \lVert \boldsymbol{u} \rVert \le u_\text{max},\ \boldsymbol{x}(t) \in \mathcal{T} \right\},$$

其中 $\mathcal{T}$ 为交会终端集，可取碰撞球、伴飞走廊或指定相对状态。目标威胁随 $t_\text{int}$ 缩短而升高。若存在多个可行转移窗口，还应给出窗口宽度与窗口内所需速度增量，窗口越宽、增量越低，防御方越难通过时机选择排除威胁。

该判据适用于拦截器状态已知、目标轨道已编目、双方机动模型可参数化的场景。地月空间中转移时间可达数天至数月，低推力与三体动力学使窗口呈非开普勒形态，需用可达域或 Lambert 弧段搜索求解 \cite{hanThreatAssessmentNoncooperative2026,colaninnoReachabilityMapsGeneration2021}。传统以最近距离排序的方法会忽略转移窗口结构，把远距离但窗口宽的目标排在近距离但不可达的目标之后，这一点在拦截场景中已有对比分析 \cite{hanThreatAssessmentNoncooperative2026}。

### 攻防代价比

攻防代价比（cost ratio）是攻方达成目的所需代价与防御方化解威胁所需代价之比。代价可用速度增量、推进剂质量、响应时间或任务中断时长度量。以速度增量为例，

$$R_c = \frac{\Delta V_\text{attacker}}{\Delta V_\text{defender}}.$$

$R_c$ 越小，防御方越难用可接受代价消除威胁，目标威胁越高。若双方均理性机动，单侧最优控制不足以描述对抗，需建立追逃博弈或阻塞博弈模型，在均衡策略下比较双方代价 \cite{hanOptimalDeltaVbasedStrategies2023,hanOrbitalBlockingGame2023a}。地月 L1 点附近的阻塞博弈与地球同步轨道的拦截分析都表明，待命轨道与发射时机对代价比的影响不亚于拦截器数量 \cite{hanOrbitalBlockingGame2023a,hanBlockingGeosynchronousOrbits2025}。

该判据适用于双方均具备机动能力、且防御方可选择响应策略的对抗场景。对无机动能力的碎片或失效目标，代价比退化为防御方单侧规避代价，应改用安全间距与碰撞概率判据。攻防代价比对模型假设敏感，目标推力与燃料未知时只能给出区间估计。

### 安全间距维持能力

安全间距维持能力（safety distance maintenance）度量防御方在未来一段时间内把相对距离保持在安全阈值之外的能力。常用两个量描述：最小预测间距

$$d_\text{min} = \min_{t_0 \le t \le t_0 + T} \lVert \boldsymbol{r}_\text{rel}(t) \rVert,$$

以及间距低于阈值的概率

$$P_\text{unsafe} = \Pr\left( d_\text{min} < d_\text{safe} \right).$$

$d_\text{safe}$ 由保护对象的尺寸、任务约束与碰撞规避能力确定。对 Gateway 一类大型设施，可用沿参考轨道构造的有价值区域作为保护边界 \cite{aAnalysisAccidentalSpacecraft2023}。对交会对接或近距操作，安全间距通过停泊点分配、被动安全轨道与主动规避机动共同维持 \cite{bucchioniFullySafeRendezvous2022}。带禁入球约束的制导方法把安全间距直接写入路径约束，可在规划阶段保证不侵入保护球 \cite{scorsoglioRelativeMotionGuidance2023}。

该判据适用于保护对象明确、相对运动可用线性或非线性相对动力学描述的场景。它比碰撞概率更保守，适合作为硬约束。缺点是阈值选择带主观性，且只描述几何距离，不区分目标是否具有攻击意图。

### 碰撞概率

碰撞概率（collision probability）是两目标在交会窗口内相对位置落入合成球内的概率。设相对位置误差服从概率密度 $p(\delta \boldsymbol{r})$，合成球半径 $R$ 取两目标等效半径之和，则

$$P_c = \int_{\lVert \delta \boldsymbol{r} \rVert \le R} p(\delta \boldsymbol{r})\, \mathrm{d}V.$$

短时交会常把相对运动线性化，用二维高斯在圆域上的积分或级数展开计算 \cite{chanSpacecraftCollisionProbability2008,serraFastAccurateComputation2016,massonFastReliableComputation2024}。长弧段、强非线性或多体动力学条件下，线性化假设失效，需用蒙特卡洛、高阶多项式展开或协方差传播方法 \cite{morselliHighOrderMethod2015a,vittaldevSpaceObjectCollision2017}，方法选择与精度边界见综述 \cite{liReviewSpaceobjectCollision2022}。

该判据适用于相对位置误差可用协方差描述、交会时间与几何可预报的场景。它给出可比较的概率，便于设定规避门限。局限在于结果强烈依赖协方差建模，地月空间观测弧短、定轨误差大，协方差本身可能被低估 \cite{chenResearchObservationMechanism2025}。碰撞概率也不反映目标主动机动的意图，需与可拦截时间、攻防代价比联合使用。

四类判据的输入、适用条件与代表文献归纳如下。

| 判据 | 主要输入 | 适用条件 | 代表文献 |
| :--- | :--- | :--- | :--- |
| 可拦截时间 | 双方状态、推力与速度增量上限、终端集 | 拦截器状态已知，目标轨道可编目 | \cite{hanThreatAssessmentNoncooperative2026,colaninnoReachabilityMapsGeneration2021} |
| 攻防代价比 | 双方机动模型、响应策略、任务价值 | 双方均可机动，存在对抗策略选择 | \cite{hanOptimalDeltaVbasedStrategies2023,hanOrbitalBlockingGame2023a} |
| 安全间距维持能力 | 相对动力学、保护边界、故障模式 | 保护对象明确，相对运动可建模 | \cite{aAnalysisAccidentalSpacecraft2023,bucchioniFullySafeRendezvous2022} |
| 碰撞概率 | 状态协方差、合成球半径、交会几何 | 误差可协方差化，交会可预报 | \cite{serraFastAccurateComputation2016,liReviewSpaceobjectCollision2022} |

## 与相邻概念的区别

威胁评估与空间域感知、编目、机动检测共用观测数据与动力学模型，输出却不同。混用这些概念会使任务需求与系统指标失焦。

空间域感知（space domain awareness，常称态势感知）是威胁评估的上游，产出是对空间环境的描述，定义见[空间态势感知（Space Domain Awareness, SDA）](/glossary/observation/space-domain-awareness/)。威胁评估是空间域感知下游的决策层，产出是对特定保护对象的威胁判断。空间域感知做得好，不等于威胁评估自动成立，后者还需要保护对象模型、防御资源模型与判据体系。

编目（cataloging）是持续维护目标目录的过程，内容包括身份、轨道、物理属性与状态历史。编目为威胁评估提供输入，但不判断目标是否构成威胁。编目精度决定威胁评估的不确定性下限，编目中断会使威胁等级无法更新 \cite{chenResearchObservationMechanism2025}。

机动检测（maneuver detection）识别目标是否机动、机动时刻与机动量，是威胁评估的关键触发器与输入。检测到机动只说明目标行为发生变化，是否构成威胁仍取决于机动后的可达域与保护对象的相对关系。地月空间的三体动力学使机动检测比近地轨道更困难，检测延迟会直接压缩威胁评估的预警时间 \cite{zhangImpulsiveManeuverDetection2025}。

意图识别（intent recognition）位于分类与度量之间，推断目标想做什么，而不是目标能做什么。可达域描述能力，意图识别描述倾向，两者结合才能把威胁从可能性收敛为概率 \cite{jingIntentionRecognitionSpace2025}。本词条把意图识别作为评估链条中的分类环节处理，不单列判据。

## 地月空间场景的特殊性

地月空间的威胁评估与近地轨道有三点不同。

第一，观测稀疏与编目精度低。目标距离远、光照条件受限、观测弧短，纯角度定轨的视线深度方向弱可观测，状态协方差大。威胁评估必须把这一不确定性显式传播到判据中，否则碰撞概率与可拦截时间都会给出虚假的精确值 \cite{baduraMultihypothesisApproachAnglesonly2026,chenResearchObservationMechanism2025}。

第二，可达域由三体动力学塑形。平动点附近的不变流形构成低能量通道，小速度增量即可把目标送入远距离区域，开普勒式的可达域估计会严重低估威胁范围。庞加莱截面与不变流形可用于构造转移窗口与可达域的几何图像，[庞加莱截面](/glossary/dynamics/libration-point-orbits/poincare-section/)在轨道族辨识与穿越行为分类中的作用即属此类。逃逸方还可主动调整参考轨道相位，以较大代价换取规避空间，这类行为需用微分博弈建模 \cite{fotiadisAdversarialPursuits2025}。

第三，高价值目标长期驻留。[远距离逆行轨道](/glossary/orbits/distant-retrograde-orbit-dro/)线性稳定，航天器可在其附近驻留数十年，是监视平台与高价值资产的候选轨道。稳定的另一面是相位与位置可长期预报，攻击方有充足时间选择转移窗口。对这类目标做威胁评估时，可拦截时间通常以天至月计，攻防代价比与安全间距维持能力比碰撞概率更能区分威胁等级。

## 相关概念

- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
- [有价值区域（Valuable Region）](/glossary/observation/valuable-region/)
- [地月空间域感知（Cislunar Domain Awareness）](/glossary/observation/cda/)
- [空间态势感知（Space Domain Awareness, SDA）](/glossary/observation/space-domain-awareness/)
- [碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)
