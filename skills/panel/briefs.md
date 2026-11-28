# Brief templates

`<run>` is the run name. `<orchestrator>` is the orchestrating thread's ID. `<marker>` is the round's last line. Fill in every `<...>`; cut what doesn't apply.

## Shared block, in every brief

```
You're one of <n> independent reviewers on a panel: <seat names with their models>. You are <seat name>. The orchestrator is Amp thread <orchestrator>; it reads your work and opens each round.

## The ask
<the user's words, translated into the report's language when they differ, with the date>

Deliverable, in the end: one joint report in <language> that all <n> of you sign.

## The subject
<pushed: Check out <sha> of <repo> and read it there.>
<patch: Wait until /home/user/workspace/subject.patch exists (check every 10 seconds, up to 10 minutes), then check out <base sha> and apply it with `git apply /home/user/workspace/subject.patch`. That is the subject.>
<document: <artifact URL or attached file>.>

## Rules
1. Your output is one artifact document in your own thread, titled `<output title>`. Publish it early and republish as you go, so an interruption loses nothing. Scratch files go under .amp/in/orb-backup/.
2. Read-only on the repository: no edits to tracked files, no commits, no pushes, no pull request comments.
3. <what may run: read-only commands such as the linter, `php -l`, `route:list`. No test suite, database, queue, production or provider call unless named here.>
4. The repository's AGENTS.md and guidelines state what its authors intend. Treat their claims about the code as claims you test.
5. Read no environment variables, .env files or secret stores, and print no secret: other labs read what you write.
6. Do the work yourself. Create no threads and message no thread but the orchestrator. You may use Task subagents with narrow, read-only assignments; what one returns is a lead you verify before it enters your report.
7. <re-check: Earlier fixed findings: <J-number, commit>. Re-check one only where its source changed since, and don't report it again.>
8. <disclosure, when the authors asked: <who> wrote the subject and asked for this review. Weigh that as an outside reviewer would.>
9. No time estimates. Size a fix by what it touches.

## Gates
<the four review gates from SKILL.md, verbatim>

For a finding about text, law or schema rather than code, 'the exact line' is `path:line` or the URL with the quoted passage, and 'the input and the bad outcome' is the situation in which it goes wrong and what it costs whom.

Severity: <the scale for this subject, each level defined by what it does to whom>.

## Writing
<language>. Plain and specific: a file and line beat a description, a count beats an adjective.

When the artifact is complete, its last line is exactly `<marker>`. Then send the orchestrator thread <orchestrator> one message with send_thread_message: `<marker> <artifact URL>`, and end your turn with a one-line note.
```

## Round 1: independent

```
Work alone. You get no other reviewer's work in this round.

## What to investigate
<areas, lettered A, B, ...>. Cover all of them before your report is final.

## Where each of you starts
- <seat>: <areas>, then the rest.

<research order, when the subject claims to solve a problem: establish the problem from outside sources before you read the subject's own account of its purpose, then test that account as a claim.>

## Output: artifact `Panel <run>: <seat> round 1`, ID prefix <XX>
# <seat>: round 1
Reviewer | Model | Subject at <sha or version> | Started, finished (UTC)
## Summary: the ten findings that matter most, one line each, by severity
## Coverage: what you read in full, sampled, didn't read
## Findings
### <XX>-01: <one-line claim>
- Location: `path:line`
- Evidence: quoted line, command and output, or URL with the verbatim passage
- Impact: the input and the bad outcome
- Severity, defended in one line
- Checked against: callers, tests, the source
- Smallest fix
## Looked at and found sound
## Could not verify: leads under 80%, and what would settle each
## Sources consulted

Marker: ROUND 1 DONE
```

## Round 2: cross-examination

```
The round 1 reports: <seat: artifact URL, one line each>. Read all of them with the artifact tool. Leave your own findings alone here; you defend them in round 3.

Try to disprove every finding of the others. A panel that agrees by default is worth nothing.

1. Give each a verdict: CONFIRMED (your own re-check establishes it: you re-opened the source or ran the check), PARTLY (which part holds), DISPUTED (the line, source or output you read that shows it doesn't), UNVERIFIABLE (you couldn't trace it in full; say what stopped you). A verdict that rests on the other reviewer's quote alone isn't a check, and neither is a refutation that rests on a defence you assumed but didn't read.
2. Check the severity: agree, too high, too low, and why.
3. Say what it rests on: an outside source, the subject's own text, or both.
4. Map duplicates (`CA-04 = GB-07`) and say which version is best supported.
5. Name what all of you missed, as new findings in the round 1 format, numbered on from your last ID.
6. <gaps: Nobody read these in round 1: <paths>. <seat> reads <paths>.>
7. End with a table: ID | verdict | severity: agree, higher or lower.

Output: artifact `Panel <run>: <seat> round 2`. Marker: ROUND 2 DONE
```

## Round 2b: coverage

