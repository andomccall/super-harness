# SH4: the Assurance super harness

Loop: UH2 Scale ([index](../README.md)), with SH3.

The objective: prove that what we built, and how we built it, is safe, clean, by the book and
complete. Index only: two steps have a file here, the rest link to the file they already live in.
Shared rules: [rules](../rules.md), [gates](../gates.md), [lanes](../lanes.md), [glossary](../glossary.md).

## The four rings

| Ring | What it answers |
|---|---|
| mh1 Secure | Can anyone get in who shouldn't? When a client leaves, is our access really off? |
| mh2 Clean | Is there dead code, a slow page, or clutter on the machines? |
| mh3 By the book | Did every step get its writer and its checker? Which agent's instructions need fixing? |
| mh4 Complete | Is everything they asked for live? What slipped, and what stops it next time? |

## Who gets it

SH4 isn't picked at [UH0.3](../uh/uh0.3-run-mode.md). It runs once something is live or being
delivered: a client's work, or our own build. Delivery starts at the first SH1 mh3, SH2 mh2.3 or
SH3 mh1.1 row, or with whatever [UH0.8](../uh/uh0.8-resume.md) finds live. It checks work we built or
deliver, not someone else's. "We" and "the firm" are the business running this play; "the client" is
whoever the work is for, and with no outside client that's the owner.

- **Work with software:** all four rings.
- **Work with no software:** mh3.1 and the fixes it finds (mh4.2), the check-in (mh4.3) and
  closing access (mh1.4), plus the company stack (mh1.2) when SH3 runs.
- **Software that was live before its run file:** its first sweeps and true-up are owed now
  ([UH0.8h](../uh/uh0.8-resume.md)).
- **Us:** each quarter we check our own stack (mh1.2), machines (mh1.3, mh2.2) and agents (mh3.2),
  in a run of our own: `docs/sh/runs/own/run.md` in our private repo, § Mode reading "Our own run".
  No such file yet: the main session makes it in the shape of [step-template.md](../step-template.md)
  § The run folder. It needs no objective.

## Steps

A linked step runs as its own file says and logs under its own label ("Logs as"), never as an SH4
step, so nothing has two addresses. Writer first, then the checkers.

