# ADR 0014：AI 助手接入 WorkBuddy 网关

状态：已接受
日期：2026-12-14
关联：deploy/nginx-ai-proxy.conf、docs/internal/develop.md、[ADR 0013](0013-remove-internal-portal.md)

## 背景

主站开放访问后，AI 问答页调用的同源 `/api/ai/v1/chat/completions` 在源站与雷池都返回 404。`deploy/nginx-ai-proxy.conf` 只是早期示例，指向 `api.deepseek.com`，线上从未落地。前端 `ai-chat-config.json` 已经写明模型 `cn:deepseek-v4.1-flash`，缺的只是服务端代理。

站点所在机器上已有 WorkBuddy Manager（`127.0.0.1:7864`），对外域名 `api.cislunarspace.cn`，提供 OpenAI 兼容接口与按密钥分发，可用模型里有 `deepseek-v4.1-flash`。

## 决策

1. 边缘 vhost 新增 `location ^~ /api/ai/`，转发到 `127.0.0.1:7864`，剥掉 `/api/ai` 前缀后正好是网关的 `/v1/chat/completions`。
2. 网关密钥由服务端注入。密钥放在 `/etc/nginx/snippets/cislunarspace-ai-gateway.conf`，权限 root 600，vhost 里 include 它，客户端发来的 Authorization 一律被覆盖。
3. WorkBuddy 侧使用专用密钥 `cislunarspace-site`，模型白名单只放行 `deepseek-v4.1-flash`，用量与仓库其他机器人分开统计。
4. API 请求不经过雷池 WAF。LLM 提示词里的 HTML、SQL 片段会被正文检测判成攻击，这也是 `api.cislunarspace.cn` 本身不进 WAF 的原因。
5. 限速放在 nginx，按来源 IP 每分钟 30 次、突发 10，超出返回 429。网关侧不设限速，公开接口需要独立兜底。
6. 只放行 POST，其余方法返回 403，请求体上限 1 MB，关闭缓冲以支持 SSE 流式。

## 后果

- AI 问答对匿名读者可用，每次调用记在 `cislunarspace-site` 这个密钥名下。
- 密钥轮换要在服务器上改 snippet 并 reload，仓库里只保留配置形状，不含明文。
- 问答依赖 WorkBuddy 网关的可用性，网关故障时 AI 入口报错，知识库正文不受影响。
- 限速按 IP，校园或公司共用出口时多人同时提问可能触发 429。
