---
title: L1点空间站（L1 Point Space Station）
description: 运行在地月L1平动点附近的载人空间设施。L1点处于地月连线之间，在旋转系中相对月球位置固定，随时具备登月窗口。地面深空站和中继卫星可保持不间断测控通信。到LLO速度增量需求小（约875 m/s），但LEO到L1转移速度增量较大（约4 046 m/s）。
keywords: L1 Point Space Station, L1点空间站, 中继星, 空间站, 航天任务
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: L1点空间站（L1 Point Space Station）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: L1点空间站详解 | 术语定义
  description: 运行在地月L1平动点附近的载人空间设施。L1点处于地月连线之间，在旋转系中相对月球位置固定，随时具备登月窗口。地面深空站和中继卫星可保持不间断测控通信。到LLO速度增量需求小（约875 m/s），但LEO到L1转移速度增量较大（约4 046 m/s）。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: L1点空间站详解 | 术语定义
  description: 运行在地月L1平动点附近的载人空间设施。L1点处于地月连线之间，在旋转系中相对月球位置固定，随时具备登月窗口。地面深空站和中继卫星可保持不间断测控通信。到LLO速度增量需求小（约875 m/s），但LEO到L1转移速度增量较大（约4 046 m/s）。
  image: /logo.png
permalink: /glossary/programs/l1-point-space-station/
---

# L1点空间站（L1 Point Space Station）

## 定义

L1 点空间站是运行在地月 L1 平动点附近的载人空间设施。L1 点处于地月连线之间，在旋转系中相对月球位置固定，随时具备登月窗口。地面深空站和中继卫星可保持不间断测控通信。从 L1 到低月轨道的速度增量需求小（约 875 m/s），但从低地球轨道到 L1 的转移速度增量较大（约 4 046 m/s）\cite{PengKunLiYongDiYueJianKongJianZhanDeZaiRenDengYueFeiXingMoShiFenXi2018}。

## 物理机制与工程价值

L1 位于地球与月球之间、地月连线上偏近月球的一侧，地球引力、月球引力与旋转系离心力在此平衡。它对登月的价值在于几何：站在旋转系中始终处在地球与月球之间，月球在站上始终处于同一方向且距离不变，因此不必等待月球相位就可以出发下降，下降所需的速度增量也很小。对地球而言，站始终位于近地一侧，地面测控和通信不会像月背那样被月球遮挡，中继卫星只需补足日凌等少数中断时段。

代价来自两方面。第一，L1 本身是不稳定的平衡点，空间站只能在其附近的 Halo 或 Lyapunov 轨道上运行，并依靠轨道保持抵消指数发散，姿态控制还要在多体环境中兼顾对地和对月指向 \cite{YuMoYaoPingDongDianKongJianZhanZiTaiDongLiXueYuKongZhiFangFaYanJiu2021a}。Halo 轨道要有足够振幅才能避开太阳靠近地球方向时对星地链路的干扰，这又增加了轨道保持的负担。第二，把空间站和补给从低地球轨道送到 L1 的速度增量远大于 L1 到月面的部分，经济性取决于空间站能否被反复使用。利用地月间空间站的载人登月飞行模式分析把 L1 站作为候选中转节点之一，登月窗口和通信上的便利要与较高的到达代价一起权衡 \cite{PengKunLiYongDiYueJianKongJianZhanDeZaiRenDengYueFeiXingMoShiFenXi2018}。

## 相关概念

- SpiderFab（SpiderFab）
- 最小速度偏差点（Minimum Velocity Deviation Point）
- 空间章动速率（Space Nutation Rate）
- sigma点卡尔曼滤波器（Sigma Point Kalman Filter）
- [地月间空间站（Cislunar Space Station）](/glossary/programs/cislunar-space-station/)
- [月球轨道空间站（Lunar Orbital Space Station）](/glossary/programs/lunar-orbital-space-station/)
- [登月窗口（Lunar Landing Window）](/glossary/programs/lunar-landing-window/)
- [低月球轨道（Low Lunar Orbit, LLO）](/glossary/orbits/llo/)