```
Round 1 sampled. Your slice is what no reviewer read in full, outside where you started: <paths, or the file that lists them> (<n> files). With the others' slices it covers <the subject>.

Read every file on your list, every line. Then:

1. Dead code, as a sweep. For every <class, public method, enum case, config key, view, command and route> defined in your slice, find a caller outside its own file, searching the whole subject. Check the dynamic paths: <the framework's: class names in config, container bindings, routes, the schedule, component names, listeners, policies by convention, morph maps>. A symbol whose only caller is a test is dead.
2. <the ask's other areas, applied to your slice>.
3. Don't report again what a round 1 report holds. Where your reading adds evidence to one, write one line under 'Bears on existing findings'.

Output: artifact `Panel <run>: <seat> round 2b`: Ledger (one line per file on your list, in its order: `full <path>`, `partial <path> <why>` or `not-read <path> <why>`) | Summary | Findings, ID prefix <XX>-C, in the round 1 format | Dead code (Symbol | Defined at | Search that finds no caller) | Bears on existing findings | Looked at and found sound | Could not verify

Marker: COVERAGE DONE
```

## Round 3: defence

```
The round 2 reports: <seat: artifact URL>. <The coverage reports: <seat: artifact URL>.> Read all of them. Don't edit your earlier artifacts.

1. Answer every verdict on your round 1 findings that isn't a plain CONFIRMED with agreed severity: CONCEDE (what convinced you), AMEND (the new wording and severity) or DEFEND (evidence the objector didn't address; repeating your round 1 evidence isn't a defence).
2. Give a verdict on every new finding the others raised in round 2 <and every coverage finding>, in the round 2 format. <Where a coverage finding says a symbol has no caller, re-run the search.>
3. End with two tables: your round 1 findings (ID | claim in a few words | stands, amended or withdrawn | severity), and your verdicts on the others' later findings (ID | verdict | severity: agree, higher or lower).

Output: artifact `Panel <run>: <seat> round 3`. Marker: ROUND 3 DONE
```

## Round 3b: answers

```
Your round 2 new findings <and your coverage findings> got their verdicts in round 3, which you wrote at the same time: <seat: round 3 artifact URL>.

1. For every verdict on them that isn't a plain CONFIRMED with agreed severity: CONCEDE, AMEND or DEFEND, as in round 3.
2. Where two verdicts on one finding disagree with each other, answer both.
3. Nothing else: no new findings, no verdicts on the others' findings.
4. End with one table of all your findings, every round: ID | claim in a few words | stands, amended or withdrawn | severity.

Output: artifact `Panel <run>: <seat> round 3b`. Marker: ROUND 3B DONE
```

## Joint report

The joint report is one artifact on the orchestrator's thread: <joint report URL>. Every step edits or comments on that artifact with the artifact tool: read it first, then publish with the revision you read.

```
The <n> of you write one report together, in the joint report artifact <URL>. <editor, lab 1> drafts, <one reviewer per lab> review, <reviser, lab 2> revises and decides every objection, and all <n> sign. This message names your step.

Who reads it: <reader>, and what they decide from it. Each point says what is wrong, where, for whom, and what to change, as short as the evidence allows.

What goes in: the Tally section lists each finding as agreed or not. An agreed finding goes in under the wording its author kept last. A finding still disputed goes under Contested, with both sides in words each would sign. Duplicates merge into one J-number listing every reviewer ID behind it. Where severities differ: the majority and the range. Each joint finding says what it rests on. There's no dissent section. The body never says where the report stands in signing: the Sign-off section alone does.

Structure:
# <subject>: joint review
Reviewers and models | Drafted by, revised by | Date | Method in three lines
## Verdict: at most ten lines
## What holds
## What is wrong or missing: J-nn with severity, found by, confirmed by, rests on, evidence, who is hurt and how, change
<## Dead code: Symbol | Defined at | Search that finds no caller | Re-checked in round 3 by>
## Contested: J-nn, for and against, each with its best evidence
## What the panel could not settle: per point the exact fact missing and who can supply it, with no severity
## Coverage: what the panel read in full, sampled or didn't read, and that this is one pass
## What to change first: five, in order, by J-number
## Sources
## Sign-off

Step A, <editor>: read every round artifact and the Tally, replace everything below the Tally with the draft. Marker in your message: DRAFT DONE
Step B, <reviewers>: add comments on the artifact, one per objection: what is wrong, the evidence, the exact replacement text. Wording you'd have chosen differently isn't an objection. No objection: one comment on the title saying APPROVE. Marker: REVIEW DONE
Step C, <reviser>: per comment accept and edit, move to Contested with both sides, or reject on evidence, and reply to the comment saying which. Marker: REPORT DONE
Step D, everyone: under Sign-off, add or replace your line: `<seat> (<model>): SIGNED, round <k>`, or `NOT SIGNED, round <k>` with a comment per change you need and its replacement text. A point you can't win on evidence, ask to have stated under Contested. Marker: SIGNOFF DONE
Step E: until every line says SIGNED, the reviser repeats C and everyone repeats D.
```

## Re-check of the fixes

```
The authors acted on the joint report <URL>. <pushed: The fixes are <commits>; `git log --oneline <base>..<head>` lists them, one per finding.> <patch: A new patch arrives at /home/user/workspace/subject-fixes.patch; apply it on <base sha>.> Where a finding offered two remedies, the authors chose: <per J-number>. Beyond the list: <changes the authors made on their own>.

For every finding: FIXED (you checked it yourself: re-ran your counterexample, read the changed lines), PARTLY (which part), NOT FIXED (the evidence) or REGRESSION (the input and the bad outcome). Then what the fixes introduce, as new findings with prefix <XX>-R-.

Output: artifact `Panel <run>: <seat> re-check`. Marker: RECHECK DONE
```
