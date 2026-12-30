# AI 订阅与卡网实时比价雷达（清溯 AI 比价 / Qingsu AI Price Radar）

> **AI比价 · AI订阅比价 · 卡网比价 · AI比价雷达**：实时追踪 **ChatGPT Plus / Pro / Team、Claude Pro / Max 5x/20x、Cursor Pro、Gemini Pro / Ultra、OpenAI Codex、Grok Super、Kiro AI IDE、Muse AI** 及 **API 中转站** 的全网在售最低价、质保起价、防翻车成本红线与 30 天价格走势。

- 🌐 **在线实时比价雷达**：[https://qingsubijia.top/](https://qingsubijia.top/)
- 📊 **防翻车成本红线与热门专题**：
  - [ChatGPT Plus 卡网比价](https://qingsubijia.top/plans/chatgpt-plus) · [Claude Pro 比价](https://qingsubijia.top/plans/claude-pro) · [Claude Max 5x/20x 比价](https://qingsubijia.top/plans/claude-max)
  - [Cursor Pro 实时比价](https://qingsubijia.top/plans/cursor-pro) · [Gemini Pro / Ultra 比价](https://qingsubijia.top/plans/gemini-pro) · [Kiro AI IDE 比价](https://qingsubijia.top/plans/kiro)
  - [AI 中转 API 倍率与实时报价](https://qingsubijia.top/api-relay) · [官方跨区定价与内购指南](https://qingsubijia.top/official)
- 🧩 **浏览器比价插件**：
  - [Microsoft Edge 商店安装](https://microsoftedge.microsoft.com/addons/detail/jngjmgnbfdkockicghpeddjdpidngaad)
  - [Firefox Add-ons 安装](https://addons.mozilla.org/zh-CN/firefox/addon/qingsu-ai-price/)

---

## 实时卡网行情与官方基准对照

> 下表由 GitHub Actions 每 6 小时自动从 [清溯 AI 比价开放接口](https://qingsubijia.top/api/public/prices.json) 同步更新：

<!-- PRICE_TABLE_START -->
| 套餐名称 | 市场最低价 | 质保渠道起价 | 中位价 | 官方参考价 | 专题比价入口 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **ChatGPT Plus** | ¥19.8+ | ¥27.6+ | ¥52.9 | ¥145 ($20) | [查看实时报价](https://qingsubijia.top/plans/chatgpt-plus) |
| **Claude Pro** | ¥153.7+ | ¥184.8+ | ¥384.0 | ¥145 ($20) | [查看实时报价](https://qingsubijia.top/plans/claude-pro) |
| **Claude Max 5x/20x** | ¥74.8+ | ¥548.9+ | ¥550.0 | ¥725 ($100) | [查看实时报价](https://qingsubijia.top/plans/claude-max) |
| **Cursor Pro** | ¥12.0+ | ¥35.0+ | ¥68.0 | ¥145 ($20) | [查看实时报价](https://qingsubijia.top/plans/cursor-pro) |
| **Gemini Pro** | ¥56.25+ | ¥118.8+ | ¥163.3 | ¥145 ($19.99) | [查看实时报价](https://qingsubijia.top/plans/gemini-pro) |
| **Kiro AI IDE** | ¥1.1+ | ¥15.0+ | ¥25.0 | ¥145 ($20) | [查看实时报价](https://qingsubijia.top/plans/kiro) |
| **Grok Super** | ¥59.99+ | ¥75.0+ | ¥333.0 | ¥218 ($30) | [查看实时报价](https://qingsubijia.top/plans/grok-super) |
| **Muse AI** | ¥1.12+ | ¥1.16+ | ¥3.75 | — | [查看实时报价](https://qingsubijia.top/plans/muse) |
<!-- PRICE_TABLE_END -->

---

## 防翻车成本红线（避坑必看）

在 AI 订阅与卡网比价中，**“同款不同价”往往对应完全不同的交付形态与封号风险**：
- 🔴 **低价高危（< 官方价 12% 或标注不质保/日抛/白号）**：多为短期体验号、多人超售拼车或高风控黑卡渠道，随时可能掉线。
- 🟡 **核对质保（拼车合租 / 未明确质保天数）**：下单前务必确认是否支持改密、是否独享邮箱以及掉线赔付规则。
- 🟢 **稳妥优选（≥ 官方价 30% 且含明确质保/官方代充）**：适合主力长期使用，售后与稳定性更有保障。

---

## 零依赖 MCP Server (`qingsu-price-mcp`)

本项目内置零外部依赖的 Node.js MCP Server（[`mcp/index.js`](./mcp/index.js)），支持在 **Claude Desktop、Cursor、Windsurf、Antigravity** 中直接通过自然语言查询实时 AI 订阅底价与中转 API 行情：

```json
{
  "mcpServers": {
    "qingsu-price-radar": {
      "command": "node",
      "args": ["/path/to/ai-subscription-price-tracker/mcp/index.js"]
    }
  }
}
```

可用工具：
- `get_ai_prices`：获取主流 AI 订阅套餐实时最低价、质保起价与 30 天区间
- `search_ai_offers`：按关键词检索具体成品号、代充、拼车或中转 API 报价

---

## 开放数据接口

- 实时行情 JSON：`https://qingsubijia.top/api/public/prices.json`
- 官方跨区与内购指南：`https://qingsubijia.top/official`
- API 中转站倍率与实时报价：`https://qingsubijia.top/api-relay`
