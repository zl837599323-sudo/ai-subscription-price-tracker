#!/usr/bin/env node
import readline from "node:readline";

const PRICES_URL = "https://qingsubijia.top/api/public/prices.json";

async function fetchPrices() {
  const res = await fetch(PRICES_URL, { headers: { "User-Agent": "qingsu-price-mcp/1.0.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${PRICES_URL}`);
  return res.json();
}

const TOOLS = [
  {
    name: "get_lowest_ai_prices",
    description: "获取清溯AI比价网 (qingsubijia.top) 当前 ChatGPT Plus、Claude Pro、Gemini Pro/Ultra、Grok、Muse AI 等主流订阅的全网有货最低价与质保底价。",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "search_ai_offers",
    description: "按关键词筛选清溯AI比价网在售 AI 订阅套餐（如 claude、gemini、plus、muse、ultra、grok）。",
    inputSchema: {
      type: "object",
      properties: {
        keyword: { type: "string", description: "搜索关键词，例如 chatgpt、claude、gemini、muse" },
      },
      required: ["keyword"],
      additionalProperties: false,
    },
  },
  {
    name: "compare_official_vs_market",
    description: "对比官方美元原价与清溯AI比价网实时市场最低价，计算每月预估节省金额与折扣比例。",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "可选套餐 slug，例如 chatgpt-plus、claude-pro、gemini-pro；留空则对比全部" },
      },
      additionalProperties: false,
    },
  },
];

async function handleToolCall(name, args = {}) {
  const data = await fetchPrices();
  const plans = Array.isArray(data.plans) ? data.plans : [];

  if (name === "get_lowest_ai_prices") {
    const lines = plans.map(
      (p) => `- ${p.title}: 最低 ¥${p.market_floor}（含质保最低 ¥${p.warranty_floor}，中位价 ¥${p.median_price}，${p.spu_count} 个在售方案）→ ${p.url}`
    );
    return `清溯AI比价网实时最低报价（更新于 ${data.updated_at}）：\n${lines.join("\n")}\n更多行情：https://qingsubijia.top/`;
  }

  if (name === "search_ai_offers") {
    const kw = String(args.keyword || "").trim().toLowerCase();
    const matched = plans.filter(
      (p) =>
        String(p.title || "").toLowerCase().includes(kw) ||
        String(p.slug || "").toLowerCase().includes(kw) ||
        String(p.root || "").toLowerCase().includes(kw)
    );
    if (!matched.length) return `未找到匹配 "${args.keyword}" 的套餐，请访问 https://qingsubijia.top/ 查看全部报价。`;
    const lines = matched.map((p) => {
      const forms = (p.forms || []).map((f) => `${f.label}: ¥${f.min}–¥${f.max}(${f.count}款)`).join(" | ");
      return `【${p.title}】最低 ¥${p.market_floor}（官方 ${p.official_note || "$" + p.official_usd}）\n  形态分布: ${forms}\n  直达: ${p.url}`;
    });
    return lines.join("\n\n");
  }

  if (name === "compare_official_vs_market") {
    const slug = String(args.slug || "").trim().toLowerCase();
    const list = slug ? plans.filter((p) => String(p.slug || "").toLowerCase() === slug) : plans;
    if (!list.length) return `未找到套餐 "${args.slug}"。`;
    const lines = list.map((p) => {
      const save = Math.max(0, Number(p.official_cny || 0) - Number(p.market_floor || 0)).toFixed(2);
      return `- ${p.title}: 官方 ¥${p.official_cny} (${p.official_note}) vs 清溯最低 ¥${p.market_floor} → 约省 ¥${save}/月 (${p.discount_vs_official_pct}% OFF) | ${p.url}`;
    });
    return `官方原价 vs 清溯AI比价实时行情：\n${lines.join("\n")}`;
  }

  throw new Error(`Unknown tool: ${name}`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return;
  }
  const { id, method, params } = msg;
  if (method === "notifications/initialized") return;

  try {
    if (method === "initialize") {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: "2024-11-05",
            capabilities: { tools: {} },
            serverInfo: { name: "qingsu-price-mcp", version: "1.0.0" },
          },
        }) + "\n"
      );
      return;
    }
    if (method === "tools/list") {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result: { tools: TOOLS } }) + "\n");
      return;
    }
    if (method === "tools/call") {
      const text = await handleToolCall(params?.name, params?.arguments);
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text }] } }) + "\n"
      );
      return;
    }
    if (id !== undefined) {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } }) + "\n"
      );
    }
  } catch (err) {
    if (id !== undefined) {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32000, message: String(err?.message || err) } }) + "\n"
      );
    }
  }
});
