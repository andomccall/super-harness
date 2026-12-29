# Running the Super Harness: the training module

You already half know the ring: mh1 to mh4. These nine lessons get you from there to running
a client build with Claude Code. Read one, answer its Check before you open the answer, then go
do it.

## Words you'll see

| Word | Plain meaning |
|---|---|
| Branch | a separate copy of the code to work on |
| Commit | one saved change on a branch |
| Main | the real copy, the one the live site is built from |
| Vercel | the service that builds the site and puts it online |
| Gate | an action that always needs its own yes |
| Run folder | where one client's files for a build live |
| `AGENTS.md` | the file that tells every Claude session how a project works |
| Cut list | what you've agreed not to build, by name |
| Migration file | a database change, written down as a file |

## 1. The ring, the STOPs and where to start

SH1 is the super harness that builds software. It's made of 4 minis:

| Mini | What it is |
|---|---|
| mh1 | discovery and plan |
| mh2 | design |
| mh3 | production, the code |
| mh4 | reinforced learning |

There's a built-in STOP after mh2. STOP means Show The Owner Progress: the work pauses so you can
see it and fix it before production. It moves on with a yes. On a client build, that yes is the client's (lesson 2 has the one exception).
On your own build, it's yours.

Before the design there's one more STOP: the scope, the cut list and what it costs to run each month. Scope yes, then
design yes: that's the go, and mh3 starts. No contract, price or payment is part of it.

**Example:** Company A wants a job tracker. You don't start with `/sh1`. You type `/uh`, the front
door. It sets up their profile, their CRM record, the objective and discovery, then hands over
to SH1.

**Do this:**

- New client: type `/uh` first.
- At each STOP, find out whose yes it is before you do anything else. The list is in [gates](../plugins/super-harness/play/gates.md).
- Look up a step by its number, like mh3.2. The Agents tab of the Super Harness Book shows them all.

**Check:** The client agreed the scope but hasn't seen the designs. Can the code start?

<details><summary>Answer</summary>

No. Scope yes, then design yes, then code.

</details>

More: [the front door](../plugins/super-harness/play/uh/README.md),
[all of SH1](../plugins/super-harness/play/sh1/README.md).

## 2. `/4go` or `/sh1`

The shorthand came first, and its stages became the steps of mh3:

| Say | It means |
|---|---|
| `0go` | discovery and design, before code |
| `1go` | write it on a local branch |
| `2go` | push to git |
| `3go` | merge to main, and Vercel builds it |
| `4go` | deploy and check it live |

`/4go` takes whatever's left through to live. It has three uses:

- **Alone, for one small look-only change on one screen.** It skips mh1 and takes the small design pass: that one screen on a new canvas version, checked, then code. Nothing goes straight to code. On someone else's app it needs their yes to that change on record.
- **After the mh2 STOP, when the designs are approved.** It runs mh3. `/4go all` means everything in flight in that session.
- **After a list of questions.** "Yes to all of those, keep moving." It takes the default on each.

**Quick:** "I want a back button on this page in the top left corner. /4go"

**Full:** "Change the background color to creme on every table across the app. /sh1" That's
every screen, so you want to see it first. It stops after mh2. Once the designs are approved, type
`/4go all`.

To carry on a run by name, type `/sh1 mh3`.

What `/4go` won't do:

- **Stand in for the client.** It passes on the yes they gave you. Yours is enough only when the firm owner wrote that down for the run.
- **Ship what you haven't seen.** "Looks good, make the header green /4go" gets drawn and shown to you again before any code.
- **Pass a gate.** Money, a live database change or a send to customers needs its own yes.
- **Settle a price, pay or task rule.** You answer those, plus any question with no default or marked `LO` (leave open).

**Check:** The client hasn't replied about the designs, and you love them. Can you type `/4go`?

<details><summary>Answer</summary>

Not unless the firm owner wrote that yours is enough. Otherwise ask. Silence isn't a yes.

</details>

## 3. Your own CRM: what you need

This one's yours, not the customer's. It's where the firm keeps track of its clients.

