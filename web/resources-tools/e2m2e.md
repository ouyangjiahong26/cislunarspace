---
title: e2m2e - 地月空间工具集
description: Python 接口与 Rust 计算内核的地月空间工具集，覆盖轨道设计、星历传播、转移设计、轨道保持、轨道库、时空坐标转换
keywords: e2m2e, 地月空间, CR3BP, BCR4BP, ERTBP, QBCP, 轨道设计, 轨道族, 转移轨道, 轨道保持, 轨道库, SPICE, MCP, 低推力
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-12-19
wechatShare:
  title: e2m2e 地月空间工具集
  desc: Python 接口与 Rust 计算内核的地月空间工具集，覆盖轨道设计、星历传播、转移设计、轨道保持、轨道库、时空坐标转换
  image: /logo.png
og:
  title: e2m2e - 地月空间工具集
  description: Python 接口与 Rust 计算内核的地月空间工具集，覆盖轨道设计、星历传播、转移设计、轨道保持、轨道库、时空坐标转换
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: e2m2e - 地月空间工具集
  description: Python 接口与 Rust 计算内核的地月空间工具集，覆盖轨道设计、星历传播、转移设计、轨道保持、轨道库、时空坐标转换
  image: /logo.png
permalink: /resources-tools/e2m2e/
---

# e2m2e: Earth to Moon, Moon to Earth

