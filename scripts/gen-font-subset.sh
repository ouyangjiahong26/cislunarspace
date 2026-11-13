#!/usr/bin/env bash
# 重新生成 web/.vuepress/public/fonts/NotoSansSC-Var.woff2（自托管 Noto Sans SC
# 可变字重子集，SIL OFL 1.1，许可证 OFL.txt 随字体目录一同发布）。
# 依赖：curl、python3、fonttools 与 brotli
# （pip install --user --break-system-packages fonttools brotli）。
# 字符集口径：web/ 全部 .md/.vue/.ts（排除 node_modules、dist、.git 与
# *.test.ts）与 .vuepress/ref.bib、生成物 .vuepress/public/bibliography.json
# 出现过的码点（参考文献页文字来自 ref.bib，不扫会回退系统字体），并集
# ASCII、拉丁补充、通用标点、上标、字母式符号、箭头、数学运算符、几何图
# 形、CJK 标点与全角形式区间。
# 正文出现子集外字符时回退系统字体，扩字后需重跑本脚本。
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
web="$root/web"
fonts="$web/.vuepress/public/fonts"
out="$fonts/NotoSansSC-Var.woff2"
# 同目录临时名由 $out 推导，pyftsubset 失败时由 trap 清理，避免残留发布目录
tmpout="$fonts/.$(basename "$out").tmp"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp" "$tmpout"' EXIT

# 上游固定到 google/fonts 的具体 commit，避免 main 分支漂移导致重建产物变动
upstream=2894aab31764f10f29c421bdfd2340d3b382d384
base="https://github.com/google/fonts/raw/$upstream/ofl/notosanssc"

# 1. 下载 Noto Sans SC 可变字体与 OFL 许可证（-f：路径失效时直接报错）
curl -sfL -o "$tmp/NotoSansSC-VF.ttf" "$base/NotoSansSC%5Bwght%5D.ttf"
curl -sfL -o "$tmp/OFL.txt" "$base/OFL.txt"

# 2. 收集字符集，输出 pyftsubset 的 --unicodes-file 格式
python3 - "$web" "$tmp/unicodes.txt" <<'PY'
import os
import sys

web, out = sys.argv[1], sys.argv[2]
chars = set()
extra = [
    os.path.join(web, '.vuepress', 'ref.bib'),
    os.path.join(web, '.vuepress', 'public', 'bibliography.json'),
]
missing = [p for p in extra if not os.path.isfile(p)]
if missing:
    for p in missing:
        print(f'缺少字符集输入 {p}（bibliography.json 由 npm run gen-sidebar 生成）', file=sys.stderr)
    sys.exit(1)
paths = []
for root, dirs, files in os.walk(web):
    dirs[:] = [d for d in dirs if d not in ('node_modules', 'dist', '.git')]
    for f in files:
        if f.endswith(('.md', '.vue', '.ts')) and not f.endswith('.test.ts'):
            paths.append(os.path.join(root, f))
paths.extend(extra)
for p in paths:
    with open(p, encoding='utf-8') as fh:
        chars.update(fh.read())
ranges = [
    (0x20, 0x7E), (0xA0, 0xFF), (0x2000, 0x206F), (0x2070, 0x209F),
    (0x2100, 0x214F), (0x2190, 0x21FF), (0x2200, 0x22FF), (0x25A0, 0x25FF),
    (0x3000, 0x303F), (0xFF00, 0xFFEF),
]
for lo, hi in ranges:
    chars.update(chr(c) for c in range(lo, hi + 1))
chars -= {'\n', '\r', '\t'}
with open(out, 'w', encoding='utf-8') as fh:
    fh.write(','.join(f'U+{ord(c):04X}' for c in sorted(chars)))
print(f'charset: {len(chars)} codepoints')
PY

# 3. 子集化为 WOFF2（保留全部 OpenType layout features，去 hinting）。
#    产物先写目标目录内的临时文件，再同目录 mv（rename）原子替换；
#    mktemp 的 /tmp 与仓库通常不同文件系统，跨文件系统 mv 退化为
#    复制加删除，中途失败会留下截断文件。
mkdir -p "$fonts"
pyftsubset "$tmp/NotoSansSC-VF.ttf" --output-file="$tmpout" \
  --flavor=woff2 --unicodes-file="$tmp/unicodes.txt" --layout-features='*' --no-hinting
mv "$tmpout" "$out"
mv "$tmp/OFL.txt" "$fonts/OFL.txt"
ls -la "$out" "$fonts/OFL.txt"
