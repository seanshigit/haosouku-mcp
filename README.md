# haosouku-mcp

[![Website](https://img.shields.io/badge/Website-haosouku.com-2563eb)](https://haosouku.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

Open-source Model Context Protocol (MCP) server and Douban userscript for [Haosouku (好搜酷)](https://haosouku.com/) — a fast Chinese movie/TV catalog (96,000+ Douban-indexed titles) and verified public cloud-drive resource search engine (Quark, 115, Baidu, Aliyun, PikPak, UC, Xunlei, and magnet links).

## Features

- **Zero-dependency MCP Server (`index.mjs`)**: Connects Claude Desktop, Cursor, Windsurf, Cline, and any MCP client to Haosouku's public search and catalog APIs.
  - `search_pan_resources`: Search verified public Quark, 115, Baidu, Aliyun, PikPak, UC, Xunlei, and magnet links with extraction codes.
  - `lookup_media_detail`: Query Douban ratings, release year, genres, cast, and live pan-link availability by title or Douban subject ID.
- **Douban Userscript (`userscript/douban-haosouku-helper.user.js`)**: Adds a clean one-click panel on `movie.douban.com/subject/*` to jump directly to free online playback and verified Quark/115/PikPak pan search on [haosouku.com](https://haosouku.com/).

## Quick Start (MCP Server)

```bash
git clone https://github.com/seanshigit/haosouku-mcp.git
cd haosouku-mcp
node index.mjs
```

Add to your MCP client config (Claude Desktop / Cursor / Windsurf):

```json
{
  "mcpServers": {
    "haosouku": {
      "command": "node",
      "args": ["/path/to/haosouku-mcp/index.mjs"]
    }
  }
}
```

## Install Douban Userscript (Tampermonkey / Violentmonkey)

Install directly from raw GitHub URL:
- [douban-haosouku-helper.user.js](https://raw.githubusercontent.com/seanshigit/haosouku-mcp/main/userscript/douban-haosouku-helper.user.js)

## Public Directory Links

- Homepage: https://haosouku.com/
- 96,000+ Movie & TV Catalog: https://haosouku.com/media
- 229 Curated High-Rated Lists: https://haosouku.com/media/lists
- Multi-Platform Cloud Drive Search: https://haosouku.com/cloud
- Verified Public Resource Directory: https://haosouku.com/resources
- Live TV Channels (CCTV / Satellite / Global HLS): https://haosouku.com/tv
- Search & 4K Quality Guides: https://haosouku.com/guide
- Full Site Index: https://haosouku.com/site-index
- AI / LLM Index (`llms.txt`): https://haosouku.com/llms.txt
