#!/usr/bin/env bash
set -Eeuo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "$SCRIPT_DIR/.." && pwd)"
WEB_DIR="$REPO_ROOT/web"
LOCAL_DIST="$WEB_DIR/.vuepress/dist"
CHECK_DICTIONARY="$SCRIPT_DIR/check-glossary-artifact.mjs"

SSH_TARGET="${CISLUNSPACE_SSH_TARGET:-jump}"
RELEASE_ROOT="${CISLUNSPACE_RELEASE_ROOT:-/srv/www/cislunarspace}"
RELEASES_DIR="$RELEASE_ROOT/releases"
CURRENT_LINK="$RELEASE_ROOT/current"
SITE_HOST="${CISLUNSPACE_SITE_HOST:-cislunarspace.cn}"
ORIGIN_URL="${CISLUNSPACE_ORIGIN_URL:-http://127.0.0.1:8081}"
KEEP_RELEASES="${CISLUNSPACE_KEEP_RELEASES:-10}"
RELEASE="$(date -u +%Y%m%d-%H%M%S)-$$"
NEW_RELEASE="$RELEASES_DIR/$RELEASE"
FAILED_RELEASE="$NEW_RELEASE.failed"
PREVIOUS_TARGET=""

BUILD=1
DRY_RUN=0
SWITCHED=0

usage() {
  cat <<'EOF'
用法：scripts/deploy.sh [--dry-run] [--no-build]

默认在本机构建站点，上传 dist 到新的 release 目录，切换 current 符号链接，
再从服务器回环源站校验公网内容。
  --dry-run   只检查环境与现有产物，不构建、不上传、不切换
  --no-build  复用现有 dist，仍执行上传、切换与源站校验
  -h, --help  显示帮助

环境变量：
  CISLUNSPACE_SSH_TARGET       SSH 目标，默认 jump
  CISLUNSPACE_RELEASE_ROOT     release 根目录，默认 /srv/www/cislunarspace
  CISLUNSPACE_SITE_HOST        源站校验的 Host 头，默认 cislunarspace.cn
  CISLUNSPACE_ORIGIN_URL       回环静态源站，默认 http://127.0.0.1:8081
  CISLUNSPACE_KEEP_RELEASES    普通 release 与 failed 目录各保留的最近数量，默认 10
EOF
}

log() {
  printf '[deploy] %s\n' "$*"
}

fail() {
  printf '[deploy] 错误：%s\n' "$*" >&2
  exit 1
}

while (($# > 0)); do
  case "$1" in
    --dry-run) DRY_RUN=1 ;;
    --no-build) BUILD=0 ;;
    -h|--help)
      usage
      exit 0
      ;;
    *) fail "未知参数：$1" ;;
  esac
  shift
done

[[ "$RELEASE_ROOT" == /* && "$RELEASE_ROOT" != "/" ]] || fail 'RELEASE_ROOT 必须是非根目录的绝对路径'
[[ "$RELEASE_ROOT" != *[[:space:]]* ]] || fail 'RELEASE_ROOT 不能包含空白字符'
[[ "$SITE_HOST" =~ ^[A-Za-z0-9.-]+$ ]] || fail 'SITE_HOST 必须是主机名或 IP'
[[ "$ORIGIN_URL" == http://* || "$ORIGIN_URL" == https://* ]] || fail 'ORIGIN_URL 必须是 HTTP 或 HTTPS 地址'
[[ "$KEEP_RELEASES" =~ ^[1-9][0-9]*$ ]] || fail 'CISLUNSPACE_KEEP_RELEASES 必须是正整数'

for command_name in ssh rsync node npm git; do
  command -v "$command_name" >/dev/null || fail "本机缺少命令：$command_name"
done

remote_preflight() {
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$RELEASE_ROOT" "$RELEASES_DIR" "$CURRENT_LINK" "$NEW_RELEASE" "$FAILED_RELEASE" <<'REMOTE'
set -Eeuo pipefail
release_root=$1
releases_dir=$2
current=$3
new_release=$4
failed=$5
[[ "$release_root" == /* && "$release_root" != "/" ]]
[[ "$releases_dir" == "$release_root/releases" ]]
[[ "$current" == "$release_root/current" ]]
[[ "$new_release" == "$releases_dir/"* ]]
[[ "$failed" == "$new_release.failed" ]]
command -v rsync >/dev/null
command -v curl >/dev/null
[[ -d "$release_root" && -d "$releases_dir" ]]
[[ -L "$current" ]]
current_target=$(readlink "$current")
[[ "$current_target" == releases/* ]]
[[ -d "$release_root/$current_target" ]]
[[ ! -e "$new_release" && ! -e "$failed" ]]
[[ -w "$releases_dir" && -w "$release_root" ]]
REMOTE
}

read_current_target() {
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$CURRENT_LINK" <<'REMOTE'
set -Eeuo pipefail
current=$1
[[ "$current" == */current ]]
[[ -L "$current" ]]
readlink "$current"
REMOTE
}

