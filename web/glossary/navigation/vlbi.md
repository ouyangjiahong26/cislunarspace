---
title: 甚长基线干涉测量（Very Long Baseline Interferometry）
description: 多台相距很远的天线同时接收同一射电源或航天器信号，由相关处理提取到达时间差，再由基线矢量解算信号方向的测量技术。基线越长角分辨率越高，在地月空间用于深空站联合测角、航天器精密定轨与惯性参考系的射电源实现。
keywords: 甚长基线干涉测量, Very Long Baseline Interferometry, VLBI, 干涉测量, 时延, 时延率, 测角, 深空测控, 定轨, navigation
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 甚长基线干涉测量（Very Long Baseline Interferometry）
  desc: 由远距天线阵列的到达时差解算信号方向的测量技术。
  image: /logo.png
og:
  title: 甚长基线干涉测量（Very Long Baseline Interferometry）详解 | 术语定义
  description: 甚长基线干涉测量的时延测量原理、误差来源与在地月空间定轨中的应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 甚长基线干涉测量（Very Long Baseline Interferometry）详解 | 术语定义
  description: 甚长基线干涉测量的时延测量原理、误差来源与在地月空间定轨中的应用。
  image: /logo.png
permalink: /glossary/navigation/vlbi/
aliases:
  - 甚长基线干涉测量
  - Very Long Baseline Interferometry
  - VLBI
related:
  - ref: communication/deep-space-network
    relation: related
  - ref: navigation/doppler-velocity-measurement
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/laod
    relation: related
  - ref: navigation/lgnss
    relation: related
  - ref: navigation/navigation-constellation
    relation: related
  - ref: fundamentals/inertial-reference-frames
    relation: related
  - ref: dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point
    relation: related
---

# 甚长基线干涉测量（Very Long Baseline Interferometry）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

甚长基线干涉测量（Very Long Baseline Interferometry, VLBI）是用相距很远的多台天线同时接收同一射电源或航天器信号，由相关处理提取同一波前到达各站的时延，再由基线矢量解算信号方向的测量技术。与单站测角不同，它的角分辨率由观测波长与基线长度之比决定，不依赖单台天线的口径。基线可以跨洲，也可以由地基望远镜与天基望远镜组合构成\cite{LiZhiHuiYongYuDiYueKongJianVLBIDeJiaQuanQuanPinPuXinHaoHeChengJiShu2023}。

## 测量原理

设两台天线组成的基线矢量为 $\mathbf{B}$，信号到达方向单位矢量为 $\mathbf{s}$，忽略传播介质与相对论改正时，几何时延为

$$\tau = -\frac{\mathbf{B}\cdot\mathbf{s}}{c},$$

其中 $c$ 是光速。两站信号在相关处理中按频率做互相关，相关相位的频率斜率给出时延，时延对时间的导数给出时延率。基线矢量由测站坐标精确给出，测得多组时延即可解算信号方向。

角分辨率约为 $\theta \approx \lambda/B$，其中 $\lambda$ 是观测波长，$B$ 是基线长度。射电波段的波长在厘米量级，数千公里的跨洲基线可以分辨毫角秒量级的结构，这是 VLBI 在天体测量与大地测量中的价值所在。

航天器信号不是稳定的射电源，深空测控采用差分体制。差分单向测距（Differential One-way Ranging, DOR）交替观测航天器与邻近射电源，用射电源的已知位置标定测站钟差与设备时延，得到航天器相对射电源的角位置。差分单向测距增量（Delta DOR）再用两个射电源的观测对消剩余系统差。嫦娥五号的月面定位就联合使用了统一 X 波段测距与 VLBI 数据，并比较了数传与侧音 DOR 两种信号的作用\cite{GuoLiChangEWuHaoTanCeQiYueMianDingWeiYuJingDuFenXi2023}。

## 误差来源

VLBI 的误差分为几何、时间与传播三类。几何类包括测站坐标误差与基线矢量的解算误差。时间类包括站间钟差、频率基准稳定度与设备时延标定误差。传播类包括对流层与电离层延迟，前者随水汽变化，后者随频率平方反比变化。射电源的结构与位置误差会通过差分观测进入结果\cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}。

系统偏差的标校依赖射电源观测。嫦娥四号任务中，佳木斯与喀什两座深空站需同时承担测控，无法交替观测射电源，采用了在航天器观测前与双站观测结束后观测射电源的长时间隔标校方法\cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}。系统偏差是否标校会直接改变定轨结果\cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}。

