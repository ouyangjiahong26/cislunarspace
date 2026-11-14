#!/usr/bin/env bash
# 保留 releases 下每个类别最近 keep 个目录，current 指向的目录始终保留。
set -Eeuo pipefail

releases_dir=$1
keep=$2
current_link=$3

[[ "$releases_dir" == /* && "$releases_dir" != "/" ]]
[[ "$keep" =~ ^[1-9][0-9]*$ ]]
[[ -L "$current_link" ]]
current_target=$(readlink "$current_link")
[[ "$current_target" == releases/* ]]
current_name=${current_target#releases/}
[[ "$current_name" == "initial" || "$current_name" =~ ^[0-9]{8}-[0-9]{6}(-[0-9]+)?$ ]]

for kind in release failed; do
  if [[ "$kind" == release ]]; then
    regex='^[0-9]{8}-[0-9]{6}(-[0-9]+)?$'
  else
    regex='^[0-9]{8}-[0-9]{6}(-[0-9]+)?\.failed$'
  fi
  candidates_text=$(
    find "$releases_dir" -mindepth 1 -maxdepth 1 -type d -printf '%f\n' |
      while IFS= read -r name; do
        if [[ "$name" =~ $regex ]]; then
          printf '%s\n' "$name"
        fi
      done |
      LC_ALL=C sort -r
  )
  candidates=()
  if [[ -n "$candidates_text" ]]; then
    mapfile -t candidates <<<"$candidates_text"
  fi
  kept=0
  for name in "${candidates[@]}"; do
    if ((kept < keep)); then
      kept=$((kept + 1))
      continue
    fi
    if [[ "$kind" == release && "$name" == "$current_name" ]]; then
      continue
    fi
    [[ "$name" =~ $regex ]] || exit 1
    printf '[deploy] 删除旧目录 %s/%s\n' "$releases_dir" "$name"
    rm -rf -- "$releases_dir/$name"
  done
done
