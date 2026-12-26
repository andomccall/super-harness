# SH4: the Assurance super harness

Loop: UH2 Scale ([index](../README.md)), with SH3.

The objective: check that what we built was delivered in full, is safe, and was done by our own
process on a tidy setup. Index only: two steps have a file here, the rest link to the file they
already live in. Shared rules: [rules](../rules.md), [gates](../gates.md), [lanes](../lanes.md), [glossary](../glossary.md).

## At a glance

| Name | The question | What it checks | Command |
|---|---|---|---|
| **mh1 True-up** | Did we deliver everything they asked for? | every ask against the live app, unfinished code, what slipped, the monthly check-in | all of it: `/sh4 mh1`; without the check-in: `/trueup` |
| **mh2 Security** | Can anyone get in who shouldn't? | the app, the company's accounts, the computer, our access when a client leaves | `/sh4 mh2`; when a client leaves: `/sh4 mh2.4` |
| **mh3 Hygiene** | Is the setup clear, lean and in use? | agent roles, skills, tools and jobs, the code, the machines | all of it: `/sh4 mh3`; without the code: `/hygiene` |
| **mh4 Process adherence** | Did we follow our own process? | each step's writer and checker, whose instructions to fix, the fixes | all of it: `/sh4 mh4`; only the process: `/observe` |

The number is the name, not the running order: that's § When each runs. mh3 checks the setup; mh4
checks what happened in the runs.

## Who gets it

SH4 isn't picked at [UH0.3](../uh/uh0.3-run-mode.md). It runs once something is live or being
delivered: a client's work, or our own build. Delivery starts at the first SH1 mh3, SH2 mh2.3 or
SH3 mh1.1 row, or with whatever [UH0.8](../uh/uh0.8-resume.md) finds live. It checks work we built or
deliver, not someone else's. "We" and "the firm" are the business running this play; "the client" is
whoever the work is for, and with no outside client that's the owner.

- **Work with software:** all four.
- **Work with no software:** the process and the fixes it finds (mh4.1, mh4.3), the check-in (mh1.5) and
  closing access (mh2.4), plus the company's accounts and tools (mh2.2) when SH3 runs.
- **Software that was live before its run file:** its first sweeps and true-up are owed now
  ([UH0.8h](../uh/uh0.8-resume.md)).
- **Us:** each quarter we check our own accounts and computers (mh2.2, mh2.3), setup (mh3) and agents (mh4.2),
  in a run of our own: `docs/sh/runs/own/run.md` in our private repo, § Mode reading "Our own run".
  No such file yet: the main session makes it in the shape of [step-template.md](../step-template.md)
  § The run folder. It needs no objective.

## Steps in full

A linked step runs as its own file says and logs under its own label ("Logs as"), never as an SH4
step, so nothing has two addresses. Writer first, then the checkers.

### mh1 True-up

One `/trueup` run covers mh1.1 to mh1.4 and logs one TU row. Its file: [true-up](../uh/trueup.md).

| Step | Checks | Command | Logs as | Writer · checker | Runs |
|---|---|---|---|---|---|
| mh1.1 What they asked for | every ask in email, calls, designs, feedback and the agreed scope | `/trueup` (TU1 to TU3) | TU | `sweep`, `scout` · `review`, `critic` | close; monthly once a PR has merged |
| mh1.2 What's live | each ask tried in the running app: done, partial or missing | `/trueup` (TU4, TU5, TU8) | TU | the same | the same |
| mh1.3 Unfinished code | open PRs and branches nobody finished; asks still open are checked again | `/trueup open` (TU2f) | TU; run on its own, `TU open` | the same | the same |
| mh1.4 What slipped | why an ask was missed, and what stops the next one | `/trueup` (TU6) | TU | the same | the same |
| [mh1.5 The check-in](mh1.5-check-in.md) | the monthly progress and deliverables note; the owner sends it | `/sh4 mh1.5` | SH4 mh1.5 | `marketer` · `critic`, `ledger`, `compliance` | monthly from the day delivery starts |

### mh2 Security

