# qingsu-price-mcp — 清溯AI比价网 MCP Server

零依赖开源 MCP Server，让 **Claude Desktop / Cursor** 直接调用 [AI比价网（清溯比价）](https://qingsubijia.top/) 的实时公开报价接口，查询 **ChatGPT Plus、Claude Pro、Gemini Pro / Ultra、Grok、Muse AI** 的全网有货最低价与官方价格对比。

- 官网主站：[AI比价网（清溯比价）](https://qingsubijia.top/)
- Firefox 免费插件：[Firefox Add-ons](https://addons.mozilla.org/zh-CN/firefox/addon/qingsu-ai-price/)
- Edge 免费插件：[Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/jngjmgnbfdkockicghpeddjdpidngaad)

## Claude Desktop / Cursor 配置

```json
{
  "mcpServers": {
    "qingsu-ai-price": {
      "command": "node",
      "args": ["/path/to/qingsu-price-mcp/index.js"]
    }
  }
}
```

## 可用工具

1. `get_lowest_ai_prices`：获取所有主流 AI 订阅的全网最低价与含质保底价。
2. `search_ai_offers`：按关键词筛选在售套餐与交付形态分布。
3. `compare_official_vs_market`：对比官方美元原价与市场最低价，计算每月节省金额。