[e2m2e](https://github.com/ouyangjiahong26/e2m2e) 是一个地月空间工具集，承载地月空间各类任务所需的算法。只要任务发生在地月空间，所需算法和能力都可以在 e2m2e 中找到并按任务组合，并以稳定、高保真的方式实现。e2m2e 是 Earth to Moon, Moon to Earth 的缩写。项目提供进程内 Python、CLI、MCP 服务端、GUI sidecar 四种调用入口，计算密集路径由 Rust 扩展承担，采用 Apache 2.0 协议开源。本文按 e2m2e 5.13.0 说明。

## 核心功能

### 任务入口

公开入口按任务与能力并列组织。轨道设计用 `design_orbit`，星历传播用 `orbit_propagation`，轨道保持用 `control_orbit`，时空转换用 `TimeFrameSystem`，轨道库用 `Catalog`，参数取值查询用 `valid_ranges`。`design_orbit` 以 `kind` 区分单轨设计、轨道族延拓、参数扫描、转移设计、拟 DRO 单条设计、拟 DRO 分支延拓、相对运动设计七类任务。

四种调用入口共用同一份工具清单与请求模型。工具清单由 `tool_inventory(default_tool_providers())` 生成，CLI 帮助与 MCP schema 都从请求模型派生。

### 轨道设计与轨道族

- 周期与拟周期轨道：DRO、直接顺行轨道、顺行低月轨、逆行低月轨、Halo、NRHO、Lyapunov、共线点 Lissajous、L4/L5 三频 Lissajous、轴向族、垂直族、共振轨道、三角点短周期族、三角点长周期族、L4/L5 马蹄轨道、椭圆冻结月球轨道、近地低轨、近地中轨、近地大椭圆轨道。
- 设计算法：CR3BP 初猜、族延拓、微分修正、分段打靶与多重打靶、星历修正、参数扫描。
- 拟 DRO 与相对运动：拟 DRO 单条设计与单分支延拓通过 `quasi_dro_design` 与 `quasi_dro_continuation` 任务暴露，名义轨道加相对位置节点的设计通过 `relative_motion_design` 任务暴露。
- 研究级能力：不变环面、邻域编队、轨道分类与轨道特征分析保留在 `e2m2e.algorithm` 算法层。

### 动力学、力模型、传播

- 动力学模型：CR3BP、含太阳解析摄动的 BCR4BP、EPPR 星历脉动旋转系、星历 N 体。5.13.0 在算法层新增椭圆限制性三体系统 ERTBP 与拟双圆限制性四体系统 QBCP。
- 积分与传播：Rust 积分器扩展、状态转移矩阵传播、事件检测、高精度星历外推。
- 力模型：点质量引力、第三体引力与间接项、球谐重力场与固体潮、指数大气、NRLMSISE00 大气阻力、炮弹模型、ECOM 9 系数光压、圆锥阴影、有限推力、连续小推力、相对论修正。5.13.0 为固体潮增加可选的耗散分量。
- 输出约定：公开接口使用 km、km/s、秒、UTC，设计响应给出统一状态三元组、GCRS 初始状态、会合系与 GCRS 标称星历。

### 转移设计

`design_orbit` 的 `transfer_design` 任务覆盖地月与地心转移，按 `shape.transfer_type` 支持五类路径：

- `hohmann`：两体霍曼转移与直接转移估量。
- `lunar_gravity_assist`：月球引力辅助。
- `weak_stability_boundary`：弱稳定边界低能捕获。
- `patched_conic`：月心 B 平面或双曲渐近线参数化的圆锥曲线拼接。
- `low_thrust`：基于 Q-law 分段与打靶配点的连续小推力转移。

算法层另含 Lambert 求解、多脉冲优化、主矢量检验、不变流形、庞加莱截面等工具。行星际多借力链搜索与多段低推力预设计已迁至独立仓库 [e2m2e-interplanetary](https://github.com/ouyangjiahong26/e2m2e-interplanetary)。

### 轨道保持

`control_orbit` 基于标称星历做蒙特卡洛保持仿真，支持目标点宽松、目标点严格、特征点三种控制律，以及叠加角动量管理的对应模式。输入可以引用轨道库记录或直接给星历，输出逐次机动、总速度增量统计、受控星历。

### 时空坐标转换

`TimeFrameSystem` 提供会合系、EPPR、J2000、GCRS、EBCRS 之间的六种耦合转换，其中 GCRS 与 EBCRS 的转换由 r2s2 与 calcephpy 完成。算法层另保留 J2000、ITRF93、IAU 2006、GMAT 兼容 ITRF、动态坐标轴等坐标工具。

### 轨道库

`Catalog` 把设计结果按一轨一记录保存为记录，提供查询、取回、标注、导出、删除、术语清单接口。记录同时保存 CR3BP 参考轨道与星历修正后的任务轨道数组段。库目录需要显式配置，任务结果可以按需自动入库。

## 支持的轨道类型

| 轨道类型 | `orbit_type` | 说明 |
| --------- | ------------- | ------ |
| DRO | `dro` | 远距离逆行轨道 |
| 直接顺行轨道 | `direct_prograde_orbit` | 远距离顺行轨道 |
| 低月轨 | `low_lunar_orbit` | 环月低轨，支持顺行与逆行 |
| Halo | `halo` | 共线点 Halo 轨道，L1 与 L2 各有独立设计域 |
| NRHO | `nrho` | 近直线 Halo 轨道，按近月点高度与南北族设计 |
| Lyapunov | `lyapunov` | 共线点平面周期轨道，支持 L1 到 L3 |
| Lissajous | `lissajous` | 共线点拟周期轨道，支持 L1 到 L3 |
| L4/L5 三频 Lissajous | `l4`、`l5` | 三角点邻域三模态拟周期轨道 |
| 轴向与垂直族 | `axial`、`vertical` | 共线点轴向与垂直周期轨道 |
| 共振轨道 | `resonant_orbit` | 共振轨道族 |
| 三角点周期族 | `l4_short_period_orbit`、`l4_long_period_orbit`、`l4_horseshoe` 及其 L5 对应族 | 短周期、长周期与马蹄轨道 |
| 椭圆冻结月球轨道 | `elliptical_lunar_frozen_orbit` | 环月椭圆冻结轨道 |
| 近地轨道 | `low_earth_orbit`、`medium_earth_orbit`、`highly_elliptical_orbit` | 近地低轨、近地中轨、近地大椭圆轨道 |

每条请求的合法区间用 `valid_ranges` 查询。

## 接口方式

### Python API

进程内 import 直接得到 Pydantic 响应对象，没有传输层信封开销。请求模型通过 `model_validate` 构造，失败时抛 `OrbitError`。

### MCP

安装 MCP 可选依赖：

```bash
uv pip install "e2m2e[mcp]"
e2m2e mcp-serve
```

在 MCP 客户端配置中注册 stdio 服务器（`command` 指向安装了 e2m2e 的环境里的可执行文件，多数 MCP 客户端都采用这一 `mcpServers` 格式）：

```json
{
  "mcpServers": {
    "e2m2e": {
      "command": "/path/to/venv/bin/e2m2e",
      "args": ["mcp-serve"],
      "cwd": "/path/to/e2m2e"
    }
  }
}
```

长任务由独立 worker 子进程执行，取消时终止该进程。

### CLI

工具名中的下划线改为连字符。使用 `e2m2e --help` 查看完整帮助：

```bash
e2m2e design-orbit --help
e2m2e orbit-propagation --help
```

stdout 是统一信封 JSON，进度与用法错误进 stderr。工具失败时退出码非零。

### GUI sidecar

```bash
e2m2e serve-stdio
```

stdio 上按行收发 JSON 信封，大数组以二进制帧传输。

## 快速开始

设计一条地月 L2 Halo 轨道并传播 7 天：

```python
from e2m2e.api import DesignOrbitRequest, design_orbit

response = design_orbit(
    DesignOrbitRequest.model_validate(
        {
            "kind": "orbit_design",
            "shape": {
                "orbit_type": "halo",
                "collinear_point": 2,
                "amplitude": 30000.0,
            },
            "window": {
                "epoch": [2024, 1, 1, 0, 0, 0.0],
                "duration": 7.0 * 86400.0,
            },
        }
    )
)

orbit = response.members[0].orbit
print(orbit.status.name, orbit.cause.name)
print(orbit.initial_state)
```

`initial_state` 是星历修正后的历元 GCRS 状态，单位为 km 与 km/s。完整响应模型、参数范围与失败状态见仓库文档。

## 安装

发行版只提供 wheel，不提供 sdist。公开 PyPI 安装：

```bash
uv pip install e2m2e
```

当前 wheel 支持 linux x86_64 与 windows x86_64。Linux wheel 要求 glibc 2.35 或更高版本，Python 接口覆盖 3.10 到 3.13。MCP 可选依赖的安装方式见上一节。

SPICE 内核不随 wheel 分发，首次使用前必须从 [e2m2e-assets](https://jihulab.com/cislunarspace/e2m2e-assets) 下载内核文件并设置环境变量：

```bash
export SPICE_KERNEL_DIR=/path/to/kernels
```

轨道库目录通过 `E2M2E_CATALOG_DIR` 设置，任务结果自动入库通过 `E2M2E_CATALOG_ENABLED` 打开，缺省关闭。

从源码开发：

```bash
git clone https://github.com/ouyangjiahong26/e2m2e.git
cd e2m2e
make dev
```

`make dev` 会准备 Python 依赖、CSPICE、必装的 SPICE 内核、Rust 扩展，内核下载失败时命令中止。Windows 用户需要先安装 `make`，例如使用 Scoop。不要直接运行 `uv sync`，项目约定的 Python 命令使用 `uv run --no-sync`。

## 项目架构

仓库按数据层、Rust 数值层、算法层、接口层组织，依赖由外向内单向。

- `e2m2e/data/` 是数据层，负责常数、SPICE 内核数据、坐标系数据、类型模板、轨道库存储。
- Rust 工作空间包含 `e2m2e-da`、`e2m2e-dyn`、`e2m2e-forces`、`e2m2e-integrators`、`e2m2e-propagation`、`e2m2e-spice` 6 个 crate，承担积分、传播、力模型、动力学、星历、轨道表征的数值路径。
- `e2m2e/algorithm/` 是算法层，编排动力学与力模型、轨道族、微分修正、转移、轨道保持、环面等算法。
- `e2m2e/api/` 是接口层，提供任务函数、`TimeFrameSystem`、`Catalog`、CLI、MCP、sidecar、请求模型。

## 相关资源

- [GitHub 仓库](https://github.com/ouyangjiahong26/e2m2e)
- [PyPI](https://pypi.org/project/e2m2e/)
- [使用文档源码](https://github.com/ouyangjiahong26/e2m2e/tree/master/docs)（在仓库内用 `make docs` 本地构建）
- [e2m2e-spatiography](https://github.com/ouyangjiahong26/e2m2e-spatiography)：地月空间分区分析
- [e2m2e-hjb](https://github.com/ouyangjiahong26/e2m2e-hjb)：HJB 与水平集工具链
- [e2m2e-interplanetary](https://github.com/ouyangjiahong26/e2m2e-interplanetary)：行星际借力与低推力预设计
