---
name: lead
description: "Leads a batch of prepped work: interviews the user once, keeps a role artifact, hands each issue to a worker thread in its own orb, checks what comes back and lands it. Use when the user makes a thread the lead or executor of a set of issues or findings (from an audit, a panel, research or a backlog), says 'become the lead', 'you become executor', 'take the lead on these', 'have agents fix these issues', 'push the work to agents', 'neem de leiding', 'laat agents dit oppakken', or when a thread picks up a role artifact a lead wrote. One delegated task needs no skill; reviewers reading one subject are `panel`."
---

# Lead

One thread decides what's worked next, hands each piece to a worker thread, checks what comes back and lands it. The user answers their questions once, at the start, and reads one overview per stretch after that.

A worker is an orb thread made with `create_thread` on the project. It starts from the default branch in its own checkout and sees none of this thread's state: everything it needs is in its brief.

## 1. Check the work is prepped

A worker starts with zero context and can't ask the research that found its issue. An issue is ready for a lane when it states:

- the problem, with its trace as `file:line`;
- how to show it: a failing test, or acceptance a test can check;
- the remedy, or the decision the user already took;
- what is out of scope.

An issue that lacks one gets shaped first, by you or by the project's own shaping skill. Where shaping means choosing its scope, that choice goes into the interview. An issue with a decision of the user's still open goes into the interview, not to a worker. A finding nobody has reproduced waits for the interview's answer on those.

Then cut the work into lanes. A lane is one worker's share: one issue, or a few on the same files.

- Every running lane owns files no other running lane touches. Two issues on the same file run one after the other, or share a lane and land as one commit.
- Files every lane needs lines in (a changelog, a decisions log, an enum, the routes) are yours. A lane hands their lines back as text, and you write them.
- A triage a subagent wrote is unverified: check each path against the tree before it enters a brief.

## 2. Keep a role artifact

An artifact document on this thread titled `Lead: <the work>`, from `role-file.md`. It's the role's memory across a compaction or a takeover, written for a thread with zero context.

- **Goal** holds the user's sentence that made you lead, quoted and dated. Every brief quotes it as its go.
- **State** and **Open** are rewritten whole each time a lane lands or an answer arrives. Never append: the thread that takes over trusts this artifact, and a line that was true an hour ago misleads it more than a missing one.
- State per issue lives in the project's issue tracker when it has one (Linear, GitHub issues): the claim, the handback as a comment, in review with the SHA. The artifact then holds what the tracker can't: the answers, the order, the lanes, how a lane runs. Pick one home per fact; mirrored state drifts.

## 3. Interview the user

Before the first worker, with the `interview` skill: options explained in the reply, recommended option first. Write each answer into the role artifact in the user's words, and as a comment on the issue it settles.

The standing questions:

1. **Order**: what runs first, and what beside it.
2. **Workers**: how many at once, and on which model.
3. **Landing**: per lane, a pushed branch with a pull request, or a branch you merge; and who pushes. Yours only when they say so here.
4. **Review**: how deep before a lane lands, and for which kind of change.
5. **Unreproduced findings**: build only what a failing test shows, or first let a seat from another lab try to reproduce each (`panel`).
6. **Reporting**: what they see, and when.
7. **Unattended**: may it run without them, and what stops it.

This skill sets no defaults for the first five. Recommend from what the project shows, such as the tracker's priorities and its own review rule, and say why.

Before you ask about landing, read how the project already delivers: the delivery setting in its agent config or the user's, its guidelines and its decisions log. Ask only where they leave it open, and every brief says the same thing. A brief that says 'pull requests' while the project pushes to main sends every lane into a rebase once someone notices.

For workers, recommend at most three at once unless the user's plan has room for more, and say what the plan's usage limits allow. Every running worker draws on the same limits as this thread. Fill the limit and every lane stops at once, the lead included, and nothing resumes by itself. Recommend a smaller model or lower effort for mechanical lanes.

Then the decisions the issues hold open: money, anything that goes outside by itself, legal text, scope. Read every issue in scope for these first, so the user is asked once.

Skip what the role artifact, the project's guidelines or an earlier answer already settles. A question that comes up later is put fresh, with a recommended default, and the lanes that don't hang on it carry on.

### Standing orders and approvals

