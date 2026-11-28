---
name: panel
description: "Runs a panel of independent reviewers on one subject (code, a branch, a pull request, a plan, a document, a research question), one Amp thread per reviewer on the models of the labs the user has connected, through cross-examination and defence to one joint report every reviewer signs; later, re-checks the fixes with the same reviewers. Use when the user asks for a panel, a multi-model or multi-lab review, reviewers that check each other, a second lab's opinion, or a re-check of a panel's findings. Triggers on 'run a panel', 'panel review', 'have GPT and Grok review this', 'get several models to review', 're-check the panel's findings'. One reviewer on the current diff is `review`."
---

# Panel

Independent reviewers read one subject, check each other, and end with one report they all sign. Each reviewer, a seat, is its own Amp thread in its own orb, on a model from one lab. The report is final only when every seat signs it without reservation. A disagreement that survives stands under Contested, with both sides in words each side would sign, never as a dissent footnote.

**Done:** the user has the signed joint report artifact, checked twice (section 6), with what the panel didn't cover.

## Review gates

Every brief carries these four, verbatim:

- Report a finding only above 80% confidence.
- Each finding cites the exact line, names the input and the bad outcome, and was checked against the callers and tests.
- Defend the severity. A style preference is not a bug.
- Zero findings is a valid review. Don't manufacture findings to look rigorous.

## 1. Which labs can sit

Offer only labs the user has connected. A lab without a connection is never suggested, even when Amp lists its models.

1. Call `manage_amp` with topic `model_providers`, operation `list`. Keep the active connections, personal and workspace. Map each to its lab:
   - `model_provider_claude_sub`, `model_provider_anthropic`: Anthropic, models `anthropic/*`.
   - `model_provider_chatgpt`, `model_provider_openai_chatgpt`, `model_provider_openai`: OpenAI, models `openai/*`.
   - `model_provider_xai_grok`, `model_provider_xai`: xAI, models `xai/*`.
   - `model_provider_google_ai_studio`, `model_provider_google_cloud_agent_platform`: Google, models `google-vertex/*`.
   - `model_provider_meta`, `model_provider_deepseek`, `model_provider_zai`, `model_provider_alibaba`, `model_provider_kimi`, `model_provider_nvidia`: that one lab.
   - A router or gateway (OpenRouter, Vercel, Cloudflare, ngrok, Bedrock, Foundry, Custom URL, GitHub Copilot, OpenCode Go): the labs its `config.modelMapping` serves. An empty or `*` mapping says nothing: ask which labs it serves.
2. Call `list_agent_modes`. Per connected lab, the seat's model is that lab's model marked as a top model, else the first model of that lab in the list. Name the model; the user can pick another of the same lab.
3. No active connection at all: Amp serves every model on its own credits. Say so, and ask which labs, since each seat is a full thread on credits.

For example, active Claude Subscription, ChatGPT and 𝕏 Premium+/SuperGrok connections offer Anthropic, OpenAI and xAI seats, and no Google seat.

Every seat's lab reads the subject. When the project's AGENTS.md or guidelines say which labs may read its code, that list wins over the connections; say so when it removes a lab.

## 2. Intake

Ask two things, after explaining each option in the reply:

- **Labs**, from section 1. Recommend every connected lab, at least two when there are two: reviewers of one lab confirm each other's findings more readily, so a second lab shows a split one lab hides.
- **Seats per lab**: 1 or 2. Recommend 2 with one lab, 1 with three labs or more. Two per lab separates what a lab agrees on from what one reviewer saw.

Decide the rest yourself and state it in the plan:

- **How the seats reach the subject** (section 3).
- **What they investigate.** The user's ask, plus what you would look for yourself, split into lettered areas. Each seat starts in a different area, so they read in different orders.
- **Earlier runs.** Find the subject's earlier panels with `find_thread` (`panel <subject> after:90d`, or the run name). Read their joint report: the brief names each fixed finding with its commit; seats re-check it only where the source changed since, and don't report it again.

Name the run `<yyyy-mm-dd>-<slug>`. Keep the run's state (the ask in the user's words, the seats with their thread URLs and models, the round log, what you verified) in an artifact document on this thread titled `Panel <run>: state`, rewritten whole after every round.

## 3. The subject

A seat is an orb thread on the project, which starts from the default branch. It can't see this thread's uncommitted or unpushed work. Pin the subject to one commit so every seat cites the same lines:

- **A pushed branch, commit or pull request:** the brief names the SHA; each seat checks it out.
- **Local work:** write `git diff --binary <base>` (with untracked files added as intent-to-add first, then reset) to `.amp/in/orb-backup/panel/<run>/subject.patch`, and record the base SHA. Right after creating each seat, upload it with `upload_thread_file` to `/home/user/workspace/subject.patch` in that seat's thread. The brief tells the seat to wait for that file, check out the base and `git apply` it.
- **A document, plan or artifact:** the brief gives its URL or attaches it; create the seats with `project: "no-project"` when no code is involved.

A subject that moves during the run (another thread keeps building) moves only between rounds, and only on the user's word: a new commit shifts every line number under the seats. Write what changed to the state artifact's Updates section and say so in the next brief.

## 4. Seats

