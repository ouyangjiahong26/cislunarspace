---
title: "GLOSSARY: Web (VuePress)"
permalink: /en/GLOSSARY/
description: Engineering glossary for the site, recording vocabulary about VuePress configuration, theme, plugins, generators, and deployment.
keywords: site engineering, VuePress, theme, plugins, generators, deployment
lastUpdated: 2026-12-21
---

# GLOSSARY: Web (VuePress)

This file records the vocabulary of the web context domain: VuePress configuration, theme, plugins, and build toolchain.

## Glossary

### VuePress

The static site generator that builds this knowledge base. VuePress 2 + Vue 3 + Vite. The main configuration is in `web/.vuepress/config.ts`.

### Theme

A custom theme extending `@vuepress/theme-default`, located in `web/.vuepress/theme/`. It overrides Layout.vue via alias and provides an AI Chat layout.

### Taxonomy Module

The unified taxonomy module is located in `web/.vuepress/taxonomy/`, holds all taxonomy data, and provides typed views to each site surface. See [ADR-0001](https://github.com/ouyangjiahong26/cislunarspace/blob/master/docs/adr/0001-unified-taxonomy-module.md). For the monolingual model (`path: string | null`, `label: string`), see [ADR-0006](https://github.com/ouyangjiahong26/cislunarspace/blob/master/docs/adr/0006-remove-english-site.md). The home page only renders the knowledge base's fixed landing content and does not host internal system entry points.

### Generators

Build-time generators in `web/.vuepress/generators/` produce JSON artifacts:

- `ai-chat.ts`: AI Chat route index and context corpus (monolingual)
- `glossary.ts`: glossary artifacts (entry scan results and glossary JSON)
- `search-index.ts`: site-wide search index `site-search-index.json`, lazily loaded by the navbar search
- `bibliography.ts`: generates the site-wide bibliography from `ref.bib`
- `publications.ts`: generates publication dashboard data `publications.json` from entries in `ref.bib` cited by body text (see the publication dashboard entry in the root GLOSSARY.md)

### Portal Home Page (PortalHome)

The site's portal-style home page component, rendering the column navigation bar, site-wide search entry, headline area, prominent suggested learning order, featured entries, column bands grouped by section and group, and the glossary category and toolbox on the right. Groups and entries are derived from the taxonomy; featured entries and the suggested learning order are manually maintained editorial data.

### Site Search (SiteSearch)

The global search button and search overlay attached to the navbar. `search-index.ts` generates `site-search-index.json` from site-wide Markdown at build time, which is fetched when search is first opened. Queries are tokenized on whitespace and require every term to match; titles, keywords, heading levels, and body text are weighted separately, and results include a body snippet. The search entry on the portal home page invokes the same overlay.

### Reading Navigation (ReadingNav)

In-column navigation at the top of content pages and the in-page table of contents entry. The in-column navigation is derived from the unified taxonomy, expanded on desktop, and collapsed by default into an expandable control on narrow screens. Above 1436 px, a fixed right column `PageToc` is used; on narrower screens, a collapsible table of contents inside ReadingNav is used.

### Page Footer Navigation (PageFooterNav)

Previous and next articles for long-form pages, related tools and pages for tool pages, and related category entries for glossary entries. Reading order and category relationships are derived from the unified taxonomy; glossary entry categories come from the glossary taxonomy.

### Page Templates

Append `page-template-*` class names to the page shell according to long-form, column index, glossary entry, and tool page types, written at build time by `reading-template-plugin.ts`. Classification rules are in `theme/navigation/page-navigation.ts`; the template determines body width and controls which pages display in-column navigation, the in-page table of contents, and footer navigation.

### Page Breadcrumbs (PageChrome)

The full column path and last updated time at the top of article pages. The path is derived from the ancestor chain of the unified taxonomy and the glossary taxonomy; non-chapter paths such as references use a fallback mapping.

### Intakes

Build-time data intake in `web/.vuepress/intakes/`:

- `glossary-intake.ts`: scans glossary entry markdown
- `chat-index-intake.ts`: builds the AI chat index from the taxonomy

### Content Families

Two content types:

1. Knowledge base chapters: `web/what-is-cislunarspace/`, `web/cislunar-orbits/`, etc.
2. Glossary: `web/glossary/`

`web/ai-chat.md` is a special surface, does not belong to a content family, and is handled by a separate layout.

### Build Pipeline

`npm run build` has two steps:

1. `generate.ts` (`npm run gen-artifacts`): generate all JSON artifacts
2. `vuepress build`: build the static site (entry `build/build-cached.ts`, SSR rendering with caching and worker pool)

### Checks

`npm run check` has four checkers:

- `check-links.ts`: validates internal links, images, and `\cite` citation keys
- `check-glossary-frontmatter.ts`: validates the aliases / related fields of glossary entry frontmatter
- `check-glossary-index.ts`: validates glossary taxonomy index pages and home page category entry counts
- `check-glossary-depth.ts`: audits glossary entry body length, lists thin entries, and writes `docs/audits/glossary-depth-report.md`; `npm run check` runs it with `--fail-under 150` and fails when a Chinese entry body is under 150 characters

### Deployment

Nginx serves static files from `/srv/www/cislunarspace/current`. `/api/ai/` is forwarded by the edge vhost to the WorkBuddy gateway; see `deploy/nginx-ai-proxy.conf` for a configuration example. The static origin disables absolute redirects and sets `error_page 404 /404.html`, so missing page paths return status 404 with the site 404 page and the edge vhost no longer intercepts 404 responses to redirect to the home page. The www subdomain returns a 301 to the apex domain, and legacy `.html` addresses return a 301 to their canonical trailing-slash URLs; see `deploy/nginx-seo-example.conf` for the configuration example and [ADR 0021](https://github.com/ouyangjiahong26/cislunarspace/blob/master/docs/adr/0021-unknown-page-404-response.md) for the background.