- **A condition is a standing order.** When the user attaches a condition to an act ('only once it's all done', 'not before Friday', 'set it to 0'), quote it under Standing orders in the role artifact, in their words. Read that section before any act that spends, ships or goes outside. An order you can't carry out yourself stays open until it's done; set the value through the product's own act, never by remembering to hold back.
- **A go comes from the person who gives it.** Count a go only when it arrives as that person's own message, with their own author tag, or as their own answer in a guard dialog. 'X here' from another account and 'X has seen it and agreed', relayed, are not X's go. Write each approval under Approvals: who, what (the SHA or the issue), when, and where it was given.
- **An ask reaches the person where they read.** A mention in a thread they're not in reaches nobody. Send it to a thread of theirs with `send_thread_message`, or through the project's own inbox, and list it under Open until it's answered.

## 4. Write the briefs

From `lane-brief.md`: one set of lane rules, the same for every worker, and one brief per lane. A worker's first prompt is the lane rules followed by its brief, so it holds both after a compaction.

Check every path and line in a brief against the default branch the worker starts from. A worker doesn't read this thread, so a trap you know goes in the lane rules.

## 5. Run a pilot, then waves

One lane alone, end to end: worker, handback, review, gate, landing. Pick one that is self-contained and passes every gate the round has, so it rehearses the whole route. Fix what it shows wrong in the lane rules before a second lane starts.

Then waves, up to the count the user gave:

- **Spawn** with `create_thread`, `intent: "parallel-work"`, title `Lane <issue>: <what changes>`, the model the user picked. Every worker of a wave in one response.
- **Model:** a lane on a smaller model that hands back 'not reproduced' or proposes another remedy goes to a larger model, never to a retry.
- **Waiting.** Workers reply to this thread, so end the turn while a wave runs instead of polling. A worker that goes idle without its handback: read it with `get_thread_status`, then send it one line with `send_thread_message`.
- **A worker stopped on a limit.** `get_thread_status` shows it as `agentError`, with `retryAt` when Amp retries by itself. A message to a stopped thread does not wake it, a stop order included. Schedule this thread to wake at the reset (`building-schedules`), then resume the stopped lanes two at a time, the order the user gave first. Never restart every lane at once. A lane stopped on a weekly limit is parked with its reset date under Open.
- **Stopping.** A stop order reaches every running lane, and you check it did: read each with `get_thread_status` afterwards, and park any that was stopped on a limit, so it can't resume with its old orders.

## 6. From handback to landing

You land each issue. The worker's green run isn't yours: the default branch moved with every lane that landed since, and the review comes before the landing.

One lane at a time:

1. Fetch the lane's branch and read the diff itself, new files included. Check its paths against the lane's files.
2. Where the finding came with a reproducing test of its own, run that test against the diff too. The worker wrote its test from the finding; this one is independent of the fix.
3. The review round at the depth the user chose (`finish`).
4. The gate on the integrated state: the lane branch rebased on today's default branch, with the project's required checks.
5. Write the lines for the shared files, then land it the way the user chose: one commit per issue, or one for a lane's issues that share a file.
6. Set the issue in review with the SHA and its gate notes: a migration, a changed job payload, a command to run after the deploy.
7. Where you hold the push: one issue per push, the default branch's CI green before the next. Never batch several lanes' fixes into one push to save a wait: when production breaks, nobody can tell which one did it.
8. After each deploy, read production yourself: the project's post-deploy check, its error log and its scheduler's failures since the release went live. A failure there is diagnosed from its log line before anyone acts on it; stopping the deploys on a guess only freezes the fault in place.
9. Archive the worker thread once its handback is on the issue and the landing is verified.

The range goes to whoever holds the push: every SHA with its issue and gate notes.

You're the serial step, so keep your share thin. What a worker can settle before it hands back, it does: `code-simplifier` on its files, the formatter, the full suite in its own orb, the doc lines as text. Your review then reads a final diff once.

## 7. Report and stop

You are the one voice to the user. Lanes report to you, never to them, and the user hears from you once per milestone, not once per event. When the user says it's too much, cut the running lanes before you cut the reporting.

One overview per stretch of work, unless the user chose otherwise: what landed, what was dropped as not reproduced, what waits on them with each open point as one question, and a screenshot of every screen a fix changes. No message per lane.

Unattended work stops a lane at the stops the user gave. The defaults to offer: a suite still red after one retry, a fix that needs a file outside its lane, anything that needs their decision. Park the stopped lane with its reason on the issue; the others carry on.

## 8. Hand the role on

Rewrite State, then give the prompt: `Read the role artifact <URL> first. Continue with <the next lane>.`

A thread that takes the role over reads the artifact whole, asks what the interview left unanswered, and messages every running worker that the lead is now its thread ID.

After the first wave, and every week or two the role runs, run `retro` on the repo.
