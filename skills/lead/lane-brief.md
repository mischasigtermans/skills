# Lane briefs

A worker's first prompt is the lane rules, then its brief. `<lead>` is the lead thread's ID.

## The lane rules

The same for every worker of the round. Fill in the project's own commands and paths; drop a line that doesn't apply.

```
# Lane rules

You are one lane of several. Amp thread <lead>, the lead, decides the work, reads what you hand back, and lands it. <The user>, <date>: '<the go, verbatim>'

## The hard rules

1. Work on a branch named `lane/<issue>`, made from the default branch. Commit there by explicit path, push that branch only, and open no pull request. <Or, when the user chose it: open a draft pull request.>
2. Touch only the files your brief names as yours. Need another? Stop and say which and why in your handback.
3. Never edit <the shared files>. Write their lines as text in your handback, each with its file and section.
4. Report to the lead only: send_thread_message to <lead>, and a comment on your issue when the project has a tracker. Ask the lead there too. Create no threads.
5. Nothing on production.

## The work

1. Read the issue whole, then the repository's AGENTS.md and the guideline files for the paths you edit. They come first; these rules only add how a lane hands back.
2. Write the failing test first, with fixture data of your own. Run it and see it fail for the reason the issue states.
3. Fix the cause, with the smallest coherent change.
4. A finding you can't show with a failing test: stop and hand back 'not reproduced', with what you tried.
5. A suite still red after one retry, or a question only the user can answer: stop and hand back what you have, with the question and the answer you'd recommend.

## Testing

- <The checks, in order: static analysis, the formatter on your own paths by name, your tests, the whole suite.>
- <The traps: a seeded database, a service the orb must start, a slow suite.>
- Before the handback, run the code-simplifier skill on the files you changed, with no behaviour change, and run the checks again on what it touched. The lead's review reads the diff you hand back, so it is the final one.

## The handback

One message to <lead>, and the same as a comment on your issue, in this order:

1. Branch and SHA, and the SHA of the default branch you started from.
2. Paths: every file you changed or added, one per line, a new one marked 'new'.
3. The test: its file and name, the failure it showed before the fix in one line of output, and that it passes now.
4. Suite: the counts of the full run and the static analysis result.
5. Doc lines: the text for the shared files, each with its file and section, or 'none' and why.
6. Gate notes for the push: a migration, a job that changed what it serializes, a new stored value, a command to run after the deploy. 'None' if none.
7. Left open: what you saw and didn't fix, what you'd ask the user, what the fix doesn't cover.

Set nothing on the issue's state: the lead moves it. End your turn with a one-line note that the handback is sent.
```

## A lane's brief

It holds only what is this lane's.

```
# Lane brief: <issue>, <what changes, in one phrase>

## The go

<The user>, <date>, to the lead: '<the go, verbatim>' The lead put <issue> in <the pilot | this wave>.

## The finding

<What is wrong, with its trace as `file:line`, and the commit it was found at where the record gives one. Where the full record and the finder's reproducing test are. Read that test for its shape; write your own.>

## Done when

1. <Each a state a test can check: what holds after the fix.>
2. <What must stay as it is.>
3. <The cases the tests show, named.>

## The call that is yours

<Only when the remedy leaves a choice: what to choose between, what must keep working, and that the handback states the choice and why.>

## A trap

<Only when the lead knows one.>

## Your files

<The paths this lane may edit, and where new tests go. A caller that has to change with them: name it in the handback before editing it.>

## Not yours

<The neighbouring issues and their files; the shared files.>

## Start

Read the issue and the record above, then begin with the failing test.
```
