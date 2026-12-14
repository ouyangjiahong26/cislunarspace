#!/usr/bin/env bash
# 构建 CR3BP 的 Wasm 模块并复制到站点静态资源目录。
# 需要 MoonBit 工具链，安装后 moon 位于 ~/.moon/bin。
set -euo pipefail

cd "$(dirname "$0")"

moon build --target wasm-gc --release

mkdir -p ../../web/.vuepress/public/wasm
cp _build/wasm-gc/release/build/cr3bp-wasm.wasm ../../web/.vuepress/public/wasm/cr3bp.wasm
