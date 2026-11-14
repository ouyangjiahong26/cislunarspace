#!/usr/bin/env bash
set -Eeuo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PRUNE="$SCRIPT_DIR/prune-site-releases.sh"

fail() {
  printf '失败：%s\n' "$*" >&2
  exit 1
}

make_tree() {
  local root=$1 count=$2
  local releases="$root/releases"
  mkdir -p "$releases"
  local i name
  for i in $(seq 1 "$count"); do
    name=$(printf '20260101-0000%02d-%d' "$i" "$i")
    mkdir "$releases/$name"
    mkdir "$releases/$name.failed"
  done
  mkdir "$releases/initial"
  mkdir "$releases/other"
  ln -s releases/20260101-000011-11 "$root/current"
  printf '%s\n' "$releases"
}

count_names() {
  find "$1" -mindepth 1 -maxdepth 1 -type d -printf '%f\n' | grep -E "$2" | wc -l
}

root=$(mktemp -d)
releases=$(make_tree "$root" 11)
mkdir "$releases/20260101-000000"
mkdir "$releases/20260101-000000.failed"
current="$root/current"
out=$(bash "$PRUNE" "$releases" 10 "$current")
[[ $(count_names "$releases" '^[0-9]{8}-[0-9]{6}(-[0-9]+)?$') -eq 10 ]] || fail '普通 release 应保留最近 10 个'
[[ $(count_names "$releases" '\.failed$') -eq 10 ]] || fail 'failed 目录应保留 10 个'
[[ ! -d "$releases/20260101-000001-1" ]] || fail '最旧的普通 release 未删除'
[[ ! -d "$releases/20260101-000001-1.failed" ]] || fail '最旧的 failed 目录未删除'
[[ ! -d "$releases/20260101-000000" ]] || fail '只有时间戳的旧 release 未删除'
[[ ! -d "$releases/20260101-000000.failed" ]] || fail '只有时间戳的旧 failed 目录未删除'
[[ -d "$releases/20260101-000011-11" ]] || fail 'current 指向的 release 被误删'
[[ -d "$releases/20260101-000010-10" ]] || fail '最新的普通 release 被误删'
[[ -d "$releases/initial" ]] || fail 'initial 被误删'
[[ -d "$releases/other" ]] || fail '非匹配目录被误删'
[[ "$(readlink "$current")" == 'releases/20260101-000011-11' ]] || fail 'current 符号链接被改写'
grep -q '删除旧目录' <<<"$out" || fail '删除时未输出日志'
rm -rf "$root"

root=$(mktemp -d)
releases=$(make_tree "$root" 11)
# current 指向最旧的 release，保护分支必须让它保留。
ln -sfn releases/20260101-000001-1 "$root/current"
out=$(bash "$PRUNE" "$releases" 10 "$root/current")
[[ -d "$releases/20260101-000001-1" ]] || fail 'current 排到保留窗口外时被误删'
[[ $(count_names "$releases" '^[0-9]{8}-[0-9]{6}(-[0-9]+)?$') -eq 11 ]] || fail 'current 排到窗口外时应保留 keep+1 个'
rm -rf "$root"

root=$(mktemp -d)
releases=$(make_tree "$root" 11)
ln -sfn releases/initial "$root/current"
out=$(bash "$PRUNE" "$releases" 10 "$root/current")
[[ -d "$releases/initial" ]] || fail 'current 指向 initial 时 initial 被误删'
[[ $(count_names "$releases" '^[0-9]{8}-[0-9]{6}(-[0-9]+)?$') -eq 10 ]] || fail 'current 指向 initial 时普通 release 应保留 10 个'
rm -rf "$root"

root=$(mktemp -d)
releases=$(make_tree "$root" 10)
current="$root/current"
out=$(bash "$PRUNE" "$releases" 10 "$current")
[[ $(count_names "$releases" '^[0-9]{8}-[0-9]{6}(-[0-9]+)?$') -eq 10 ]] || fail '恰好 10 个普通 release 被误删'
[[ $(count_names "$releases" '\.failed$') -eq 10 ]] || fail '恰好 10 个 failed 目录被误删'
[[ -z "$out" ]] || fail '恰好 10 个时不应有删除输出'
rm -rf "$root"

root=$(mktemp -d)
releases=$(make_tree "$root" 1)
current="$root/current"
if bash "$PRUNE" "$releases" 0 "$current" >/dev/null 2>&1; then
  fail 'keep=0 应失败'
fi
if bash "$PRUNE" "$releases" 10 "$root/missing" >/dev/null 2>&1; then
  fail '缺少 current 链接应失败'
fi
rm -rf "$root"

printf '通过\n'
