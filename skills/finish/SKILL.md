---
name: finish
description: "The round a finished piece of work makes before it's committed or shipped: simplify, review twice, a lesson, docs, copy, format, checks, a look at the UI, then a report. Use when a change is done, before any commit or Ship, or when the user says 'finish', 'finish up', 'wrap this up', 'ready to commit', 'maak het af'."
---

# Finish

Run every step that applies, in order. Skip a step that doesn't apply without comment. A step that fails stops the round; report it.

## 1. Scope

Run `git status` and `git diff --stat`. The round covers only the files this thread changed, because other threads or people may share the tree. List those files before you start.

Read the project's list of protected surfaces when its AGENTS.md or guidelines name one (such as `.ai/protected-surfaces.md`); without one, use auth and authorization, tenant scoping, payments and money, migrations, public API contracts, secrets and legal text. A changed file on a protected surface makes step 3 mandatory, however small the change, and goes first in the report.

## 2. Simplify

Code changed: run the `code-simplifier` skill on the changed files. Read what it cut before you keep it.

## 3. Review, twice

Non-trivial work, or anything on a protected surface: give the `review` skill to a reviewing `Task` subagent, with the diff itself (`git diff -- <paths>`), never a summary of it, and what the change is meant to do. Fix the findings that hold up. Then a second review of the fixed diff by a fresh subagent: fixes bring their own defects, and the first pass can't see them. For a change where a second lab's eyes matter, offer the `panel` skill instead.

## 4. Lesson

Did this work correct a wrong belief: an approach that failed, a defect the review caught, a doc or an assumption that turned out false, a correction from the user? If not, skip. If so, ask whether a thread working from the current tree would repeat it without a record. When it would, take the first form that holds:

1. **One way.** Two ways to do the same thing made the mistake possible: report the duplication as work for its owner.
2. **A check.** A test, a lint rule or a script that fails on the mistake's shape. Keep it only once it passed on the tree and failed on the defect in a throwaway copy.
3. **A scoped rule.** One condition in the rule or guideline that loads for the files it concerns.
4. **An always-loaded line.** Last, since every later thread pays for it.

Write it at the narrowest reusable place: the project's guideline file it belongs to, a rule scoped to the files it concerns, or a skill when it's a procedure. Where a generator writes AGENTS.md (Laravel Boost writes it from `.ai/guidelines`), change the source and regenerate (`php artisan boost:update`), never the generated file. A rule for every project of a shared package or workspace goes to the place the workspace's instructions name for shared rules.

One lesson, one form. When a check or a rule already states it, write nothing and name the file that holds it.

## 5. Docs

If the repo has a `.ai/sync-docs.md`, run the `sync-docs` skill scoped to the diff. Rewrite docs to the end state; never annotate them with what changed.

## 6. Copy

The diff changes words a user sees (a view, a lang or content file, a mail, the prose of a doc): check each one against the product's vocabulary when its guidelines keep one. One word per concept, and the word on screen is the word in code. When a writing skill with a self-check is installed (such as `copy`), run its self-check over the changed copy.

## 7. Format

Run the repo's formatter on the changed files only, by name, never in a whole-tree or dirty-files mode. For PHP that's `vendor/bin/pint a.php b.php`, never `--dirty`.

## 8. Checks

Run the checks the project's AGENTS.md or guidelines say a change must pass: tests, lint, types. Say which file you took them from. When none says, ask which checks a change must pass rather than guessing. For prose-only work, validate the artifact and its links or examples. One suite at a time per database.

## 9. Look

A view, a component or CSS changed: build the assets, then look at every changed page in its affected states, light and dark, with the repo's own screenshot command or `agent-browser`. Inspect the screenshots with `view_media`. If you can't render the page, say so.

## 10. Report

One line per changed file, the checks with their counts, the screenshots, the lesson and the form it took or that none qualified, and what's left. Commit on the user's word, or where the project's instructions say a finished step is committed without asking: stage by explicit path, never `git add .` or `-A`, in the project's commit style, and never with failing or outstanding checks. Pushing and Ship wait for the user's word.
