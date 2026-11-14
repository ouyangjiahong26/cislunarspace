#!/usr/bin/env bash
set -Eeuo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PRUNE="$SCRIPT_DIR/prune-deploy-backups.sh"

fail() {
  printf '失败：%s\n' "$*" >&2
  exit 1
}

make_tree() {
  local root=$1 count=$2
  local base="$root/web/.vuepress"
  local dist="$base/dist"
  mkdir -p "$dist"
  local i name
  for i in $(seq 1 "$count"); do
    name=$(printf 'dist.bak-20260101T0000%02dZ-%d' "$i" "$i")
    mkdir "$base/$name"
    name=$(printf 'dist.failed-20260101T0000%02dZ-%d' "$i" "$i")
    mkdir "$base/$name"
  done
  mkdir "$base/dist.deploy-20260101T000000Z-1"
  mkdir "$base/dist.bak"
  mkdir "$base/other.bak-1"
  : > "$base/dist.bak-file"
  printf '%s\n' "$base"
}

count_dirs() {
  find "$1" -mindepth 1 -maxdepth 1 -type d -name "$2" | wc -l
}

root=$(mktemp -d)
base=$(make_tree "$root" 11)
dist="$base/dist"
out=$(bash "$PRUNE" "$dist" 10)
[[ $(count_dirs "$base" 'dist.bak-*') -eq 10 ]] || fail '11 个 bak 应保留 10 个'
[[ $(count_dirs "$base" 'dist.failed-*') -eq 10 ]] || fail '11 个 failed 应保留 10 个'
[[ ! -d "$base/dist.bak-20260101T000001Z-1" ]] || fail '最旧的 bak 未删除'
[[ ! -d "$base/dist.failed-20260101T000001Z-1" ]] || fail '最旧的 failed 未删除'
[[ -d "$base/dist.bak-20260101T000011Z-11" ]] || fail '最新的 bak 被误删'
[[ -d "$base/dist.deploy-20260101T000000Z-1" ]] || fail 'deploy 暂存目录被误删'
[[ -d "$base/dist.bak" ]] || fail '非前缀目录被误删'
[[ -d "$base/other.bak-1" ]] || fail '非匹配目录被误删'
[[ -f "$base/dist.bak-file" ]] || fail '同前缀普通文件被误删'
grep -q '删除旧目录' <<<"$out" || fail '删除时未输出日志'
rm -rf "$root"

root=$(mktemp -d)
base=$(make_tree "$root" 10)
dist="$base/dist"
out=$(bash "$PRUNE" "$dist" 10)
[[ $(count_dirs "$base" 'dist.bak-*') -eq 10 ]] || fail '恰好 10 个 bak 被误删'
[[ -z "$out" ]] || fail '恰好 10 个时不应有删除输出'
rm -rf "$root"

root=$(mktemp -d)
base=$(make_tree "$root" 1)
dist="$base/dist"
if bash "$PRUNE" "$dist" 0 >/dev/null 2>&1; then
  fail 'keep=0 应失败'
fi
if bash "$PRUNE" '/tmp/not-a-dist' 10 >/dev/null 2>&1; then
  fail '非法 dist 路径应失败'
fi
rm -rf "$root"

printf '通过\n'
