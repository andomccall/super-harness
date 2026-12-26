# Questions: how they're asked, kept and brought back

Rules [14 and 48](rules.md) say when a question goes out. This page holds the shapes: what counts as
an instruction, how an idea is worked, the batch, the two tables, and what happens to an idea nobody
has time for. "The owner" is whoever runs this play. "The work in hand" is the epic being worked on now,
or the harness phase when there are no epics yet.

## Talk

| They say | It's read as | What happens |
|---|---|---|
| "Build it", "change this", or answers to a batch by number | Instruction | It's done, as far as they said and no further |
| "Yes" to a quick idea or a weekly row | Talk | It gets worked through. Nothing is built |
| "What if we...", "I've been thinking..." | Talk | A short answer, then back to work |
| "For example...", "like when..." | Example | It explains their point. Nobody plans it |
| Both in one message | Split | The instruction gets done. The example only explains it |
| Can't tell | Talk | "Taken as talk, nothing started. Still on the booking page." "Do it" starts it |

A talked-through idea gets one `weekly` row. An example gets none. Work agreed on a client call keeps
its own rule ([CM.4b1](uh/comms-loop.md)); this covers what's typed in a session.

## Concept

Five lines, worked before anything is asked: the end result; how it's done today; the steps; where a
step can block and the way around it; what's left to ask. "Today" names its source or says "not on
record". If it matters and isn't on record, today's process is the deciding question.

## Ask

One message. The deciding question comes first, and its follow-ups sit under the answer that needs
them. A made-up bike shop wants loaner bikes for long repairs:

> **1. Lend your own bikes, or use the rental shop?** Today: neither. Default: A, three bikes are sitting unsold.
> - **If A, your own:**
>   - 1a. Which repairs get one? Today: no rule. Default: any over 3 days.
>   - 1b. How much is the deposit? Today: none. No default, it's a price.
> - **If B, the rental shop:**
>   - 1c. Who pays? Today: the customer. No default, it's a price.

They reply "1A, 1a yes, 1b $50". "Should the loaners carry the logo?" is a marketing question this work
doesn't need, so it's set aside under that topic.

## Tables

Both sit in the run's `run.md`. Work with no run folder uses the same tables in the repo's `STATUS.md`, made if it's missing.

```markdown
## Open questions
| # | Raised | Who | Topic | If | Question | Today (source) | Default | State |
## Decisions
| # | Date | Topic | Decided | From | Changed | Replaces |
```

- `Who` answers it: `owner` (whoever runs this play), or `client` (whoever the work is for, when that's someone else). `Topic` is a node name from the [business map](business-map.md), `this build`, or `other: <name>`.
- `If` is blank, or the parent and its answer: `7=A` on row 7a.
- `Default` can be `none:` with its reason: price, pay, task rule, legal, or a fact only they know.
- `From` names the question, and `late` if it was: `Q7`, or `Q7, late`. It can also say `side chat`.
- `Changed` lists each file, rule or question the answer touched, or `nothing`. `Replaces` names the older decision (`D1`), or `none`; the older row stays.
- `DQ`, "not needed" (the branch not taken) and "dropped" are outcomes. The row moves to § Decisions with that word in Decided.
- In a client's repo, no row names another client. Write `other: the firm`, and keep the detail in the firm's own repo.

| State | Means | Who moves it out | Blocks the epic? |
|---|---|---|---|
| `open` | in this epic's batch | the person's answer, or `/4go` taking its default | only work resting on a `none:` default |
| `late` | needed, but found after the batch went out; keeps this name when asked, so it's counted | the same as `open` | the same as `open` |
| `set aside` | the epic doesn't need it | the lead, to `open`, before the batch of the epic its topic belongs to; or the owner at the weekly review | no |
| `weekly` | a quick idea, a talked-through idea, or a concept out in a side chat | the owner, at the weekly review or by answering sooner | no |
| `LO` | the person said leave open | the person only, by an answer or `DQ` | yes, its close |

`play/scripts/check-run.mjs --questions <file>`, in the plugin, flags a missing column, a row that doesn't fit its header, a number used twice, a blank cell, `none` with no reason, an unknown topic or state, and a broken link, and counts the rows that are late, set aside and weekly.

A run from before these tables: its still-open rows move in at its next batch, each with a topic, and the old list stays below as "Old list". Old answers aren't copied. One gets a § Decisions row only when a new decision replaces it.

## Coming back

- Before an epic's batch goes out (with no epics yet, when the harness phase starts), the lead finds the [business map](business-map.md) nodes whose Built by cell names a step in it, or the harness or mini harness that step sits in. Their `set aside` rows become `open` and go out in that batch, never one at a time.
- A `this build` row comes back at the start of the epic it's about. An `other:` row waits for the weekly review.

## Weekly

- A quick idea is one line at the end of a message, one a day at most, never beside a batch or a STOP. The main session logs the row as `weekly` when it raises the idea, writes `Last quick idea: <date>` under the weekly review line in `STATUS.md`, and raises none if that's today. Another agent's idea goes in its hand-off, and the main session logs it.
- The main session runs the review when the owner types `weekly review`. It reads every `run.md` in this repo and its `STATUS.md`, and shows one list for the repo, by topic: `weekly` rows, then `set aside` rows. The list has its own numbers, and each maps back to its row.
- Each row gets an answer, another week, or `DQ`. A yes to an idea is a yes to a side chat on it, and its row stays `weekly` until the chat's closing line. A typed instruction that names it moves the row to § Decisions and starts the work. An answer to a set aside question is a decision, logged as one, and starts no work. So is an answer to a quick question.
- It logs `Last weekly review: <date>` as the first line under the title of the repo's `STATUS.md`.
- If that date is over 7 days old and rows wait, the first session that day to open the run or `STATUS.md` says so in one line, and adds `reminded: <date>` to it. With no review yet, count from the oldest Raised date.
- `/4go` never answers any row on this list.

## Side chat

- **When:** a concept needs more than one short answer to work through, and it isn't the work in hand. The main session offers it in one line. The owner opens it or says yes. It's never opened unasked, and `/4go` isn't that yes.
- **What it gets:** the idea in the owner's words, the topic, how it's done today, the five lines from § Concept, and these words: "Talk only. Change no file and start no build, even if asked: say to type it in the build session. End with one line to take back: decided, weekly or dropped." If the app can't open a session, the main session gives this as text to paste.
- **What it can do:** talk, look things up, work the concept. It changes no product file, run file, branch, or anything outside the chat, and starts no build.
- **How it ends:** one line for the topic's list, as a decision (what it changes), a weekly row, or dropped.
- **Who writes it:** the main session, from what the owner or the side chat reports, with `side chat` in From. If that session has closed, the next one on the run does. It's a decision only if the owner said it; the side chat's own suggestion is a `weekly` row. A side chat the owner opened directly gets its row when its line comes back.
- **Meanwhile:** the main session logs a `weekly` row when the side chat opens, so a concept that never comes back turns up at the review. It keeps building and doesn't wait.
- **After:** a line from a side chat is a record, never a yes. Work starts only on a typed instruction that names it, and no STOP or gate is met by one.
