# The role artifact

An artifact document on the lead's thread, titled `Lead: <the work>`. Copy the headings; a section with nothing in it says 'None'.

```
# Lead: <the work, in one phrase>

Written <date and time> by thread <thread URL>. Update this artifact as the state moves.

A thread that takes this role over: read this artifact whole, ask what 'Answers' leaves open, then message every thread under 'Running lanes' that the lead is now your thread ID.

## Goal

<The user>, <date>: '<the sentence that made this thread lead, verbatim>'

So this thread:

- decides which issue is worked next, from <the tracker's project or the list>;
- hands each to a worker thread on <the project>;
- lands what comes back, one issue per commit, after its own gate.

It does not <push | touch production | ...>. <Who does, and how the range reaches them.>

## Interview

<The questions still to ask, numbered, each with its recommended default. Empty once asked.>

### Answers

<One numbered line per answer: the option picked or the words typed, quoted; the date; what it means for a lane.>

## Standing orders

<Each condition the user put on an act, in their words, dated, and whether it is carried out ('set to 0 on <date> by <act>') or still open. Read before any act that spends, ships or goes outside.>

## Approvals

<One line per go: who gave it, for what (SHA, issue or act), when, and where (their own message in this thread, their thread, a guard dialog). A relayed or claimed go is no line here.>

## How a lane runs

- The lane rules: <where they live, or 'in every worker's first prompt'>.
- Where a worker tests: its own orb, the commands, the traps.
- The gate: the commands, in order.
- The landing: branch naming, pull request or merge, message format, the shared files and their sections.
- The issue's states, and what the pusher needs with a range.

## State

<Rewritten whole each time a lane lands or an answer arrives.>

- The default branch's SHA, and what landed and isn't pushed, with its issues.
- Running lanes: issue, worker thread URL, model, the SHA it started from.

## Order

<What runs in which order, and why where it isn't obvious.>

## Lanes

| Lane | Issues | Owns | Waits on |
|---|---|---|---|
| <name> | <keys> | <files> | <nothing, an earlier lane, an answer, a fact> |

Where a lane stands (running, handed back, landed at a SHA, parked) is on its issue. Without a tracker, a State column here holds it.

Held back, each with what it waits on.

## Verified

<What this thread checked itself, with the command and the time. A worker's word is marked as theirs.>

## Open

<Only what is open now, each with who it waits on.>

## Gotchas

<Traps no check, test or guideline already covers, one line each. One a worker can hit also goes in the lane rules.>

## Sources

<Where the findings, the research and the project's gate rules are.>
```
