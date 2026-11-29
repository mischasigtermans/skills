# skills

Agent skills, one source for Claude Code and Amp.

## Layout

| Path | Holds |
| --- | --- |
| `skills/<name>/SKILL.md` | A skill both agents read. Where they differ, the skill says so under 'Per agent'. |
| `amp/plugins/` | Amp plugins: `sharpen-gate.ts`, the copy skill's self-check gate; `guard.ts`; `format.ts`. |
| `amp/AGENTS.md` | The personal Global AGENTS.md for each Amp account. |

## Where each one lives

A personal skill hides a workspace skill with the same name, so each skill has one home. The rule: a skill goes to the workspace unless it holds one person's facts, voice or credentials.

| Item | Home, in every Amp account |
| --- | --- |
| `interview`, `sync-docs`, `code-simplifier`, `review`, `eval-guidance`, `ui`, `motion` | Workspace |
| `panel`, `diagnose`, `finish`, `retro`, `lead`, `security-audit`, `cloud-database` | Workspace |
| `copy`, `research`, `wtf` | Workspace |
| Plugins: `sharpen-gate`, `guard`, `format` | Workspace |
| `voice`, `amp/AGENTS.md` | Personal |

`voice` is Mischa's own: his facts, his published pieces and the moves of his writing. `copy`'s post mode loads the writer's `voice` skill, so another writer adds their own personal `voice` and `copy` writes in theirs.

`guard` refuses edits to files Laravel Boost generates (`AGENTS.md`, `CLAUDE.md`, `.agents/skills` in a repo with `boost.json`) and to linter or formatter config unless the user's message names the file, and refuses `--no-verify`, `git add -A` or `.`, `git commit -a`, `pint --dirty` and `pint --blade`. `format` runs the project's own `vendor/bin/pint` on each PHP file the agent edits, never Blade.

`panel`, `lead` and `retro` are Amp-only: their seats, workers and sources are Amp threads. The Altitude plugin ships the Claude Code versions.

`research` uses Firecrawl and X's hosted MCP server when an account connects them in Amp settings, and Amp's web search otherwise; `research/setup.md` has the steps. X bills the account that connects it.

`ui` uses ui.sh (`ui/ui-sh.md`) only in accounts that connect the ui.sh remote MCP server, with Bearer auth from a personal `UISH_TOKEN` secret. Without it, `ui` works on its own.

## Updating an account

A skill reaches Amp only once it's pushed to that account's personal or workspace skills repository. Change it here first, then install it again into each repository it lives in, and push there.