| Step | Checks | Command | Logs as | Writer · checker | Runs |
|---|---|---|---|---|---|
| mh2.1 The app | the [security sweep](../sh1/mh4.2-security-sweep.md), 39 items: keys, permissions, data access, spend caps, regulated data, backups, logins, the site, the code, AI, the incident plan | `/sh4 mh2.1` | SH1 mh4.2 | `build`, `db` · `review`, `compliance` | close, quarter |
| mh2.2 The company's accounts and tools | [stack security](../sh3/stack-security.md) | `/sh4 mh2.2` | SH3 mh4.1 for a client; "Stack security" for our own | `operator` · `compliance`, `critic` | quarter: for a client it's SH3 mh4.1g, never run twice |
| mh2.3 The computer the work runs on | [client mini](../uh/client-mini.md) ms1 to ms5 | `/sh4 mh2.3` | ms1 to ms5 | the lead takes the readings · `critic` | close (inside mh2.1); quarter on the operator's own machines |
| [mh2.4 Closing access](mh2.4-closing-access.md) | every way we still get in is off | `/sh4 mh2.4` | SH4 mh2.4 | `scout` · `critic` | a client leaves or takes over |

### mh3 Hygiene

One `/hygiene` run a quarter, all nine modules as they are, covers mh3.1, mh3.2, mh3.3 and mh3.5 and logs
one HH row: never run it once per step. Its file: [hygiene](../uh/hygiene.md); the checks live in its modules.

| Step | Checks | Command | Logs as | Writer · checker | Runs |
|---|---|---|---|---|---|
| mh3.1 Agent roles | every agent has one role, is a writer or a checker, and owns named paths | `/hygiene agents` ([module](../../skills/hygiene/modules/agents.md)) | HH | `observer` · `critic` | quarter: the operator's machines, and a client's mini when there is one |
| mh3.2 Skills | every skill does one job, is used, and is under 100 lines | `/hygiene skills` ([module](../../skills/hygiene/modules/skills.md)) | HH | `observer` · `critic` | the same |
| mh3.3 Tools and jobs | every agent has the tools its step needs and no others; every scheduled job and tool names the step it serves | `/hygiene agents runs` ([check 11](../../skills/hygiene/modules/agents.md), [runs](../../skills/hygiene/modules/runs.md)) | HH | `observer`, `operator` · `critic` | the same |
| mh3.4 The code | dead code and slow pages: the [code and speed sweep](../sh1/mh4.1-code-speed-sweep.md) | `/sh1 mh4.1` | SH1 mh4.1 | `build`, `db` · `review` | close, quarter |
| mh3.5 The machines | space, files, memory, client asks, prompts, focus | `/hygiene` | HH | `operator`, `observer`, `scout` · `critic` | as mh3.1 |

### mh4 Process adherence

