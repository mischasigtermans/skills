# Setting up research backends

Run nothing here without the user's yes. A key or token goes into Amp's settings or through a command's stdin, never into a repo or the thread. Remote MCP servers added in Amp settings work in every thread, orbs included.

## Firecrawl (web)

**Costs:** keyless use is free and rate-limited per IP per day. A free account adds 1,000 credits and higher limits; paid plans beyond that.
**Can:** search (with news and time filters) and scrape keyless; with a key, crawl, map, extraction and the research and developer indexes.

Add it as a remote MCP server at https://ampcode.com/settings/mcp-servers: name `firecrawl`, URL `https://mcp.firecrawl.dev/v2/mcp`. Keyless: no authentication. With a key from https://www.firecrawl.dev/app/api-keys: Bearer authentication with the key.

From a terminal instead, the key read from stdin:

```bash
pbpaste | amp mcp remote --personal add firecrawl https://mcp.firecrawl.dev/v2/mcp --auth bearer --bearer-token-file -
```

Check: `amp mcp remote --personal check firecrawl`. New threads see its tools.

## X (posts)

**Costs:** X's API is pay-per-use only: credits bought up front, `$0.005` per post and `$0.010` per user read, expansions included (https://docs.x.com/x-api/getting-started/pricing). New accounts can earn bonus credits that expire after three months (https://docs.x.com/x-api/getting-started/free-credits). Set a spending limit.
**Can, with an app-only token:** full-archive post search, posts by ID, user lookup, a user's posts and mentions, trends, news. Read-only.
**Can't:** anything in an account's name (bookmarks, posting). Research doesn't need it.

1. In the X Developer Console (https://console.x.com), create an app. Move it to the **Pay-per-use** package and the **Production** environment; otherwise X answers `client-not-enrolled`.
2. Under Billing, buy a small amount of credits and set a monthly spending limit.
3. On the app's **Keys and tokens** page, generate the **App-only Bearer token** and copy it.
4. Add X's hosted server read-only, one of:
   - At https://ampcode.com/settings/mcp-servers: name `X`, URL `https://api.x.com/mcp?read_only=true`, authentication Bearer, the token pasted there.
   - In a terminal, from the clipboard: `pbpaste | amp mcp remote --personal add X 'https://api.x.com/mcp?read_only=true' --auth bearer --bearer-token-file -`
5. Check: `amp mcp remote --personal check X`, then `amp mcp remote --personal tools X --refresh` to list its tools. Disable in settings the tools research doesn't need.

`?read_only=true` leaves every tool that posts or changes something out of the tool list.