You don't need an app to start. The default is a file called `crm.md` in the client's run folder.
If the firm already has a CRM, name it in the project's `AGENTS.md` and use that.

Real clients' run folders live in a private repo, never in the public Super Harness repo.

Each company gets one record, ever. Search before you add. The record needs:

- the company, a contact and how they found you
- an owner and a next step
- the next touch: a date, and what you'll do
- their consent, before any outreach
- a phase

The phases run left to right: Prospect, Scope agreed, In delivery, Live. Move the phase the same day it
changes. Lost and left are the ways out of any phase, with a reason. Your own business needs no record of itself.

**Example:** Company A calls on Monday about a job tracker. You search, find nothing and add them as a
Prospect. The next touch is Thursday, a call to see how they track jobs today. If Thursday isn't written
down, you aren't following up. You're hoping.

**Do this:** tell Claude "add them to the CRM" and give it the name, the company, the contact and
the source. The `crm-setup` skill writes the record and makes the run folder. It never sends
anything to the prospect.

**Check:** You've got the name, the phase and the owner. What's missing before you can say you're
following up?

<details><summary>Answer</summary>

A dated next touch. No date, no nurture.

</details>

More: [the CRM step](../plugins/super-harness/play/uh/uh0.1-crm.md),
[the skill](../plugins/super-harness/skills/crm-setup/SKILL.md).

## 4. The customer's build: what they need

Lesson 3 was your list of customers. This is the thing you build for one of them. If they need
a CRM too, it's a separate one, theirs, shaped to what they sell.

Four things get missed when nobody asks early:

- **People.** Who gets invited, what each role can do, whose data they see, and what happens when someone leaves.
- **Sign-in.** Google, plus an email and password with a reset that works.
- **Verbs.** Every action on every thing: add, view, edit, delete, then upload, search, share and the rest.
- **Feedback.** A button on every signed-in screen. The note and a screenshot land in your CRM, on that client's record, and the user sees your reply.

Before that screenshot is taken, the app blurs passwords, payment details, regulated fields and
other people's names and contact details. The user can remove it before sending.

**Example:** "Crews upload job photos" sounds finished. Now run the verbs. Can they use the camera?
Can they delete a bad one? Does an iPhone photo (HEIC) open? Finding those holes today is cheaper
than finding them live.

**Do this:** in mh1, read the people and access file and the verb list before you approve the scope.
Any verb you leave out goes on the cut list.

**Check:** The scope says "staff upload receipts". Name three verbs to ask about.

<details><summary>Answer</summary>

Any three count. Good ones: take it with the camera, delete a wrong one, edit the amount, search
for an old one, download them all.

</details>

More: [people and access](../plugins/super-harness/play/sh1/mh1.1e-people-access.md),
[their starter CRM](../plugins/super-harness/play/sh1/mh1.1m-starter-crm.md),
[the verb sweep](../plugins/super-harness/play/sh1/mh1.2c-verb-sweep.md),
[the feedback loop](../plugins/super-harness/play/uh/feedback-loop.md).

## 5. Agent setup and skills

An agent is a worker with one job. A skill is the instructions for one task. The plugin installs
both.

The rule that matters most: **the writer is never the checker.** `scout` writes the plan and
`critic` grades it. `build` writes the code and `review` reads it before it merges.

Your main session is the lead. It hands out the work and keeps the log. Type a command like `/uh`
or `/sh1` and the harness lock comes on: the lead can't write a step's files itself, only the
named agents can.

**Example:** you're in an `/sh1` run and ask the main session to fix one line of the plan. It gets
refused. Nothing's broken. The fix goes back to `scout`, then `critic` reads it again.

**Do this:**

- Run [Setup Code](../plugins/super-harness/play/uh/setup-code.md) on your machine. Sign in as yourself, never with a shared login.
- Type `/uh` once and get your machine to "ok".
- Let the lead start a fresh session for each mini. It writes the handoff and carries on.
- Take questions in one numbered list, each with a default. Answer by number. `LO` leaves one open, and that work can't close until it's settled. `DQ` drops it.
- Brainstorm in a side chat. Bring back the decision.