validate_local_artifacts() {
  [[ -d "$LOCAL_DIST" ]] || fail "本地 dist 不存在：$LOCAL_DIST"
  node "$CHECK_DICTIONARY" "$LOCAL_DIST/glossary-dictionary.json"
  [[ -s "$LOCAL_DIST/resources-tools/glossary-api/index.html" ]] || fail 'dist 缺少词典接入指南页'
  grep -q '/resources-tools/glossary-api/' "$LOCAL_DIST/sitemap.xml" || fail 'sitemap 未收录词典接入指南页'
}

prepare_release() {
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$NEW_RELEASE" <<'REMOTE'
set -Eeuo pipefail
new_release=$1
[[ "$new_release" == */releases/* ]]
[[ ! -e "$new_release" ]]
mkdir -m 755 -- "$new_release"
REMOTE
}

verify_release() {
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$NEW_RELEASE" <<'REMOTE'
set -Eeuo pipefail
release=$1
[[ "$release" == */releases/* ]]
[[ -s "$release/glossary-dictionary.json" ]]
[[ -s "$release/resources-tools/glossary-api/index.html" ]]
[[ -s "$release/sitemap.xml" ]]
[[ -d "$release/assets" ]]
REMOTE
}

switch_current() {
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$CURRENT_LINK" "$RELEASE" <<'REMOTE'
set -Eeuo pipefail
current=$1
release=$2
[[ "$current" == */current ]]
[[ "$release" =~ ^[0-9]{8}-[0-9]{6}-[0-9]+$ ]]
tmp="$current.next-$release"
[[ ! -e "$tmp" ]]
ln -s "releases/$release" "$tmp"
mv -Tf -- "$tmp" "$current"
REMOTE
}

validate_origin() {
  local base="${ORIGIN_URL%/}"
  local dictionary_url="$base/glossary-dictionary.json?deploy=$RELEASE"
  local guide_url="$base/resources-tools/glossary-api/?deploy=$RELEASE"
  local attempt
  local body
  local code
  for attempt in 1 2 3 4 5; do
    log "源站校验第 $attempt 次"
    if body=$(ssh -o BatchMode=yes "$SSH_TARGET" "curl -fsS --connect-timeout 5 --max-time 30 -H 'Host: $SITE_HOST' '$dictionary_url'"); then
      if printf '%s' "$body" | node "$CHECK_DICTIONARY" -; then
        code=$(ssh -o BatchMode=yes "$SSH_TARGET" "curl -sS -o /dev/null -w '%{http_code}' --connect-timeout 5 --max-time 30 -H 'Host: $SITE_HOST' '$guide_url'") || true
        if [[ "$code" == "200" ]]; then
          return 0
        fi
      fi
    fi
    sleep 2
  done
  return 1
}

