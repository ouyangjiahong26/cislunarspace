#!/usr/bin/env bash
# 保留服务器上每个备份前缀最近 keep 个目录，由 deploy.sh 通过 ssh 调用。
set -Eeuo pipefail

dist=$1
keep=$2

[[ "$dist" == /*/.vuepress/dist ]]
[[ "$keep" =~ ^[1-9][0-9]*$ ]]
[[ -d "$dist" ]]
dir=$(dirname -- "$dist")
[[ -d "$dir" ]]

for prefix in bak failed; do
  stale_text=$(find "$dir" -mindepth 1 -maxdepth 1 -type d -name "dist.$prefix-*" -printf '%f\n' |
    LC_ALL=C sort -r |
    tail -n +$((keep + 1)))
  stale=()
  if [[ -n "$stale_text" ]]; then
    mapfile -t stale <<<"$stale_text"
  fi
  if ((${#stale[@]} == 0)); then
    continue
  fi
  for name in "${stale[@]}"; do
    [[ "$name" == "dist.$prefix-"* ]] || exit 1
    printf '[deploy] 删除旧目录 %s/%s\n' "$dir" "$name"
    rm -rf -- "$dir/$name"
  done
done