`/harness-status` shows the lock's mode and which agents have run. `/harness-off` lifts the lock. Never use it on a
client run: the fix goes back to the agent that wrote it.

**Check:** `scout` wrote the plan and says it's good. Is the step done?

<details><summary>Answer</summary>

No. `critic` has to pass it, and the step needs its row in the log.

</details>

More: [team setup and the command card](../plugins/super-harness/play/uh/team-setup.md),
[rules 38, 48, 49 and 51](../plugins/super-harness/play/rules.md).

## 6. Harness hygiene

When you're slammed, you stop tidying. The disk fills, old jobs keep running, and two skills end
up doing the same job. `/hygiene` is the cleanup.

It checks nine things: space, runs, files, memory, agents, skills, CRM, prompts and focus. Then it
splits what it finds:

- **Safe things, it just does.** Caches that rebuild themselves, for one.
- **Everything else goes on one numbered list for you.** Each line has a size or a count, a recommendation and a reason.

**Example:** it clears an old cache on its own. It also finds a big database backup. That one goes
on your list, because a backup is never on the safe list.

**Do this:**

- Run `/hygiene` on each machine you work on. Short on time? Name the parts: `/hygiene space runs`.
- Answer the list by number.
- Read what it says about the cause. If a job keeps leaving junk, fix the job, or you'll be back here next month.

**Check:** `/hygiene` finds a scheduled job that looks dead. Does it turn it off?

<details><summary>Answer</summary>

No. A schedule goes on your list, and you decide.

</details>

More: [the hygiene step](../plugins/super-harness/play/uh/hygiene.md),
[the skill](../plugins/super-harness/skills/hygiene/SKILL.md).

## 7. Efficient workflows: batching, PRs and merges

A PR (pull request) is the proposal to merge your branch into main. Each one costs a review, a
check and a merge, however small the change.

So batch. Features handed over together go on one branch, one commit each, with one PR at the end.

**Example:** a customer asks for a new filter, an export button and a clearer empty screen.
That's one branch, three commits, one PR and one Production build. If the export breaks, you can
undo that commit on its own.

**Do this:**

- Hand over related features together, in one message.
- Build one Preview, the test copy of the site, when a batch that touches a page is ready. Skip it for every commit before that. Once the repo is set up for it, a commit with `[preview]` in its message builds one.
- Put every database change in a migration file, in the same PR as the code that needs it. Never click it into the dashboard. Applying it to the live database is a gate.
- Open the running app before you merge, at desktop and phone width. "It builds" isn't a check.

**Don't batch** an urgent fix, or a change the client is waiting to see today. Those ship alone. Two
sessions changing the same database or shared code isn't a batch either. Do one, then the other.

Merging to main is normal work. It still waits for the checker to pass.

**Check:** You've got four small features on a branch and the live site goes down. Does the fix go
on that branch?

<details><summary>Answer</summary>

No. It gets its own branch and its own PR, right now.

</details>

More: [efficiency](../plugins/super-harness/play/efficiency.md),
[rules 44 and 45](../plugins/super-harness/play/rules.md).

## 8. From a Zoom call to live

1. **Give notice:** everyone hears that the call is being recorded, from the app's own announcement (Zoom's "Recording in progress") or from you at the start. Check your state's recording law. If someone objects, stop recording and write notes by hand.
2. **The call lands in your CRM,** however it arrives, and its notes and items are written. Nobody has to say yes out loud for that. Emailed one with no sign that people were told? File it, mark it "notice not confirmed", and ask the sender. If someone wasn't told, check [the recording rule](../plugins/super-harness/play/sh2/outbound-compliance.md) before you use it.
3. **The CRM breaks it into items.** The client's Mac mini opens a session for mh1 and mh2.
4. **It STOPs after mh2.** Your phone buzzes: a prototype link and numbered questions. If the firm owner hasn't written a line in `overrides.md` to join them, the scope STOP comes first, on its own.
5. **Look, fix, then type `4go`** in that session. It ships what you saw. Fixes get shown again first.