rollback_release() {
  log '源站校验失败，恢复上一版 current'
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$CURRENT_LINK" "$PREVIOUS_TARGET" "$NEW_RELEASE" "$FAILED_RELEASE" <<'REMOTE'
set -Eeuo pipefail
current=$1
previous=$2
release=$3
failed=$4
[[ "$current" == */current ]]
[[ "$previous" == releases/* ]]
[[ "$release" == */releases/* ]]
[[ "$failed" == "$release.failed" ]]
if [[ -d "$release" ]]; then
  tmp="$current.prev-$$"
  [[ ! -e "$tmp" ]]
  ln -s "$previous" "$tmp"
  mv -Tf -- "$tmp" "$current"
  mv -- "$release" "$failed"
  printf '[deploy] 已恢复上一版并保留失败目录 %s\n' "$failed"
else
  printf '[deploy] 新版本目录不存在，无需恢复\n'
fi
REMOTE
}

mark_failed_release() {
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$NEW_RELEASE" "$FAILED_RELEASE" <<'REMOTE'
set -Eeuo pipefail
release=$1
failed=$2
[[ "$release" == */releases/* ]]
[[ "$failed" == "$release.failed" ]]
if [[ -d "$release" ]]; then
  [[ ! -e "$failed" ]]
  mv -- "$release" "$failed"
  printf '[deploy] 保留不完整目录 %s\n' "$failed"
fi
REMOTE
}

prune_releases() {
  ssh -o BatchMode=yes "$SSH_TARGET" bash -s -- "$RELEASES_DIR" "$KEEP_RELEASES" "$CURRENT_LINK" < "$SCRIPT_DIR/prune-site-releases.sh"
}

on_error() {
  local exit_code=$?
  trap - ERR
  if ((SWITCHED == 1)); then
    rollback_release || printf '[deploy] 自动回滚失败，请立即检查 current 符号链接\n' >&2
  else
    mark_failed_release || printf '[deploy] 标记不完整目录失败，请检查 releases 目录\n' >&2
  fi
  exit "$exit_code"
}
trap on_error ERR
trap 'exit 130' INT
trap 'exit 143' TERM

if ((DRY_RUN == 1)); then
  log "SSH 目标：$SSH_TARGET"
  log "release 根目录：$RELEASE_ROOT"
  log "源站地址：$ORIGIN_URL，Host：$SITE_HOST"
  log '只读检查，不构建、不上传、不切换'
  remote_preflight
  validate_local_artifacts
  log 'dry-run 通过'
  exit 0
fi

[[ -z "$(git -C "$REPO_ROOT" status --porcelain)" ]] || fail '工作区有未提交改动，请先提交或储藏后再发布'

if ((BUILD == 1)); then
  log '本机构建站点'
  npm --prefix "$WEB_DIR" run build
else
  log '按 --no-build 复用现有 dist'
fi
validate_local_artifacts

log '检查服务器 release 布局'
remote_preflight
PREVIOUS_TARGET="$(read_current_target)"
[[ "$PREVIOUS_TARGET" == releases/* ]] || fail 'current 必须指向 releases 下的目录'

log "创建新 release 目录 $NEW_RELEASE"
prepare_release

log "上传 dist 到 $NEW_RELEASE"
rsync -az --protect-args -e 'ssh -o BatchMode=yes' "$LOCAL_DIST/" "$SSH_TARGET:$NEW_RELEASE/"
verify_release

log "切换 current 到 releases/$RELEASE"
SWITCHED=1
switch_current
if ! validate_origin; then
  SWITCHED=0
  if ! rollback_release; then
    log '警告：自动回滚失败，请立即检查 current 符号链接'
  fi
  fail '源站校验失败，已尝试恢复上一版'
fi
SWITCHED=0

log "清理旧 release，普通目录与 failed 目录各保留最近 $KEEP_RELEASES 个"
if ! prune_releases; then
  log '警告：清理旧 release 失败，新版本已经发布'
fi

log '发布完成'
log "current -> releases/$RELEASE"
log "上一版保留在 $PREVIOUS_TARGET"