## 地月空间应用

深空站干涉测量是地月空间航天器定轨的常用测角手段。嫦娥四号中继星位于地月 L2 区域，佳木斯与喀什深空站对鹊桥开展了干涉测量，时延与时延率结果直接用于事后联合轨道确定，深空网时延观测精度约为 3 ns\cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}。该任务的定轨评估给出 S 波段 VLBI 时延与时延率残差的均方根分别约为 1.16 ns 与 0.67 ps/s，与测距、多普勒一起进入批处理最小二乘定轨\cite{qinOrbitTrackingData2019}。

VLBI 对不同轨道段的贡献不同。嫦娥五号的实测数据分析表明，转移段单独使用深空网测量可得到优于 1 km 的轨道精度，标校 VLBI 系统偏差后可优于 500 m，VLBI 数据能把转移段的形式误差降低近一个量级。环月段的改进小于 10\%，系统偏差未标校时甚至会使精度变差\cite{KongJingShenKongWangGanSheCeLiangShuJuDuiChangEWuHaoDingGuiNengLiFenXi2022}。远距离逆行轨道的仿真给出类似趋势，仅用测距做 2 天短弧定轨时位置与速度精度分别为公里量级与优于 3 cm/s，加入 VLBI 数据后分别达到百米量级与优于 0.4 cm/s\cite{huangAnalysisCislunarDRO2024}。

天基 VLBI 把基线的一端放到月球轨道，突破地球尺寸对基线的限制。嫦娥七号任务的中继星计划搭载 4.2 m 口径 X 波段望远镜，与地基望远镜构成约 400000 km 的空地基线，并采用加权全频谱合成提高基线灵敏度\cite{LiZhiHuiYongYuDiYueKongJianVLBIDeJiaQuanQuanPinPuXinHaoHeChengJiShu2023}。天基 VLBI 要求各节点的时间与频率高度同步，星间链路的时间传递在 1000 s 内可达到优于 14.3 ps 的稳定度，支撑这类实验的频率基准\cite{liuAccuracyStabilityStudy2025}。地月 L4 与 L5 的周期轨道长期稳定、轨道维持代价低，被设想为布设天基 VLBI 基线节点的场所，见[三角平动点周期轨道族](/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/)。

VLBI 的另一个基础作用是天球参考系的实现。国际天球参考系 ICRF 的第二次实现 ICRF2 由 VLBI 观测的 3414 颗河外射电源实现，地球天球参考系 GCRF 是 ICRF 的地心副本，见[惯性参考系](/glossary/fundamentals/inertial-reference-frames/)\cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 概念辨析

VLBI 与深空网络的两站长基线干涉测量是同一类观测。差别在系统归属与用途，深空网络把它作为测控网的一种测角手段，VLBI 一词更强调基线长度与观测体制本身。深空网络词条里的长基线干涉测量段落讲的是该手段在网络中的位置，本词条讲技术原理与误差。

VLBI 与连接单元干涉的差别在基线尺度与信号记录方式。两者的基线都远大于单元口径，角分辨率都随基线增长。VLBI 的基线达到洲际甚至地月距离，各站用独立的时间基准记录信号，事后做相关处理。连接单元干涉的基线受电缆或波导长度限制，信号在接收端实时合成。

VLBI 与测距测速的观测量不同。测距给出斜距，测速给出距离率，两者都沿视线方向。VLBI 给出信号方向，即横向角度。地月空间定轨把三类观测联合处理，用横向角度约束转移段的轨道面，用测距测速约束视线方向的位置与速度。

## 相关概念

- [深空网络（Deep Space Network）](/glossary/communication/deep-space-network/)
- [多普勒测速（Doppler Velocity Measurement）](/glossary/navigation/doppler-velocity-measurement/)
- [扩展卡尔曼滤波（Extended Kalman Filter）](/glossary/navigation/ekf/)
- [联合自主定轨](/glossary/navigation/laod/)
- [月球全球导航卫星系统（Lunar Global Navigation Satellite System）](/glossary/navigation/lgnss/)
- [导航星座（Navigation Constellation）](/glossary/navigation/navigation-constellation/)
- [惯性参考系](/glossary/fundamentals/inertial-reference-frames/)
- [三角平动点周期轨道族](/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/)