| Step | Checks | Command | Logs as | Writer · checker | Runs |
|---|---|---|---|---|---|
| mh4.1 The process | every step got its writer, its skills and its checker: `check-run.mjs` and `/observe` on `run.md` | `/observe` | SH1 mh4.3 at the close; "The process" in a quarter | `observer` · `critic` | close (inside [SH1 mh4.3](../sh1/mh4.3-post-mortem.md)), quarter |
| mh4.2 The agents | whose instructions to fix next: `agent-scores.mjs` | `/observe agents` | "The agents", in our own run | the script, filed by the main session; Checker cell "none, a script" | quarter, every run together |
| mh4.3 The fixes | what we found becomes an edit: [upskill](../sh1/mh4.4-upskill.md), [the play's mh4](../uh/play-mh4.md) | `/sh4 mh4.3` | SH1 mh4.4 | `scout`, or the main session for the play · `critic` | close, quarter |

Requests aren't a step here: they're read every business day at
[FB8 and FB9](../uh/feedback-loop.md), and a fix takes its [lane](../lanes.md).

## When each runs

- **The close:** SH1 mh4.1, SH1 mh4.2, the true-up, SH1 mh4.3 and SH1 mh4.4, in that order, with their own
  Entry lines. That is this harness's close pass. SH1 never waits on SH4.
- **Each month:** the true-up first, then the check-in. With SH3, the check-in goes on the monthly
  meeting date.
- **Each quarter:** the quarter pass, below. The first is due a quarter after SH1 mh4.4 closes; with
  no software, a quarter after delivery starts; for software no build here closed, a quarter after its
  first security sweep; for us, now.
- **When a client leaves or takes over, however that's agreed:** mh2.4, and nothing recurring after it.

`uh-scan.mjs` shows what's due and what has never run. A routine that starts any of these on its
own needs the owner's yes.

## The quarter pass

- The order, whatever each file's own Entry says about the close:
  - software: SH1 mh4.1, SH1 mh4.2, The process (mh4.1), then SH1 mh4.4. Each waits for the one before it.
  - no software: The process, then SH1 mh4.4.
  - us: The agents (mh4.2) last. The play's own mh4 takes up what it finds.
  - mh2.2, mh2.3 and the one `/hygiene` run go any time before The process, or before The agents for us.
- The process: `observer` runs `check-run.mjs` and `/observe` on `run.md` for the quarter's rows and
  writes `process.md`: each miss, repeat and leak, with its date and source. `critic` checks it.
- Its files go in `<run>/sh4/quarters/YYYY-QN/`: `sweep.md`, `security.md`, `process.md` and
  `upskill.md`. A closed build stays closed: the close's own files aren't touched, except `incident-plan.md`,
  which is kept current.
- Every row it logs, a Pilot push fix included, has "quarter YYYY-QN" in its Step cell, and a
  monthly row has "month YYYY-MM": `SH1 mh4.2 Security sweep, quarter 2027-Q1`,
  `The process, quarter 2027-Q1`, `Stack security, quarter 2027-Q1`, `TU The true-up, month 2027-02`.
  A later fail then never reopens a closed step.
- The quarter is done when its last step passes: SH1 mh4.4, or The agents for us. A step that
  fails stays open until its own row passes.
- SH1 mh4.4 runs as its § In a quarter says.
- A fix it finds takes its [lane](../lanes.md). One that needs a migration is Full ring as support,
  and holds the client's next build until its own SH1 mh4.4 closes ([rule 28](../rules.md)).

## The next build

A new ask comes from the true-up (TU9) or `requests.md`, and the owner's yes
opens the next run at [UH0.0](../uh/uh0.0-profile.md).

## STOPs and gates

No STOP of its own; the linked steps keep theirs. Gates: the check-in goes out only on the owner's
send, and every removal at mh2.4 is a person's yes ([gates](../gates.md)).

## Old labels (before 2.33.0)

`SH4 mhN.N` meant something else before 2.33.0. The old files are in the repo's history.

| Old label | Where it went |
|---|---|
| SH4 mh1.1 Handover | who answers and how fast: [FB9](../uh/feedback-loop.md); the note: cut |
| SH4 mh1.2 Account map | accounts and caps: [SH1 mh4.2](../sh1/mh4.2-security-sweep.md) d and g; the access ask: [SH4 mh1.5](mh1.5-check-in.md) |
| SH4 mh1.3 Health baseline, SH4 mh2.3 Health read | speed: [SH1 mh4.1](../sh1/mh4.1-code-speed-sweep.md); the color and usage: cut |
| SH4 mh1.4 Cadence | § When each runs, above |
| SH4 mh2.1 Support log | [FB8 and FB9](../uh/feedback-loop.md), `requests.md` |
| SH4 mh2.2 Fixes | [lanes](../lanes.md): Pilot push, or Full ring as support |
| SH4 mh2.4 Check-in | [SH4 mh1.5](mh1.5-check-in.md) |
| SH4 mh3.1 Renewal | cut; the objective's date: [SH4 mh1.5](mh1.5-check-in.md) |
| SH4 mh3.2 Expansion, SH4 mh3.4 Next build | [TU9](../uh/trueup.md) or `requests.md`, then UH0.0 |
| SH4 mh3.3 Proof and referral | SH2's [testimonial](../sh2/proof-testimonial-reviews.md), [referral](../sh2/referral.md) and [ask ledger](../sh2/ask-ledger.md), in modes with SH2 only |
| SH4 mh4.1 to mh4.4, the scoreboard | mh4.3 above |
