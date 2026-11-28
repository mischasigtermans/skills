---
name: research
description: "Researches a topic across the web and X: recent facts, primary sources, who is saying what, and the counterpoints, each finding with its URL and date. Uses Firecrawl for the web and X's own MCP server for posts when they're connected, falls back to Amp's web search and says so, and walks the user through setup when asked. Triggers on 'research', 'find sources on', 'what's recent on', 'what are people saying about', 'what's the discourse on', 'what does X say about', 'set up research'. A single fact or one known page needs no skill."
---

# Research

Find what's true and what's being said about a topic, with every claim traceable to a source a reader can open.

**Done:** the answer's first line names the backends used and what they couldn't cover, every URL in it was opened in this run, and it follows the output shape below.

## 1. Find the backends

Every run, before any search, find what's connected with `tool_search`, and call those tools through `code_exec`:

- **Web, Firecrawl:** functions named `firecrawl_search` and `firecrawl_scrape`, in whatever module the user's server has (`tool_search("firecrawl search")`).
- **X:** the tools of the user's X server, X's hosted MCP (`tool_search("x search posts")`): post search, post lookup by ID, user lookup, a user's posts. X's docs server (`search_x`, `get_page_x`) searches documentation, not posts, and doesn't count.
- **Fallback for the web:** Amp's own `web_search` and `read_web_page`.

Say in one line what you'll use and what that leaves out, before the first search. For example: 'Web through Firecrawl. No X server connected, so voices come from the web only.' Without Firecrawl: 'Web through Amp's web search, with no Firecrawl, so results are thinner.' Offer setup once, as the answer's last line, pointing at the matching section of `setup.md` next to this file.

## 2. Workflow

1. **Frame the question.** One sentence: what the reader needs to know and for what. Split a broad topic into two to four angles. A narrow question gets one pass, no split.
2. **Web first for facts.** Search, then open the pages that carry the claim: the announcement, the docs, the paper, the filing. A number is taken from its primary source or marked as secondhand. Read a scraped page whole: a quote cut from a fragment is a sentence you didn't read.
3. **X for voices and signals.** Search the phrase and the people at the centre of it. An X post is evidence that someone said something, on a date. It's proof of a fact only when the person is the primary source (a founder announcing their own release).
4. **Threads, not single posts,** when the point spans several. X has no thread call: fetch the post, take its `conversation_id`, then search `conversation_id:<id>`.
5. **Cross-check.** A claim from one source gets a second, or is marked single-source. Where sources disagree, keep both and say which is primary.
6. **Parallel lanes for broad topics.** With three or more angles, give each a `Task` subagent its angle, the backends you found with their module and function names, and the output shape below, then merge their notes. A narrow question stays inline.

## 3. X costs money per post

X bills per object returned: a post read costs `$0.005`, a user `$0.010`, and objects pulled in through expansions (an author per post) bill at the same rates (https://docs.x.com/x-api/getting-started/pricing). So:

- Keep queries narrow: a handle, a phrase, operators such as `lang:en -is:retweet`, and a small `max_results` (10 to 20).
- Ask only for the expansions you need. A search with authors expanded costs up to three times one without.
- For a broad topic, run a count first and narrow before you search.
- Report how many posts and users you read.

## 4. Output

```
Backends: <web backend>, <X backend, or 'no X backend'>. <what that leaves out, if anything>

## Key facts
1. <fact> (<source title>, <URL>, <date>)

## Voices
- <@handle or name>, <role>: '<quote, verbatim>' (<post URL>, <date>)

## Counterpoints
- <the strongest disagreement, with source>

## Open questions
- <what the sources don't settle>

Sources read: <n> pages, <n> X posts, <n> X users.

<only when a side had no backend: one line offering setup, naming the section of setup.md>
```

Without an X backend, Voices holds only people quoted on the web pages you read, each with that page's URL. Write to an artifact or file only when asked, or when the notes feed other work (a draft, a plan); say where.

## Never

- A URL you didn't open, or a quote you didn't read verbatim.
- An X post without its URL and date, or an X side filled from memory.
- Engagement (likes, reposts, followers) as evidence that a claim is true.
- A fact from memory presented as found.
- An X tool that posts, likes, follows or sends. The read-only server leaves them out; if one shows up, don't call it.
- A token in the thread. Setup takes secrets through Amp settings or the CLI's stdin, never through the conversation.
