---
name: diagnose
description: "Finds the cause of a failure before changing code, then fixes it test-first. Use for a bug, a failing or flaky test, wrong or slow behaviour whose cause isn't known, an error from production, or a fix that didn't hold. Triggers on 'debug', 'diagnose', 'find the cause', 'why does this fail', 'it still fails', 'waarom faalt dit'. A change whose cause is already known needs no skill."
---

# Diagnose

Find why it fails before you change anything. A fix without its cause passes until it doesn't.

**Done:** the chain from trigger to symptom is stated without a gap, every link with `file:line` or a command's output, and the fix is verified or the diagnosis is handed over.

## 1. Reproduce

Find the smallest command that shows the failure, and run it. When the error tracker holds an issue for it, read that first: its stack trace and first-seen time are evidence. Look for its tools with `tool_search` (Laravel Nightwatch: `list_issues`, `get_issue`, `get_execution_timeline`; Sentry has its own). Can't reproduce it: say so, and say what you'd need.

## 2. Rule out the environment

Before reading code: a stale build or stale assets, a stale config or route cache, the wrong database or env, a queue worker still running old code, another thread's uncommitted edit in the same tree.

## 3. Collect facts, don't recall them

Framework behaviour you'd otherwise state from memory (which middleware a route runs, a model's casts and relations, the real schema, a resolved config value, what the scheduler runs) is a fact the project can give you. Ask it:

- **Laravel with `mrpunyapal/laravel-auditor` installed** (`composer show mrpunyapal/laravel-auditor`): `php artisan auditor:context <collector>` prints structured, read-only facts, also as MCP tools inside Boost's server. The ones a diagnosis uses: `routes`, `models`, `database_schema`, `configuration`, `policies_authorization`, `jobs_events_schedules`, `changed_files`, `review_scope`. `routes`, `models`, `database_schema` and `dependencies` take filters over MCP, so ask for the slice you need. `php artisan auditor:context --list` lists them all.
- **Laravel without it:** `php artisan route:list --path=<uri> -v`, `php artisan model:show <Model>`, `php artisan db:show` and `db:table <table>`, `php artisan schedule:list`, and `php artisan tinker --execute="echo json_encode(config('<key>'));"`. Boost's MCP tools give the same where they're connected.
- **Other stacks:** the stack's own introspection commands, by the same rule.

The auditor's `laravel-audit` skill hunts for problems nobody reported yet; this skill explains one that's known. For slow behaviour, its performance rules (N+1, queries in loops, materialised aggregates) name the usual causes: test each against the trace like any other hypothesis.

## 4. Trace back from the symptom

Start where it shows and walk back to where it starts. One hypothesis at a time. Before you test one, name the observation that would refute it, then make that observation. Changing several things to see what helps hides which one mattered.

## 5. The gate

No fix until the chain is complete. 'Somehow X leads to Y' is a gap. Only the user decides to act on a best guess.

## 6. When it doesn't converge

Three hypotheses refuted, or two fixes that didn't hold: stop changing code. Write down what each attempt ruled out and look for the assumption they share. When every fix would be a workaround, the design is the problem: say that and stop.

## 7. Fix

- The failing test first, where existing tests already cover that behaviour. Watch it fail for the reason the chain names. Say in one line what it catches and what it misses.
- One change. Then the reproduction from step 1 again, and a look at the callers of what you changed.
- A test that fails because the fix reverses intended behaviour isn't a wrong test. That's the user's decision.

## 8. The signal that was missing

When the deciding fact took digging because no log, metric or error showed it, propose the one that would have: a log field, a metric, an assertion. A proposal only.

## 9. Report

- **Problem:** what failed, and for whom.
- **Cause:** the chain, with `file:line`.
- **Fix:** what changed and how it was verified, or 'diagnosis only'.
- **Prevention:** the test added and the signal proposed.
- **Confidence:** high, medium or low, and what would raise it.

Then the `finish` skill, whose lesson step asks what would stop a repeat.

## Production

When the failure only shows in production, the same steps hold, with three rules on top:

- **Observability first.** Read what production already recorded before touching it: the error tracker, the host's logs, whatever the project's AGENTS.md names. A stack trace and a first-seen time beat a guess.
- **Read config, not env.** After `php artisan optimize` or `config:cache`, `env()` outside config files returns null. Check the value the app sees with `config('key')`, never `env('KEY')`.
- **Read-only by default.** Never run a state-changing command in production (a migration, a queue flush, a cache clear, a write query, a deploy) without the user's explicit OK for that command.

When a `debug-production` skill is installed, it holds the full procedure.
