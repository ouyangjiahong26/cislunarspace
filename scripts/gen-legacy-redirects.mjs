// 生成 deploy/cislunarspace-legacy-redirects.conf：旧地址到规范地址的 nginx map。
//
// 来源有两部分。deploy/legacy-redirects.json 是手工维护的映射，收录服务器日志里
// 爬虫仍在请求的旧分类路径、重复词条合并前的路径与 ai-chat、GLOSSARY 的旧 .html 地址。
// 术语词典把词条迁入子分类后，web/glossary/dynamics/<子类>/<slug>.md 的词条曾位于
// /glossary/dynamics/<slug>/，这部分按目录结构推导，中英文各一份。
//
// 用法（先在 web/ 下执行 npm run build，脚本用 dist 校验目标页面存在）：
//   node scripts/gen-legacy-redirects.mjs
// 输出写到 deploy/cislunarspace-legacy-redirects.conf，部署时复制到服务器
// /etc/nginx/conf.d/ 并 reload。map_hash_bucket_size 要在 nginx.conf 的 http 块内、
// 首个 map 指令之前设置，当前为 256。

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const webDir = path.join(repoRoot, "web");
const distDir = path.join(webDir, ".vuepress", "dist");
const manualPath = path.join(repoRoot, "deploy", "legacy-redirects.json");
const outputPath = path.join(
  repoRoot,
  "deploy",
  "cislunarspace-legacy-redirects.conf",
);

function pageExists(route) {
  return fs.existsSync(
    path.join(distDir, route.replace(/^\/+/, ""), "index.html"),
  );
}

function listSubcategoryEntries(prefix) {
  const result = [];
  const root = path.join(webDir, prefix);
  if (!fs.existsSync(root)) return result;
  for (const sub of fs.readdirSync(root).sort()) {
    const subDir = path.join(root, sub);
    if (!fs.statSync(subDir).isDirectory()) continue;
    for (const file of fs.readdirSync(subDir).sort()) {
      if (!file.endsWith(".md") || file.startsWith("README")) continue;
      result.push({ prefix, sub, slug: file.slice(0, -3) });
    }
  }
  return result;
}

const manual = JSON.parse(fs.readFileSync(manualPath, "utf8"));
const liveSources = Object.keys(manual).filter((route) => pageExists(route));
if (liveSources.length > 0) {
  throw new Error(
    `手工映射的源路径仍是现役页面，启用后会被 301 走：${liveSources.join("，")}。先合并或删除这些页面再生成映射。`,
  );
}
const redirects = new Map(Object.entries(manual));
let derived = 0;
for (const prefix of ["glossary/dynamics/", "en/glossary/dynamics/"]) {
  for (const { prefix: p, sub, slug } of listSubcategoryEntries(prefix)) {
    const oldRoute = `/${p}${slug}/`;
    const newRoute = `/${p}${sub}/${slug}/`;
    if (pageExists(oldRoute)) continue;
    const existing = redirects.get(oldRoute);
    if (existing && existing !== newRoute) {
      throw new Error(
        `${oldRoute} 已映射到 ${existing}，与推导结果 ${newRoute} 冲突`,
      );
    }
    if (!existing) {
      redirects.set(oldRoute, newRoute);
      derived += 1;
    }
  }
}

// 目标本身也是旧地址时沿着映射链走到最终页面，避免两跳重定向。
function resolveTarget(route, seen = new Set()) {
  if (seen.has(route))
    throw new Error(`映射成环：${[...seen, route].join(" -> ")}`);
  seen.add(route);
  const next = redirects.get(route);
  return next ? resolveTarget(next, seen) : route;
}
for (const [from] of redirects) {
  const final = resolveTarget(from);
  if (final !== redirects.get(from)) redirects.set(from, final);
}

const sorted = [...redirects.entries()].sort(([a], [b]) =>
  a < b ? -1 : a > b ? 1 : 0,
);
const missing = sorted.filter(([, target]) => !pageExists(target));
if (missing.length > 0) {
  throw new Error(
    `目标页面不存在：${missing.map(([from, to]) => `${from} -> ${to}`).join("，")}`,
  );
}

const lines = [
  "# 旧地址到规范地址的 301 映射。由 scripts/gen-legacy-redirects.mjs 生成，不要手工编辑。",
  "# 覆盖术语目录迁移到子分类的旧路径、重复词条合并前的路径与 ai-chat、GLOSSARY 的旧 .html 地址。",
  "# map_hash_bucket_size 需在 nginx.conf 的 http 块内、首个 map 之前设置，当前为 256。",
  "map $uri $cislunar_legacy_redirect {",
  "    default 0;",
  ...sorted.map(([from, to]) => `    ${from} ${to};`),
  "}",
];
fs.writeFileSync(outputPath, `${lines.join("\n")}\n`);
console.log(
  `written ${path.relative(repoRoot, outputPath)}: ${sorted.length} redirects (${Object.keys(manual).length} manual, ${derived} derived)`,
);
