---
title: Glossary Data API and MCP Access
description: Instructions for using the cislunar space glossary as a public data file, including field tables, configuration of a local keyword-search MCP server, and caching advice.
keywords: glossary, data API, MCP, JSON, search, Claude Desktop, Cursor
author: 天疆说
date: 2026-10-22
lastUpdated: 2026-12-20
wechatShare:
  title: Glossary Data API and MCP Access
  desc: Connect the site glossary to your own toolchain via HTTP or MCP.
  image: /logo.png
og:
  title: Glossary Data API and MCP Access | Cislunar Space Term Search
  description: Instructions for using the cislunar space glossary as a public data file, including field tables, MCP configuration, and caching advice.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Glossary Data API and MCP Access | Cislunar Space Term Search
  description: Instructions for using the cislunar space glossary as a public data file, including field tables, MCP configuration, and caching advice.
  image: /logo.png
permalink: /en/resources-tools/glossary-api/
---

# Glossary Data API and MCP Access

The site glossary is a public data file that you can fetch directly over HTTP or connect to an AI client as a retrieval tool. This page explains what the data looks like, how to fetch it, and how to connect it.

## Data File

The URL is `https://cislunarspace.cn/glossary-dictionary-en.json`, about 770 KB, currently with 826 entries in 13 categories (with the six Dynamics and Mathematics subcategories listed as separate categories). It is generated from English entry markdown at build time and published with the site. No authentication is required, and cross-origin reads are allowed.

The top level is grouped by category:

```json
{
  "categories": [
    {
      "slug": "orbits",
      "label": "Mission Orbits",
      "entries": []
    }
  ]
}
```

Fields of each entry in `entries`:

| Field | Type | Description |
| ------------ | ---------------- | ------------------------------------------ |
| `slug` | string | Entry identifier, unique within the same category |
| `title` | string | English entry title |
| `otherTitle` | string or null | Reserved alternate title, always `null` for English entries |
| `definition` | string | Definition text with citation markers and math delimiters removed |
| `url` | string | English entry page path, for example `/en/glossary/orbits/aro/` |
| `keywords` | string array | English search keywords including abbreviations and aliases |
| `aliases` | string array or absent | Present only when declared by the entry |
| `citations` | string array or absent | Citation keys mapped to bibliography entries |

The identity of an entry is the category slug plus the entry slug. Entries with the same name exist in different categories; for example, `vsi` appears in both `fundamentals` and `dynamics/foundations` with different content, so do not index by `slug` alone.

## Citation Keys and Bibliography

`citations` contains `\cite` keys such as `vaqueroLeveragingResonantorbitManifolds2014`. Bibliography entries are at `https://cislunarspace.cn/bibliography.json`; the top-level `entries` is a `{key: {number, formatted}}` mapping, where `formatted` is displayable bibliography text. The top-level `citedBy` is a reverse mapping from the same keys to citing pages.

## Compatibility Promise

Fields are only added, never changed, and there are no versioned paths. New fields may be added in the future; readers should ignore unknown fields. The semantics of existing fields will not change, so you can parse according to the table above.

## Fetching Data Directly

Fetch once on the command line and filter locally by keyword:

```bash
curl -s https://cislunarspace.cn/glossary-dictionary-en.json -o glossary-en.json
jq -r '.categories[].entries[] | select(.keywords[]? | test("NRHO")) | .title + "\t" + .url' glossary-en.json
```

When using it in a browser or other tool, note two points. The data is about 770 KB, so fetching once and caching locally is cheaper than downloading every time. The server returns `ETag` and `Last-Modified`; send `If-None-Match` on repeated requests, and an unchanged resource returns 304.

## MCP Access

Connecting the glossary to an AI client requires a local MCP server that fetches the data and searches locally. The repository is [cislunarspace-mcp](https://github.com/cislunarspace/cislunarspace-mcp), providing two tools. `search` searches by keyword and returns titles, English names, categories, page links, and definition summaries. `get` retrieves the full definition and bibliography entries by category and entry slug.

Node 20 or later is required. Since npm 12, git dependencies are disabled by default, so include `--allow-git=all`. Once the package is published to the official npm registry, this command can be shortened; see the [release issue](https://github.com/cislunarspace/cislunarspace-mcp/issues/1) for progress.

Claude Desktop: write to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "cislunarspace": {
      "command": "npx",
      "args": ["--allow-git=all", "-y", "github:cislunarspace/cislunarspace-mcp#v0.1.2"]
    }
  }
}
```

Claude Code:

```bash
claude mcp add cislunarspace -- npx --allow-git=all -y github:cislunarspace/cislunarspace-mcp#v0.1.2
```

Cursor: write to `~/.cursor/mcp.json` with the same shape as Claude Desktop:

```json
{
  "mcpServers": {
    "cislunarspace": {
      "command": "npx",
      "args": ["--allow-git=all", "-y", "github:cislunarspace/cislunarspace-mcp#v0.1.2"]
    }
  }
}
```

VS Code: write to `.vscode/mcp.json`:

```json
{
  "servers": {
    "cislunarspace": {
      "type": "stdio",
      "command": "npx",
      "args": ["--allow-git=all", "-y", "github:cislunarspace/cislunarspace-mcp#v0.1.2"]
    }
  }
}
```

After configuration, ask in the client "what is an axial resonant orbit" and the model will call `search` to retrieve the site definition and link.

## How Search Works

Search is performed locally; the site does not provide a keyword query interface. The server reads the data into memory and scores it with layered weights. An exact match of the entry title scores highest, followed by an exact match of keywords or aliases, then title containment, and finally definition containment. All query terms must match. This strategy works well for exact terminology queries but has limited recall for typos and paraphrases.

## Usage Advice

The public data has no authentication and no quota; fetch and cache on demand, and avoid high-frequency polling. Data updates weekly with content. Glossary content is authoritative on the site pages, whose links are in the `url` field; when citing, link to the page rather than copying definitions directly.

## Feedback

Missing fields, parsing anomalies, or unreasonable search ranking can be reported to the [site repository](https://github.com/ouyangjiahong26/cislunarspace/issues). Issues with the MCP server itself can be reported to the [cislunarspace-mcp repository](https://github.com/cislunarspace/cislunarspace-mcp/issues).
