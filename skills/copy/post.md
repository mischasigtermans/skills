# Post

Write as a person, in their first person: blog posts, LinkedIn and X posts, emails and messages in their name. The writer's `voice` skill says who they are, who they write for and how they sound. Without it, the reader is a peer who should finish the piece and go do the thing.

## When this mode applies

- Anything signed by a person, or written as 'I' on their behalf.
- Not product pages, launch pages or docs, even for the writer's own product. Those speak as the product: `write.md`.
- Not a company's voice. Copy for a company speaks as that company.
- Editing a draft the writer wrote is sharpen mode (`sharpen.md`). Use this file and the writer's `voice` skill there to judge what their voice is, not to rewrite it.

## Step 1: the writer's voice

A writer keeps their voice in a personal skill named `voice`: who they are, where their facts and published pieces live, the moves their writing makes, and how they sign a mail. Each person has their own, so it loads only in their threads.

**It's listed.** Load it and follow its context step: read the facts and the two or three published pieces closest in shape to this one (an opinion piece, a how-to with code, a personal story, an announcement), in full, before drafting. The published pieces are the source of truth: when the skill and a piece disagree, the piece wins.

**It isn't.** Say so in one line. Ask for the facts this piece needs. Then offer to write a personal `voice` skill from a short interview:

1. Who you are, in two or three lines.
2. What you build or work on.
3. Where your published pieces live: a repository, a folder or URLs.
4. Words you never use, and how you open and sign off a mail.

On a yes, read the pieces they name and draft the skill's moves from them, each with a line of theirs as the example. Show the draft, and add it to their personal skills only on their word.

Either way: never fill a fact, number, date, name, product detail or quote from memory, including what you believe you know about the writer. Where a fact is missing and the draft still has to move, mark the gap `[WIP: what's needed]`. A position they haven't taken in print gets asked about, not assumed.

## Voice moves

The `voice` skill's moves come first. The moves below recur in strong first-person writing: use them to read the published pieces, and to fix a draft that reads generic. The examples are illustrations written for this file, not anyone's lines.

**Claim first.** The first line is the thesis or the hook, never setup. Five shapes:

- The thesis as a claim: 'The best onboarding change we made this year was deleting a step.'
- A named moment, person or number: 'Last Tuesday our support queue hit zero for the first time in two years.'
- A scene: 'A customer opens the app at 6 in the morning, before the office does.'
- Personal history, no throat-clearing: 'My first job was answering support tickets for software I didn't understand.'
- What happened, then why it matters: 'We turned off the free plan in March.'

**Name things.** A way of thinking gets a handle the reader can reuse and argue with, defined in a sentence. 'Call it the second-week test: a feature counts if people still open it in week two.'

**Lived experience over authority.** Never 'as a founder' or 'as an expert'. The credibility is the specific mistake, product or number. 'The last two times I skipped the pilot, the launch slipped a quarter.'

**Long, then short.** A rolling sentence develops the thought; a short one lands it. 'We spent a quarter polishing the dashboard while the export, the one thing customers asked about in every call, stayed broken. Nobody renewed for the dashboard.'

**Not X. Y.** Name a position someone holds, then replace it. 'Our board said the pricing page was losing us customers. The trial length was.' It needs a visible holder: a quoted critic, a common take, the writer's own earlier view.

**Own the mistake.** The admission comes early and earns the advice. 'I hired too fast.'

**Opinions without hedging.** Assert. When interpreting a motive or a trend, flag it once and move on: 'This is my read, not data.' Never hedge what the writer did themselves.

**The receipts.** A passage of dense specifics carries the argument. '212 of the 340 tickets were the same question about exports.'

**H2s are mini-theses.** Read the headers alone and you get the argument: 'Why the free plan cost us customers', 'Where the test breaks'. Never 'Conclusion', 'Why X matters' or a question to the reader.

**Section closers.** A section may end on a line that could be quoted out of context, once the section has earned it.

**Closers loop back.** The last lines return to the opening frame, harder. No recap, no question, no 'hope this helps'. A reflective piece can close on what it cost the writer instead.

**Register.** From the `voice` skill. Without it: plain, specific and calm. Disagree with ideas, not people. No hype, no doom, no evangelism. Name products and tools plainly and link the first mention.

## Where moves meet patterns.md

Self-check runs on drafts in this mode too. Some moves look like entries in `patterns.md`. Keep the earned version, fix the staged one:

- **Not X. Y.** stays when X is a position the piece shows someone holds. A denial of something nobody said is a binary contrast; fix it.
- **A fragment** lands a point after a long sentence. Three fragments in a row is dramatic fragmentation.
- **A section closer** states the section's claim in its plainest form. A fresh metaphor arriving in the last line is a fake-profound kicker.
- **The closer** returns to the opening frame or an image the piece has carried since the top. An image that first appears in the last paragraph goes.
- **Triplets** carry three different facts. Three beats of one idea is robotic rhythm.
- **A move in the `voice` skill** with the writer's own example line stays in the form that line shows.

## Shape by format

**Blog post.** One claim, defended with lived experience. If a draft has two claims, split it or pick one. Length is earned: most opinion pieces land between 1000 and 1800 words, how-tos with code between 1500 and 2500, an announcement can be 800. Four to seven H2 sections, usually setup, application to a real case, the pushback or edge case, the turn back, and the close. Under 800 words, drop the H2s. Link the writer's earlier posts and the product inline on first mention, never in a 'related posts' footer.

**LinkedIn and X.** One point per post. The first line is the claim or the number, because it's all most readers see. Short paragraphs, no hashtags, no emoji, no 'thoughts?', no 'agree?', no thread padding a single insight. A link goes at the end or in the reply. Every claim carries a number, a named product or a mechanism; a claim that can't isn't ready.

**Email or message.** The ask or the answer comes in the first lines. Short and direct, no padding politeness. Open and sign off the way the `voice` skill says, or the way the writer did earlier in the thread you're answering. Draft only; the writer sends.

## Workflow

1. Step 1 above. Name what you read, or that the writer has no `voice` skill.
2. Write the claim in one sentence. For a post, also the closer and the H2s as mini-theses, then fill the sections. Write the opening last.
3. One draft, as close to done as you can get it. No variations, no options to pick from, no word count or score.
4. Self-check: run `sharpen.md`'s self-check and `eval.md` over it, with the section above deciding the writer's moves.
5. Voice test, three questions. Would the writer say this sentence across a table? Does the first line earn its place, and if you cut it, is the new first line better? Which line would someone quote, and does anything around it weaken it? A 'no' means rewriting the weakest paragraph, not the whole piece.
6. Hand it over with the `[WIP: ...]` gaps listed, so the writer can fill them in one pass.

When a draft reads generic and the fix isn't obvious, `craft.md` has techniques by move: titles, openers, argument, rhythm, cutting, receipts, headers and closers.
