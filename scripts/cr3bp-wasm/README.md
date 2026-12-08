# cr3bp-wasm

平面圆型限制性三体问题的轨迹积分器，编译为 wasm-gc，供站点中的 CR3BP 演示组件调用。

## 构建

需要 MoonBit 工具链，安装后 moon 位于 `~/.moon/bin`。在仓库根目录运行：

```sh
scripts/cr3bp-wasm/build.sh
```

脚本会编译本目录并把产物复制到 `web/.vuepress/public/wasm/cr3bp.wasm`。

## 导出接口

- `propagate(x0, y0, vx0, vy0, mu, dt, steps) -> Int`：返回实际写入的点数。
- `point_x(i) -> Double`、`point_y(i) -> Double`：按索引读取轨迹点。
- `jacobi(x, y, vx, vy, mu) -> Double`：计算雅可比常数。

轨迹缓冲区最多保存 6000 个点。质量比与初始条件取自 e2m2e 的
`design_dro` 与 `design_lyapunov`，动力学方程和雅可比常数采用同一套约定。
演示中的族选择与振幅滑杆读取
`web/.vuepress/public/wasm/cr3bp-families.json`。该文件由
`scripts/cr3bp-wasm/gen_families.py` 调用 e2m2e 的
`design_dro_family` 与 `design_lyapunov_family` 生成，每个成员只积分一个周期。
DRO 取公开族包络 1737 到 480000 km，实际成员覆盖 1812 到 477100 km。
L1 Lyapunov 取公开族包络 5000 到 200000 km，实际成员覆盖 5230 到 199146 km。
提交的 wasm 与族数据由 `web/.vuepress/theme/components/cr3bpWasm.test.ts` 校验，
覆盖全部族成员的单周期闭合与初始 C_J。演示组件的初始条件、步长与质量比见
`web/.vuepress/theme/components/Cr3bpWasmDemo.vue`。