Create each seat with `create_thread`: `intent: "independent-review"`, `model` from section 1, title `Panel <run>: <seat> (<model>)`, and the round 1 brief from `briefs.md` as the prompt. Seat names are the lab and a number: `claude-1`, `gpt-1`, `grok-1`, `gemini-1`. Create every seat of a round in the same response, so they run at the same time.

- **Output.** A seat writes its round as an artifact document in its own thread, publishes it as it goes, ends it with the round's marker line, and sends this thread a message with the marker and the artifact URL. Read every round artifact with the `artifact` tool by its URL.
- **Later rounds** go to the same seat with `send_thread_message`, so it keeps its context. A round's brief names the other seats' artifact URLs.
- **Waiting.** Seats reply to this thread, so end the turn while a round runs instead of polling. A seat that goes idle without its marker: read its artifact and `get_thread_status`, then send it one line to finish. A seat that fails twice, or stops at a usage limit: another seat of its lab, or you, takes its artifact over, defends its findings from then on, and signs in its own name. The report names the seat and the round it changed hands.
- **Independence.** Seats run in separate orbs and see another seat's work only through the URLs a brief gives. Round 1 briefs give none.
- **Read-only.** A seat never edits tracked files, commits, pushes, comments on a pull request, or creates threads. Its orb holds the project's environment, so the brief forbids reading environment variables and secrets files: another lab reads what the seat prints.

## 5. Rounds

Every brief carries the ask in the user's words, the rules, the review gates verbatim, the output artifact title and the marker. Templates are in `briefs.md`.

- **Round 1, independent.** Each seat alone. Then lay the coverage sections side by side: round 1 samples, so a seat's silence about a file it didn't read says nothing about that file.
- **Round 2, cross-examination.** Each seat tries to refute the others' findings. CONFIRMED only on its own re-check; a finding it can't trace in full is UNVERIFIABLE; a refutation cites a line, source or output it read, never an assumed defence. Plus severity, what it rests on, duplicates, and what all of them missed.
- **Round 2b, coverage, when the ask covers the whole subject.** Cut what no seat read in full into slices with no overlap, one per seat, outside the area it started in. Each reads its slice in full and writes a ledger line per file: full, partial or not-read, with why. For a narrower ask, what nobody read goes into the round 2 brief as an assignment, or into the joint report as a gap.
- **Round 3, defence.** Each answers every challenge to its own round 1 findings, and gives verdicts on round 2's new findings and every coverage finding.
- **Round 3b, answers,** when round 2 raised new findings. Their authors answer round 3's verdicts on them: CONCEDE, AMEND or DEFEND, nothing new, and one closing table of all the seat's findings with their final status.
- **Joint report.** Count the tally yourself from the verdict tables that close rounds 2, 3 and 3b: per finding its author's status and each other seat's verdict. A finding is agreed when its author kept it, most of the others confirmed it, one of them from another lab when there are two, and no dispute stands. Count too, per seat, how many of another lab's findings it disputed or narrowed in round 2: a seat that disputed none is a weak check, and section 6 checks the findings it carried first.
  Create the joint report artifact on this thread, titled `<subject>: joint review`, holding the tally. The pen goes across labs: a seat of lab 1 drafts into it, one seat of each lab reviews it with comments on the artifact, a seat of lab 2 decides every comment (accept, move to Contested with both sides, or reject on evidence, replying to each), and every seat signs by adding its line under Sign-off. Revise and sign repeat until every seat signs. With one lab, split the pen across its seats the same way. Three sign rounds without unanimity: take the blocker to the user.

## 6. Before it reaches the user

Check the signed report twice.

- **Mechanically.** Check out the subject's commit, then run `python3 <this skill's directory>/scripts/check_cites.py --root <checkout> --report <the report, saved as a file>`. It confirms every cited `path:line` exists with the line inside the file. That catches a missing file, never a wrong line.
- **In the subject.** Split the joint findings into batches of about five, the findings a weak check carried first, and give each batch to a `Task` subagent that saw none of the rounds. It gets the findings as the report states them, reads the subject at the run's commit, treats each as wrong until the source shows it holds, and returns HOLDS, HOLDS WITH CORRECTION or WRONG per finding, with the lines it read.

A correction to a verdict, the evidence or the severity goes back to the seats for one more sign round; a line number or a wording you fix yourself. When the subject's authors asked for the review, a finding that rests on the subject's own text alone proves little, however many seats agree.

The report states what the panel didn't cover, and that it's one pass: a repeated run finds what one run misses. Show the user the report artifact, in their language, with each seat's model.

## 7. Fixes and re-check

Each finding the user takes on goes into the project's issue tracker when it has one, its body the finding's block from the joint report verbatim.

On the user's word, send the same seats the re-check brief: they keep their context. The fixes must reach them: name pushed commits, or upload a new patch as in section 3. Each seat gives FIXED, PARTLY, NOT FIXED or REGRESSION per finding with its own check, then what the fixes introduce.

## 8. Close

Once no re-check is planned, offer to archive the seat threads. The state and joint report artifacts stay on this thread.

## Per agent

- **Amp:** this skill.
- **Claude Code:** the Altitude plugin ships its own `panel`, with seats on agent CLIs.
