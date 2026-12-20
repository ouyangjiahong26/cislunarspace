---
title: 太阳参考 LVLH 系（Sun-Referenced LVLH Frame）
description: 以目标航天器质心为原点、Z 轴指向太阳的局部垂直局部水平坐标系，是交会对接互操作标准（IRSIS）表达相对运动遥测的主用坐标系。
keywords: 太阳参考 LVLH, Sun-Referenced LVLH, Sun Referenced LVLH, 目标器质心太阳参考 LVLH 系, LVLH, 相对运动, 交会对接, IRSIS, 遥测坐标系, NRHO
aliases:
  - Sun Referenced LVLH
  - Sun-Referenced LVLH
  - sun-referenced local vertical local horizontal
  - 目标器质心太阳参考 LVLH 系
  - 太阳参考 LVLH
author: 天疆说
date: 2026-12-05
lastUpdated: 2026-12-05
wechatShare:
  title: 太阳参考 LVLH 系（Sun-Referenced LVLH Frame）
  desc: Z 轴指向太阳的局部垂直局部水平系，IRSIS 相对运动遥测的主用坐标系。
  image: /logo.png
og:
  title: 太阳参考 LVLH 系（Sun-Referenced LVLH Frame）详解 | 术语定义
  description: 以目标航天器质心为原点、Z 轴指向太阳的局部垂直局部水平坐标系，是交会对接互操作标准（IRSIS）表达相对运动遥测的主用坐标系。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 太阳参考 LVLH 系（Sun-Referenced LVLH Frame）详解 | 术语定义
  description: Z 轴指向太阳的局部垂直局部水平系，IRSIS 相对运动遥测的主用坐标系。
  image: /logo.png
permalink: /glossary/navigation/sun-referenced-lvlh/
related:
  - ref: dynamics/libration-point-orbits/orbital-coordinate-frames
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
---

# 太阳参考 LVLH 系（Sun-Referenced LVLH Frame）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

太阳参考 LVLH 系（Sun-Referenced LVLH）是交会对接互操作标准（IRSIS）定义的相对运动坐标系：原点取目标航天器质心，Z 轴指向太阳中心（即沿目标器日心矢径的反方向），Y 轴垂直于目标器的瞬时轨道面、沿瞬时角动量矢量的负方向，X 轴补足右手正交系\cite{internationalRendezvousSystemInteroperability2019}。

基线未写明这里的瞬时轨道面与角动量绕哪个天体，两种读法对 X 轴的两条附加描述（位于轨道面内、正向沿运动方向）结论不同。按日心轨道面读，指向太阳的 Z 轴位于轨道面内，补足右手系的 X 轴位于轨道面内且垂直日心矢径，对近圆日心轨道即沿运动方向，两条描述近似自洽。按 NRHO 语境取绕月轨道面读，太阳方向一般不在该面内，三轴条件超出正交系所需，须引入基线未给出的正交化约定。该定义在基线中带待复查（TBR）标记，引用时须对照基线附图确认轴向约定\cite{internationalRendezvousSystemInteroperability2019}。

标准把它定为表达相对运动动力学与运动学的主用坐标系，交会与对接使用同一坐标系，对瞬时轨道面可以相对会合旋转系（Synodic Rotating Frame, SRF）定义的近直线晕轨道（NRHO）有效\cite{internationalRendezvousSystemInteroperability2019}。

## 与一般 LVLH 系的区别

[航天器局部轨道坐标系](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)词条中的 LVLH 是一族命名变体的统称，其竖轴沿航天器相对中心天体的径向，横轴沿轨道运动方向，用于近地轨道相对运动与编队飞行。太阳参考 LVLH 保留 LVLH 以一轴作竖轴的骨架，但把竖轴从中心天体径向改为指向太阳的方向，太阳方向在该系中恒为 +Z 轴。标准把该系定为相对运动动力学与运动学的主用表达系，并要求交会与对接共用同一坐标系\cite{internationalRendezvousSystemInteroperability2019}。

两者不可混用：读一份相对运动数据前，必须确认其 LVLH 竖轴指向中心天体还是太阳。

## 在 IRSIS 遥测中的用途

IRSIS 要求交会期间经星间链路双向交换的遥测最小数据集中，追踪器与目标器之间的相对位置与速度（质心之间一组）在目标器质心太阳参考 LVLH 系中表达。对接或停靠坐标系只承载机械接口之间一组的相对数据，姿态用四元数、角速度在本体系表达。遥测格式统一后，乘员显示、训练与飞行软件可以跨飞行器复用\cite{internationalRendezvousSystemInteroperability2019}。

标准配套定义的会合旋转系（SRF，又称 Earth-Moon Rotational, EM-ROT 系）是其他坐标系的参考与定义基础。基线把它的原点定在地月连线上的地月拉格朗日点，X 轴沿地月连线由地球指向月球，Y 轴在月球轨道面内按右手补足，Z 轴沿月球轨道面法向的北侧。基线原文把该法向写作天球北极方向，而月球轨道面法向指向黄极附近，与天球北极并不重合，引用时以基线原文为准\cite{internationalRendezvousSystemInteroperability2019}。它与[会合坐标系](/glossary/fundamentals/synodic-frame/)同属地月旋转参考系，后者是 CR3BP 的标准参考系、原点在地月质心，两者原点不同\cite{internationalRendezvousSystemInteroperability2019}。

## 相关概念

- [航天器局部轨道坐标系（RSW / LVLH / VNC / Hill / Euler-Hill Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [交会对接互操作标准（IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)
- [会合坐标系（Synodic Frame / Rotating Frame）](/glossary/fundamentals/synodic-frame/)
- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)
- [被动安全（Passive Safety）](/glossary/navigation/passive-safety/)
