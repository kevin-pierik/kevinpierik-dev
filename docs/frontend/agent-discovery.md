# Agent discovery

Besides [llms.txt and Markdown](llms-txt.md) and [WebMCP](webmcp.md), the site follows the checks on [isitagentready.com](https://isitagentready.com) that fit a personal site without an API.

## Markdown for agents

A request with `Accept: text/markdown` gets Markdown instead of HTML; browsers keep getting HTML. `beforeFiles` rewrites in `frontend/next.config.ts` send it to a Markdown route when the header asks for it:

- `/posts/<slug>` goes to `/posts/<slug>/md`.
- `/` and every other path without a dot go to `/md/<path>` (`frontend/src/app/md/[[...uri]]/route.ts`). It is built for every Sanity page and uses `pageToMarkdown()` from `frontend/src/features/pages/markdown.ts`, the same function `/llms-full.txt` uses.

Paths with a dot (`/robots.txt`, `/llms.txt`, `/feed.xml`) and `/_next/`, `/api/`, `/md/`, and `/opengraph-image` are left alone. The Markdown responses send `Vary: Accept` and `X-Robots-Tag: noindex`, and stay out of the sitemap, so search engines index only the HTML. The HTML responses don't send `Vary: Accept`: Next.js sets its own `Vary` header, and Vercel applies the rewrite before its cache, so each version is cached under its own path. The header match is a plain substring, so `text/markdown;q=0` also gets Markdown. The end-to-end suite checks both responses.

## Link header

The homepage sends an [RFC 8288](https://www.rfc-editor.org/rfc/rfc8288) `Link` header (`agentLinks` in `frontend/next.config.ts`) pointing to `/llms.txt`, the Markdown homepage, the ARD catalog, and the agent skills index.

## Content Signals

`/robots.txt` (`frontend/src/app/robots.txt/route.ts`) declares [Content Signals](https://contentsignals.org): `search=yes, ai-input=yes, ai-train=no`. Search engines and AI answers may use the content; training on it is not allowed. It is a route handler instead of `robots.ts`, because Next.js' `MetadataRoute.Robots` type has no field for custom directives.

## Agent skill

`/.well-known/agent-skills/kevinpierik-dev/SKILL.md` is a small skill telling an agent where the site's plain-text and Markdown versions are. `/.well-known/agent-skills/index.json` lists it in the [Agent Skills Discovery](https://github.com/cloudflare/agent-skills-discovery-rfc) format, with a `sha256` digest computed from the same string at build time. Both come from `frontend/src/features/site/agent-discovery.ts`; change the text there.

## ARD catalog

`/.well-known/ai-catalog.json` is an [Agentic Resource Discovery](https://agenticresourcediscovery.org) manifest with `Access-Control-Allow-Origin: *`. Its entries point to `/llms.txt`, `/llms-full.txt`, `/feed.xml`, and the skill.

## Not added

These checks only make sense for a site with an API or an MCP server:

- API catalog (`/.well-known/api-catalog`, RFC 9727): there is no public API.
- MCP Server Card (`/.well-known/mcp/server-card.json`): WebMCP runs in the visitor's browser; there is no remote MCP server.
- DNS-AID records: they advertise agent endpoints and need DNS and DNSSEC changes outside this repository.