**Every item from a call you were on is approved to build,** unless you say to hold it, so say "hold
that" or "later" out loud on the call. Later items go on a concept epic and never stop the rest.
Any other call needs your yes first.

The STOP isn't asking whether to build those items. It's your look at everything about to ship, and
it keeps the agents honest. Gates, new scope, prices, dates and promises still need a
yes.

**Is your `4go` enough for the design?** Only when the firm owner wrote that in the run's
brief (the instructions the session opened with) or its `overrides.md`. Not sure? Ask the session to
show you the line. No line: paste in the client's yes, with their words, name and date.

**Example:** You tell Company A "I'll fix the late jobs list. Text reminders can wait until the new
year." Only the list gets designed. At the STOP you open the prototype and check it. The brief
says your `4go` is enough, so you answer "1 yes, 2 Fridays" and type `4go`.

**Do this:**

- File each call once, and let its session build.
- No mini yet? Open a session in the client's repo, paste in the call's items from your CRM and type `/sh1 mh1-mh2`.

**Check:** You said the export can wait. Does the rest?

<details><summary>Answer</summary>

No. Only the export waits.

</details>

More: [the comms loop](../plugins/super-harness/play/uh/comms-loop.md),
[recording consent](../plugins/super-harness/play/sh2/outbound-compliance.md),
[client minis](../plugins/super-harness/play/uh/client-mini.md).

## 9. True-ups: keeping the build intact

Requests come from your own designs, the customer's messages and Zoom calls. Some get lost.
`/trueup` finds them. It runs by itself near the end of SH1, or whenever you type it.

Agents build one list from:

- emails with the client's team
- designs made by the client and by your tools
- requests from calls, including the ones in your CRM
- the agreed scope, in-app feedback and chat

Connecting a mailbox needs its own yes. It's read-only, and the CRM keeps only email from people
already in it.

Then they check the list against the live app, signed in as the role that asked. Set up a test
account for each role first, and never use a customer's own login. A role with no sign-in comes
back as not checked.

They also list every open PR and unmerged branch. One that no request explains is orphaned. Each
gets a recommendation: finish, close or ask. The true-up never closes or deletes anything itself.

**Example:** the customer asked for a phone number on every invoice. The code got written, but the
PR never merged. Everyone remembers it as done. The true-up opens an invoice, sees no number, marks
it open and ties it to that PR.

**Do this:**

- Read the outstanding table first, then the orphans. Answer by number. Nothing gets built or closed until you say yes.
- Send small look-only fixes down the [short path](../plugins/super-harness/play/lanes.md): draw the change, then build it. The rest run `/sh1`. Anything outside the agreed scope needs its own yes first.
- Close mh4 within two weeks of going live. The true-up names why each ask was missed, and you approve the fix to the intake or handoff at the end of mh4. The client's next build can't start until it closes.
- After a change goes live, have the design updated to match the app, so the next build starts from what's real.

**Check:** The PR merged last week. Is the request done?

<details><summary>Answer</summary>

Not yet. It's done when someone sees it working in the live app.

</details>

More: [the true-up](../plugins/super-harness/play/uh/trueup.md),
[closing mh4](../plugins/super-harness/play/sh1/mh4.4-upskill.md),
[the as-built step](../plugins/super-harness/play/sh1/mh3.4c-as-built.md).

## The finish line

You're ready when you've done these for real, not when you've read them:

- [ ] `/uh` reads "ok" on your machine, signed in as you.
- [ ] One company is in your CRM with a phase and a dated next touch.
- [ ] You've read one build's verb list and found a missing verb, or confirmed there isn't one.
- [ ] You've taken one small look-only change live with `/4go` and seen it on the real site.
- [ ] You've run one `/sh1` to the design STOP, got the design yes from whoever owns it (on a client build, the client) and carried it through mh3.
- [ ] You've shipped one batch: one branch, one commit per feature, one PR.
- [ ] You've run `/hygiene` and answered its list by number.
- [ ] One call is in your CRM, with notice of recording given, and you've followed one of its items to live.
- [ ] You've run `/trueup` and can say why one request was missed, or show that none were.
- [ ] You've closed one mh4 within two weeks of going live.