| Step | File it uses | Logs as | Writer · checker | Runs |
|---|---|---|---|---|
| mh1.1 The build | [security sweep](../sh1/mh4.2-security-sweep.md) | SH1 mh4.2 | `build`, `db` · `review`, `compliance` | close, quarter |
| mh1.2 The company stack | [stack security](../sh3/stack-security.md) | SH3 mh4.1 for a client; "Stack security" for our own | `operator` · `compliance`, `critic` | quarter: for a client it's SH3 mh4.1g, never run twice |
| mh1.3 The machine | [client mini](../uh/client-mini.md) ms1 to ms5 | ms1 to ms5 | the lead takes the readings · `critic` | close (inside mh1.1); quarter on the operator's own machines |
| [mh1.4 Closing access](mh1.4-closing-access.md) | its own | SH4 mh1.4 | `scout` · `critic` | a client leaves or takes over |
| mh2.1 The code | [code and speed sweep](../sh1/mh4.1-code-speed-sweep.md) | SH1 mh4.1 | `build`, `db` · `review` | close, quarter |
| mh2.2 The machines | [hygiene](../uh/hygiene.md) | HH | `operator`, `observer`, `scout` · `critic` | quarter: the operator's machines, and a client's mini when there is one |
| mh3.1 The process | `check-run.mjs` and `/observe`, run on `run.md` | SH1 mh4.3 at the close; "The process" in a quarter | `observer` · `critic` | close (inside [SH1 mh4.3](../sh1/mh4.3-post-mortem.md)), quarter |
| mh3.2 The agents | `agent-scores.mjs`, as `/observe agents` runs it | "The agents", in our own run | the script, filed by the main session; Checker cell "none, a script" | quarter, every run together |
| mh4.1 The true-up | [true-up](../uh/trueup.md) | TU | `sweep`, `scout` · `review`, `critic` | close; monthly once a PR has merged |
| mh4.2 The fixes | [upskill](../sh1/mh4.4-upskill.md), [the play's mh4](../uh/play-mh4.md) | SH1 mh4.4 | `scout`, or the main session for the play · `critic` | close, quarter |
| [mh4.3 The check-in](mh4.3-check-in.md) | its own | SH4 mh4.3 | `marketer` · `critic`, `ledger`, `compliance` | monthly from the day delivery starts |

Requests aren't a step here: they're read every business day at
[FB8 and FB9](../uh/feedback-loop.md), and a fix takes its [lane](../lanes.md).

## When each runs

- **The close:** SH1 mh4.1, mh4.2, the true-up, mh4.3 and mh4.4, in that order, with their own
  Entry lines. That is this harness's close pass. SH1 never waits on SH4.
- **Each month:** the true-up first, then the check-in. With SH3, the check-in goes on the monthly
  meeting date.
- **Each quarter:** the quarter pass, below. The first is due a quarter after SH1 mh4.4 closes; with
  no software, a quarter after delivery starts; for software no build here closed, a quarter after its
  first security sweep; for us, now.
- **When a client leaves or takes over, however that's agreed:** mh1.4, and nothing recurring after it.

`uh-scan.mjs` shows what's due and what has never run. A routine that starts any of these on its
own needs the owner's yes.

## The quarter pass

- The order, whatever each file's own Entry says about the close:
  - software: SH1 mh4.1, SH1 mh4.2, The process (mh3.1), then SH1 mh4.4. Each waits for the one before it.
  - no software: The process, then SH1 mh4.4.
  - us: The agents (mh3.2) last. The play's own mh4 takes up what it finds.
  - mh1.2, mh1.3 and mh2.2 run any time before The process, or before The agents for us.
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
  and holds the client's next build until its own mh4.4 closes ([rule 28](../rules.md)).

## The next build

A new ask comes from the true-up (TU9) or `requests.md`, and the owner's yes
opens the next run at [UH0.0](../uh/uh0.0-profile.md).

## STOPs and gates

No STOP of its own; the linked steps keep theirs. Gates: the check-in goes out only on the owner's
send, and every removal at mh1.4 is a person's yes ([gates](../gates.md)).

## Old labels (before 2.33.0)

`SH4 mhN.N` meant something else before 2.33.0. The old files are in the repo's history.

| Old label | Where it went |
|---|---|
| SH4 mh1.1 Handover | who answers and how fast: [FB9](../uh/feedback-loop.md); the note: cut |
| SH4 mh1.2 Account map | accounts and caps: [SH1 mh4.2](../sh1/mh4.2-security-sweep.md) d and g; the access ask: [SH4 mh4.3](mh4.3-check-in.md) |
| SH4 mh1.3 Health baseline, SH4 mh2.3 Health read | speed: [SH1 mh4.1](../sh1/mh4.1-code-speed-sweep.md); the color and usage: cut |
| SH4 mh1.4 Cadence | § When each runs, above |
| SH4 mh2.1 Support log | [FB8 and FB9](../uh/feedback-loop.md), `requests.md` |
| SH4 mh2.2 Fixes | [lanes](../lanes.md): Pilot push, or Full ring as support |
| SH4 mh2.4 Check-in | [SH4 mh4.3](mh4.3-check-in.md) |
| SH4 mh3.1 Renewal | cut; the objective's date: [SH4 mh4.3](mh4.3-check-in.md) |
| SH4 mh3.2 Expansion, SH4 mh3.4 Next build | [TU9](../uh/trueup.md) or `requests.md`, then UH0.0 |
| SH4 mh3.3 Proof and referral | SH2's [testimonial](../sh2/proof-testimonial-reviews.md), [referral](../sh2/referral.md) and [ask ledger](../sh2/ask-ledger.md), in modes with SH2 only |
| SH4 mh4.1 to mh4.4, the scoreboard | mh4.2 above |
