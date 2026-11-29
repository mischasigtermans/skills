# skills

Agent skills, one source for Claude Code and Amp.

## Layout

| Path | Holds |
| --- | --- |
| `skills/<name>/SKILL.md` | A skill both agents read. Where they differ, the skill says so under 'Per agent'. |
| `amp/plugins/` | Amp plugins: `sharpen-gate.ts`, the copy skill's self-check gate. |
| `amp/AGENTS.md` | The personal Global AGENTS.md for each Amp account. |

## Where each one lives

A personal skill hides a workspace skill with the same name, so each skill has one home.

| Item | Home, in every Amp account |
| --- | --- |
| `copy`, `sharpen-gate` plugin | Personal |
| `interview`, `sync-docs`, `code-simplifier`, `review`, `eval-guidance`, `ui`, `motion` | Workspace |
| `panel`, `diagnose`, `finish`, `retro`, `lead`, `security-audit`, `cloud-database` | Workspace |
| `research`, `wtf` | Personal |

`panel`, `lead` and `retro` are Amp-only: their seats, workers and sources are Amp threads. The Altitude plugin ships the Claude Code versions.

`research` uses Firecrawl and X's hosted MCP server when they're connected in Amp settings; `research/setup.md` has the steps.

`ui` uses ui.sh (`ui/ui-sh.md`) only in accounts that connect the ui.sh remote MCP server, with Bearer auth from a personal `UISH_TOKEN` secret. Without it, `ui` works on its own.

`copy` reads the user's facts and published writing from the writing context their own instructions name. The skill holds none of it.

## Updating an account

A skill reaches Amp only once it's pushed to that account's personal or workspace skills repository. Change it here first, then install it again into each repository it lives in, and push there.
