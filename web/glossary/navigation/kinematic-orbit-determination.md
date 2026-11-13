---
title: 运动学法定轨（Kinematic Orbit Determination）
description: 只依据观测几何逐历元解算航天器位置的定轨方法。解算不引入轨道动力学模型，解只在有观测的历元存在，精度受观测几何与观测噪声控制。
keywords: 运动学法定轨, Kinematic Orbit Determination, 精密定轨, 星载GNSS, 观测几何, 导航
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: 运动学法定轨（Kinematic Orbit Determination）
  desc: 只依据观测几何逐历元解算航天器位置的定轨方法。
  image: /logo.png
og:
  title: 运动学法定轨（Kinematic Orbit Determination）详解 | 术语定义
  description: 运动学法定轨的定义、解算方式与精度，以及与动力学统计定轨、简化动力学法定轨的差别。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 运动学法定轨（Kinematic Orbit Determination）详解 | 术语定义
  description: 运动学法定轨的定义、解算方式与精度，以及与动力学统计定轨、简化动力学法定轨的差别。
  image: /logo.png
permalink: /glossary/navigation/kinematic-orbit-determination/
aliases:
  - Kinematic Orbit Determination
  - kinematic orbit determination
  - 运动学定轨
  - 运动学法
related:
  - ref: observation/dynamics-based-statistical-orbit-determination
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/ground-space-joint-orbit-determination
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/dilution-of-precision
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
---

# 运动学法定轨（Kinematic Orbit Determination）

> 本文作者：天疆说
>
>本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

运动学法定轨（Kinematic Orbit Determination）是只依据观测几何逐历元解算航天器位置的定轨方法。解算不使用轨道动力学模型，每个有观测的历元单独估计该历元的位置，解只在有观测的历元存在，历元之间需要插值或滤波才能连成轨道。观测量是星载 GNSS 的伪距、载波相位等测距数据，按几何定位的方式解算接收机天线相位中心的位置\cite{svehla2003kinematic}。

## 解算方式与精度

逐历元解算把每个观测时刻的位置当作独立参数，用该时刻的全部观测组成观测方程，以最小二乘或卡尔曼滤波求解\cite{WangXiaoYaDaoHangWeiXingJingMiDingGuiJiShu2017}。非差、双差两类观测组合，载波相位模糊度固定、浮点两类处理，构成不同的解算策略，运动学轨道的精度随策略变化\cite{svehla2003kinematic}。

运动学解没有动力学平滑，位置噪声直接进入解算结果。可见卫星少、观测几何弱或载波相位模糊度未固定的历元误差偏大，几何强弱用[精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)衡量。对低轨卫星，连续星载 GPS 跟踪下运动学定轨与简化动力学定轨都已达到较高成熟度。测高卫星 TOPEX/POSEIDON 用这两类方法取得（亚）分米级轨道，CHAMP、GRACE、GOCE 等重力卫星的定轨目标是厘米级\cite{visser2003aiming}。

## 与动力学类方法的差别

[动力学统计定轨](/glossary/observation/dynamics-based-statistical-orbit-determination/)以完备动力学模型约束整段弧，观测只用于改正参考轨道，整段弧连续可解，精度受动力学模型精度限制。运动学法定轨放弃这一约束，未模型化的加速度不会进入解算，代价是失去历元之间的连续性，精度更依赖观测条件。

[简化动力学法定轨（Reduced-Dynamic Orbit Determination）](/glossary/navigation/reduced-dynamic-orbit-determination/)在确定性动力学模型基础上引入伪随机参数吸收未模型化的加速度，用部分动力学信息平滑位置解，精度与鲁棒性介于两者之间\cite{wu1991reduced}。三者是三种独立的定轨模式，不是同一方法的参数变体，简化动力学法不能当作运动学法的别名。

## 地月空间中的应用

地月空间航天器距地远，星载 GNSS 在距地 30 万 km 以上的区域面临可见卫星少、几何构型差、伪距噪声大、载波相位不可用的问题\cite{ZhaoLiQianJiYuXingZaiGNSSDeDiYueKongJianHangTianQiDingWeiDingGuiFenXi2026}。运动学解算把几何退化直接反映到逐历元位置上，不引入动力学模型，也不做数值积分，单历元观测即可出解。

赵立谦等以远距离逆行轨道为例，用地月空间飞行器搭载北斗三号接收机做半物理仿真，提出基于时钟信息解耦的星载 GNSS 伪距定位与定轨方法，分析在轨航天器对北斗三号星座的可见性与定位精度\cite{ZhaoLiQianJiYuXingZaiGNSSDeDiYueKongJianHangTianQiDingWeiDingGuiFenXi2026}。这类观测条件下的定轨以伪距为主，运动学解在观测弧段内逐历元给出位置，不依赖弧段之外的动力学外推。

## 相关概念

- [动力学统计定轨](/glossary/observation/dynamics-based-statistical-orbit-determination/)
- [简化动力学法定轨（Reduced-Dynamic Orbit Determination）](/glossary/navigation/reduced-dynamic-orbit-determination/)
- [星地联合定轨（Ground-Space Joint Orbit Determination）](/glossary/navigation/ground-space-joint-orbit-determination/)
- [扩展卡尔曼滤波（Extended Kalman Filter）](/glossary/navigation/ekf/)
- [精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)
- [轨道改进（Orbit Improvement）](/glossary/navigation/orbit-improvement/)
