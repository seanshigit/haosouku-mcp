#!/usr/bin/env node
/**
 * Zero-dependency stdio MCP Server (JSON-RPC 2.0) for https://haosouku.com.
 * Exposes public cloud-drive resource search and 96k+ media catalog lookup to AI agents.
 */
import readline from "node:readline";

const BASE_URL = (process.env.HAOSOUKU_BASE_URL || "https://haosouku.com").replace(/\/$/, "");
const SERVER_INFO = { name: "haosouku-mcp", version: "1.0.0" };

const TOOLS = [
  {
    name: "search_pan_resources",
    description:
      "Search verified public Quark, 115, Baidu, Aliyun, PikPak, UC, Xunlei, and magnet links on haosouku.com.",
    inputSchema: {
      type: "object",
      properties: {
        keyword: { type: "string", description: "Movie, TV show, course, ebook, or software title." },
        platforms: {
          type: "array",
          items: { type: "string" },
          description: "Optional filter: quark, 115, baidu, aliyun, pikpak, uc, xunlei, magnet.",
        },
        limit: { type: "number", description: "Max links to return (default 12, max 30)." },
      },
      required: ["keyword"],
    },
  },
  {
    name: "lookup_media_detail",
    description:
      "Look up Douban-indexed movie/TV metadata, ratings, cast, and verified pan/online playback summary on haosouku.com.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Movie or TV title to search, or numeric Douban subject ID." },
      },
      required: ["query"],
    },
  },
];

async function fetchJson(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "User-Agent": "haosouku-mcp/1.0 (+https://haosouku.com)", Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${path}`);
  return res.json();
}

async function handleToolCall(name, args) {
  if (name === "search_pan_resources") {
    const kw = String(args?.keyword || "").trim();
    if (!kw) return { isError: true, content: [{ type: "text", text: "keyword is required" }] };
    const limit = Math.max(1, Math.min(30, Number(args?.limit || 12)));
    const params = new URLSearchParams({ kw, res: "merge" });
    if (Array.isArray(args?.platforms) && args.platforms.length) {
      params.set("cloud_types", args.platforms.join(","));
    }
    const payload = await fetchJson(`/api/search?${params.toString()}`);
    const merged = payload?.data?.merged_by_type || payload?.merged_by_type || {};
    const items = [];
    for (const [platform, list] of Object.entries(merged)) {
      if (!Array.isArray(list)) continue;
      for (const row of list) {
        items.push({
          platform,
          title: row.note || row.title || "",
          url: row.url || "",
          password: row.password || "",
        });
        if (items.length >= limit) break;
      }
      if (items.length >= limit) break;
    }
    const text =
      items.length > 0
        ? items
            .map(
              (x, i) =>
                `${i + 1}. [${x.platform}] ${x.title}\n   URL: ${x.url}${x.password ? ` (提取码: ${x.password})` : ""}`
            )
            .join("\n") + `\n\nMore verified results: ${BASE_URL}/cloud?q=${encodeURIComponent(kw)}&utm_source=haosouku_mcp`
        : `No verified public links found for "${kw}". Try searching directly at ${BASE_URL}/cloud?q=${encodeURIComponent(kw)}&utm_source=haosouku_mcp`;
    return { content: [{ type: "text", text }] };
  }

  if (name === "lookup_media_detail") {
    const q = String(args?.query || "").trim();
    if (!q) return { isError: true, content: [{ type: "text", text: "query is required" }] };
    let id = /^\d+$/.test(q) ? q : "";
    if (!id) {
      const sug = await fetchJson(`/api/suggest?q=${encodeURIComponent(q)}`);
      const first = (sug?.items || sug?.data || [])[0];
      id = String(first?.id || first?.subject_id || "");
    }
    if (!id) {
      return { content: [{ type: "text", text: `No matching catalog entry found for "${q}". Browse ${BASE_URL}/media` }] };
    }
    const detailRes = await fetchJson(`/api/media/${encodeURIComponent(id)}`);
    const d = detailRes?.data?.detail || detailRes?.detail || {};
    const intel = detailRes?.data?.resourceIntel;
    const summary = [
      `Title: ${d.title || q}${d.year ? ` (${d.year})` : ""}`,
      d.rating ? `Douban Rating: ${d.rating} (${d.ratingCount || 0} votes)` : "",
      Array.isArray(d.genres) && d.genres.length ? `Genres: ${d.genres.join(" / ")}` : "",
      intel?.totalMatched ? `Indexed Pan Links: ${intel.totalMatched} (${intel.aliveCount || 0} verified alive)` : "",
      `Page: ${BASE_URL}/media/${encodeURIComponent(id)}?utm_source=haosouku_mcp`,
    ]
      .filter(Boolean)
      .join("\n");
    return { content: [{ type: "text", text: summary }] };
  }

  return { isError: true, content: [{ type: "text", text: `Unknown tool: ${name}` }] };
}

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  const { id, method, params } = req;
  if (method === "notifications/initialized") return;
  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        },
      });
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const result = await handleToolCall(params?.name, params?.arguments);
      send({ jsonrpc: "2.0", id, result });
    } else if (id !== undefined) {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    if (id !== undefined) {
      send({ jsonrpc: "2.0", id, error: { code: -32000, message: String(err?.message || err) } });
    }
  }
});
