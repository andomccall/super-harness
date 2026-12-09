# SH4: the Retain and expand super harness

Loop: UH2 Scale ([index](../README.md)), with SH3.

SH4 keeps and grows the client after the first delivery is live: support, the monthly health
read, the renewal, the next build and referrals to the firm. It closes the loop back to
[UH0](../uh/README.md) for the next build. Index only. Shared rules:
[rules](../rules.md), [gates](../gates.md), [lanes](../lanes.md), [glossary](../glossary.md).
Money it relies on lives once, in [SH1 mh1.3b](../sh1/mh1.3-proposal.md) (mh1.3b2 the term,
mh1.3b6 support and next builds); SH4 never states a firm figure.

## Where SH4 starts

SH4 has no discovery add-on and no proposal of its own: it runs on the contract the client
already signed. Its first step, mh1.1, starts the day the run's first delivery is live:

- SH1 in the mode: the live date in `run.md` (SH1 mh3.4).
- SH2 without SH1: `sh2/delivered.md` (SH2 mh3.1).
- SH3 without SH1 or SH2: the first MIC page (SH3 mh2.2b).
- **SH4 alone:** a client with something live from an earlier run or from before this play, and a
  signed contract that carries a monthly tier and § 4b Support and renewal. A contract without them
  gets an amendment first (contract template § 8b, through SH1 mh1.3 and mh1.4); the client signing
  it is their yes to the mode. It runs UH0.0 to UH0.7 first like any mode ([rule 37](../rules.md); UH0.7
  has zero boards unless a new screen is drawn), or [UH0.8 Resume](../uh/uh0.8-resume.md) in their
  place when the client has no run file yet. A client with no contract starts a new run at
  UH0.0 for a build, never SH4.

## Run modes

- **In a combo:** declared at UH0.3. SH4 runs beside each harness's own mh4; it never replaces
  SH1 mh4.4, SH2 mh4 or SH3 mh4.
- **Where it lives:** `<run>/sh4/` (the client's repo `run/` when the client has a repo, else `docs/clients/<slug>/`).
  A step that runs more than once dates its output: `renewal-YYYY-MM-DD.md`, `stop-sh4-mh3.1-YYYY-MM-DD.md`.
- **Open items:** one place, `run.md` § Open questions.
- **Access:** every system SH4 reads is the client's, read through access the client granted at
  SH4 mh1.2; a system with no access granted is read by the client
  on a call, never by a login of the firm's.
- **Agents:** writers `scout` (handover, account map, support log, next build, edit diffs),
  `operator` (health, cadence, results, fail points, root cause), `marketer` (check-in, renewal,
  expansion, proof and referral), `build` (fixes). Checkers `critic`, `ledger` (numbers),
  `compliance` (anything public), `review` (code); never the writer. `build-hub` and `crm-setup`
  need the Artifact tool or a browser, so the main session calls them.

## Steps

| mh1 Handover (once) | mh2 Support (monthly, intake daily) | mh3 Renew and expand | mh4 Learn (quarterly) |
|---|---|---|---|
| [mh1.1 Handover](mh1.1-handover.md) | [mh2.1 Support log](mh2.1-support-log.md) | [mh3.1 Renewal](mh3.1-renewal.md) | [mh4.1 Results](mh4.1-results.md) |
| [mh1.2 Account map](mh1.2-account-map.md) | [mh2.2 Fixes](mh2.2-fixes.md) | [mh3.2 Expansion](mh3.2-expansion.md) | [mh4.2 Fail points](mh4.2-fail-points.md) |
| [mh1.3 Health baseline](mh1.3-health-baseline.md) | [mh2.3 Health read](mh2.3-health-read.md) | [mh3.3 Proof and referral](mh3.3-proof-referral.md) | [mh4.3 Root cause](mh4.3-root-cause.md) |
| [mh1.4 Cadence](mh1.4-cadence.md) | [mh2.4 Check-in](mh2.4-check-in.md) | [mh3.4 Next build](mh3.4-next-build.md) | [mh4.4 Edits](mh4.4-edits.md) |
| | | | [Scoreboard](scoreboard.md) |

mh2.1 runs each business day on the support channel and mh2.2 the day a bug is typed; mh2.3 and
mh2.4 run monthly. mh3.1 fires 60 days before each term end, or at once when that date has
passed. mh3.2 to mh3.4 run when mh2 or mh3.1 turns up a next build. mh4 runs every quarter from
the live date and once more after each renewal. The trigger table is mh1.4's.

## The loop back to UH0

[mh3.4](mh3.4-next-build.md) is where SH4 hands back. On the builder's yes it opens a new run
on the same CRM record at [UH0.0](../uh/uh0.0-profile.md): the profile refreshes, UH0.2 sets the
new objective, UH0.3 the new mode, and discovery runs only the new harness's add-on
([rule 37](../rules.md)). A build waits on the last SH1 mh4.4 closing ([rule 28](../rules.md)).
When the long term line's date falls inside the next term, mh3.1 queues a UH0.2 refresh.

## STOPs

| Step | Whose | The one thing they do |
|---|---|---|
| mh1.1 | the builder | sets the support terms the contract leaves open |
| mh3.1d | the builder | renews as is, or proposes a tier change |
| mh3.1f (tier change only) | the client | signs the written amendment |
| mh3.3 | the client | approves anything public about them, word for word |
| mh3.4 | the builder | opens the next run at UH0.0 |
| mh4.4d | the client | signs any change to their support terms, as a written amendment |
| mh4.4e | the builder | approves edits to `health.md`, the company mod and the play |

Every STOP ships a [recap](../uh/stop-recap.md); a skip takes an [override](../uh/overrides.md)
line. A client STOP packet reaches the client only on the firm owner's send.

## SH4's gates

Everything sent to the client (handover, replies, check-in, renewal, amendment, asks) goes on
the firm owner's send. Starting a routine is the builder's yes. Invoices and payments follow the contract
and are never sent or moved by an agent. Fixes follow SH1's gates ([../gates.md](../gates.md)).
