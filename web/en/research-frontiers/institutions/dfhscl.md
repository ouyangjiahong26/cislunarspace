---
title: DFH Satellite Co., Ltd.
description: Overview of DFH Satellite Co., Ltd. (China Spacesat), its small satellite platforms, and research on intelligent simulation architectures for cislunar situational awareness.
keywords: DFH Satellite, China Spacesat, small satellite platforms, cislunar simulation, situational awareness
author: 天疆说
date: 2026-03-07
lastUpdated: 2026-12-21
permalink: /en/research-frontiers/institutions/dfhscl/
wechatShare:
  title: Overview of Cislunar Research Institutions and Teams | DFH Satellite Co., Ltd.
  desc: Overview of DFH Satellite Co., Ltd. (China Spacesat), its small satellite platforms, and research on intelligent simulation architectures for cislunar situational awareness.
  image: /logo.png
og:
  title: Overview of Cislunar Research Institutions and Teams | DFH Satellite Co., Ltd.
  description: Overview of major cislunar research institutions, key laboratories, research teams, and their research directions in China and abroad as a reference for cooperation and exchange
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cislunar Space Guide | DFH Satellite Co., Ltd.
  description: Overview of major cislunar research institutions, key laboratories, research teams, and their research directions in China and abroad as a reference for cooperation and exchange
  image: /logo.png
---

# DFH Satellite Co., Ltd

China Satellite Communications is a listed company controlled by the Fifth Academy of China Aerospace Science and Technology Corporation, stock code SH600118, with registered capital of 1.182 billion yuan. It is a high-tech aerospace enterprise specializing in small and microsatellite development, satellite ground application system integration, terminal equipment manufacturing, and satellite operation services. China Satellite is included in the CSI 500 index.

Relying on central state-owned enterprise resources and following national strategic industry directions, after years of effort the company has developed into a group with integrated space-ground design, development, integration, and operation service capabilities, focused on aerospace manufacturing and satellite applications, and has formed well-known brands including DFH Satellite, Beijing Star, and Shenzhen DFH. In aerospace manufacturing, it has successfully developed CAST10, CAST20, CAST2000, CAST3000, CAST4000 and other small/microsatellite public platforms at domestic leading and internationally advanced levels; satellite products are widely used in ocean observation, environment and disaster monitoring, Earth remote sensing, stereo mapping, science and technology experiments, and other fields, forming a public platform spectrum covering 1 kg to 1000 kg small and microsatellites, with nearly 180 small and microsatellites launched. In satellite applications, the company applies core technologies and products accumulated in spacecraft development to national defense, the national economy, and social development, providing satellite communication, satellite navigation, satellite remote sensing, cloud computing and information security, smart city, smart healthcare, and other products and services, and is an important domestic provider of integrated space-ground information services.

The company now has 12 wholly owned or controlled subsidiaries, with R&D and industrial bases mainly in Beijing, Shenzhen, and Xi'an. By the end of 2022, the company had 3,909 employees and has built a professional talent team mainly of high-tech and management talent.

## Zheng Qingbiao

### On Cislunar Simulation System Design

#### Architecture and Implementation of an Intelligent Simulation System for Cislunar Perception Mission Design and Analysis

For cislunar perception missions, Zheng Qingbiao, Hu Jiaxin, Zhu Yanwei, Wang Peng, Li Yongchang, and others proposed a three-layer intelligent simulation system architecture based on container cloud and microservices with the concepts of service-orientation, standardization, domestic technology, and tooling: basic support plus service support plus typical applications. It covers key technologies including an orbit dynamics model library, Kubernetes-based intelligent scheduling of computing tasks, and full-link microservice integration\cite{HuJiaXinMianXiangDiYueKongJianGanZhiRenWuSheJiYuFenXiDeZhiNengFangZhenXiTongJiaGouYuShiXian2025}.

## Wang Peng

### On Cislunar Simulation System Design

#### Architecture and Implementation of an Intelligent Simulation System for Cislunar Perception Mission Design and Analysis

In the implementation work involving Wang Peng et al., the simulation system covers scenario design, situational awareness system design and analysis, mission planning, system-of-systems simulation, test design, and test evaluation modules. Application cases show it effectively supports forward design and iterative scheme optimization for cislunar missions, with 15-year station-keeping orbit integration under a high-precision ephemeris model reaching minute-level computing performance\cite{HuJiaXinMianXiangDiYueKongJianGanZhiRenWuSheJiYuFenXiDeZhiNengFangZhenXiTongJiaGouYuShiXian2025}.

### On Cislunar Orbit Parameter Characterization

#### Parameter Characterization and Target Cataloging of Earth-Moon Collinear Libration-Point Orbits

For the problem that three-body dynamics is chaotic and non-integrable and traditional Keplerian elements cannot describe cislunar targets, Qiao Chenyuan, Long Xi, Yang Leping, Zhu Yanwei, Wang Peng, and others proposed a new cislunar collinear libration-point orbit parameterization method based on the canonical transformation framework: symplectic transformations decouple three motion modes, then canonical transformations separate hyperbolic invariant manifolds from center manifolds, finally obtaining 6 characteristic parameters bijective with state variables\cite{qiaoOrbitalParameterCharacterization2025}. Simulations show the parameter system applies to orbit identification and target cataloging and remains notably consistent and robust under varying observation arc lengths and observation errors, providing a feasible parameterization tool for cislunar situational awareness\cite{qiaoOrbitalParameterCharacterization2025}.

## Li Yongchang

### On Cislunar Simulation System Design

#### Architecture and Implementation of an Intelligent Simulation System for Cislunar Perception Mission Design and Analysis

From an engineering implementation perspective, the simulation system developed with Li Yongchang et al. validates the effectiveness of container cloud plus microservice architecture for cislunar missions: it is efficient, intelligent, stable, and well extensible, and can support high-concurrency access and diverse simulation applications\cite{HuJiaXinMianXiangDiYueKongJianGanZhiRenWuSheJiYuFenXiDeZhiNengFangZhenXiTongJiaGouYuShiXian2025}.
