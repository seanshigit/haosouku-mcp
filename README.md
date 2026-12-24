# haosouku-mcp

[![Website](https://img.shields.io/badge/Website-haosouku.com-2563eb)](https://haosouku.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

Open-source Model Context Protocol (MCP) server for [Haosouku (好搜酷)](https://haosouku.com/) — a fast Chinese movie/TV catalog (96,000+ Douban-indexed titles), structured study/knowledge hubs, and verified public cloud-drive resource search engine (Quark, 115, Baidu, Aliyun, PikPak, UC, Xunlei, and magnet links).

## Features

- **Zero-dependency MCP Server (`index.mjs`)**: Connects Claude Desktop, Cursor, Windsurf, Cline, and any MCP client to Haosouku's public search and catalog APIs.
  - `search_pan_resources`: Search verified public Quark, 115, Baidu, Aliyun, PikPak, UC, Xunlei, and magnet links with extraction codes.
  - `lookup_media_detail`: Query Douban ratings, release year, genres, cast, and live pan-link availability by title or Douban subject ID.
- **Dedicated Douban Userscript**: Maintained in [seanshigit/douban-haosouku-userscript](https://github.com/seanshigit/douban-haosouku-userscript) (also mirrored at `userscript/douban-haosouku-helper.user.js`) for one-click shortcuts on `movie.douban.com/subject/*`.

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

## Vertical Search & Learning Hubs (New in v1.1.0)

Beyond film and TV metadata, Haosouku indexes curated non-piracy vertical search hubs for exam prep, programming, books, design, audio, and software tools:

- **IELTS Exam Prep Hub（雅思备考专题）**: https://haosouku.com/topic/ielts
- **Kaoyan Grad-Exam Hub（考研资料专题）**: https://haosouku.com/topic/kaoyan
- **Civil Service Exam Hub（考公资料专题）**: https://haosouku.com/topic/kaogong
- **Python Learning Hub（Python 编程专题）**: https://haosouku.com/topic/python
- **E-Books & Reading Hub（电子书专题）**: https://haosouku.com/topic/ebooks
- **Design Assets Hub（设计素材专题）**: https://haosouku.com/topic/design-assets
- **Lossless Music Hub（无损音乐专题）**: https://haosouku.com/topic/lossless-music
- **Software & Utilities Category（软件工具分类）**: https://haosouku.com/category/software

## Install Douban Userscript (Tampermonkey / Violentmonkey)

Install directly from the dedicated open-source repository:
- Repository: https://github.com/seanshigit/douban-haosouku-userscript
- One-Click Install: [douban-haosouku-helper.user.js](https://raw.githubusercontent.com/seanshigit/douban-haosouku-userscript/main/douban-haosouku-helper.user.js)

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

## 4K / NAS / Infuse / VidHub Technical Guides

- [Apple TV & Infuse 4K Dolby Vision Guide](https://haosouku.com/guide/apple-tv-infuse-dolby-vision)
- [Android TV VidHub & Quark/Aliyun 4K Setup](https://haosouku.com/guide/android-tv-vidhub-dangbei-netdisk)
- [NAS Jellyfin + Quark/115 4K Poster Wall Guide](https://haosouku.com/guide/nas-jellyfin-quark-115-4k-guide)
- [AList / OpenList + Emby STRM 4K Guide](https://haosouku.com/guide/alist-quark-115-emby-4k)
- [fnOS + CloudDrive2 4K Media Wall Guide](https://haosouku.com/guide/fnos-clouddrive2-quark-115-wall)

## Related Open-Source Tools

- **Chrome / Edge Extension (Manifest V3)**: [seanshigit/douban-haosouku-extension](https://github.com/seanshigit/douban-haosouku-extension) ([Docs](https://seanshigit.github.io/douban-haosouku-extension/))
- **Tampermonkey / Violentmonkey Userscript**: [seanshigit/douban-haosouku-userscript](https://github.com/seanshigit/douban-haosouku-userscript) ([Docs](https://seanshigit.github.io/douban-haosouku-userscript/))
- **MCP Server Docs**: https://seanshigit.github.io/haosouku-mcp/
