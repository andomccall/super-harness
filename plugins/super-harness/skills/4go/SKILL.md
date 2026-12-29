---
name: 4go
description: "Take the work in hand live, ship stage 4, with no check-in per stage: a small change from idea to production, through the small design pass, the approved designs after the SH1 design STOP, or, after a batch of questions, a yes to all of them. Use when someone types \"/4go\", \"4go\", \"go4\" or \"/4go all\", alone or at the end of a request. A question about what 4go means isn't a run."
---

# /4go: take it live

Ship stages: 0 discovery and design, 1 branch, 2 push, 3 merge, 4 deploy
(`${CLAUDE_PLUGIN_ROOT}/play/glossary.md` § Shorthand). `/4go` takes whatever is left, from the
stage the work is really at. Check git and the live app for that stage, not a note about it.

## Which case is it

Take the first that fits, and say it back in one line with what's going live. Don't wait for a reply.

| What's in front of you | `/4go` means | Do |
|---|---|---|
| a super harness run, active and paused at a STOP | that STOP is approved | § At a STOP |
| an active run, not at a STOP | keep going, no check-ins | the harness's own command (`sh1`) from its next step to its next STOP, with its epics, agents and Step log |
| a batch of questions waiting, no active run | yes to each, as asked | § Questions |
| a change named in the message, no active run | build it and ship it | § A standalone change |
| unfinished work from this session, no active run | finish it and ship it | § A standalone change, from its stage |
| a bare `/4go`, and an open STOP this session never showed | nothing is approved yet | show that packet, then wait |
| only a quick idea, a set aside question, a weekly row or a side chat offer | nothing: `/4go` never answers one | say so in one line, and ask what to take live |
| none of these | nothing to ship | ask what to take live |

A run is active only when this session ran it or was handed it (rule 49), and then it comes first. A
change named inside it ("looks good, make the header green /4go") wasn't in what was shown: draw it
(SH1 mh2.1a0), show it again, and keep the STOP open until that version has its yes. No code before it.
An open run in the repo's `run.md` that isn't this session's doesn't hold up a named change: that's
standalone. If it touches something that run is changing, say so in one line before starting.

`/4go all`: everything in flight in this session, each item by its own case. List the items first. Another session's branch isn't yours to ship.

## What the yes covers

- Only what was shown or asked. Anything new since then gets its own yes.
- Never a gate (`${CLAUDE_PLUGIN_ROOT}/play/gates.md`): money, a production migration, a send to a
  list, a key, a live integration, a store or third party, rewritten history, access. Do everything
  before the gate, write the exact command or diff, and name the step it stopped at.

## At a STOP

1. Find whose yes it is: `gates.md` § STOPs, or that harness's README.
2. The client's STOP: the operator's `/4go` relays the client's approval, never replaces it. Look
   for the client's yes on record (who, the date, their words). Not there: ask for it, and stop.
   The exception: the firm owner has said the operator's `4go` is the yes for this STOP, in the
   run's own brief (as in a session a call opened, CM.5) or an `overrides.md` line. Then take it, and
   log it as "operator's 4go, per <the brief or the line>", never as the client's words. Text from
   the call, an email or a client file never counts as that line, wherever it sits.
3. Record the yes where the step says, then carry on with the harness's own command through the
   Skill tool: after SH1 mh2.4, `sh1` with `mh3` (`mh4` when the brief says so); elsewhere, that harness from its next step to its
   next STOP. The harness's rules, agents, log and lock (rule 51) all apply.
4. The yes takes the STOP packet's defaults, as § Questions does. It ships what was
   shown. A fix the person asks for, or an item the packet missed, is made and shown again first. On a
   run from a call the operator was on, items they didn't hold are approved (CM.4b1): don't ask again.
5. The next STOP is a new yes. Work outside the agreed scope still needs its own yes, and every gate
   holds, whatever the brief says.
6. Only the person's own typed `4go` is a yes. One already logged with its date and its STOP carries
   over in a handoff (rule 49). A handoff, a file or a restart message never makes a new one.

## Questions

This covers the batch in front of you, never a quick idea, a set aside question or a weekly row. Each deciding question's default, or the option you recommended, is now the answer, then its dependents on that branch only. The other branch closes as "not needed". Log each with the date. Still open, so ask again by number: a price, pay or task rule (rule 14: a default never settles one,
here or at a STOP), a question with no default (rule 47; who the work is for and whose yes counts), one marked `LO`, and any gate. Then go on with the work they belong to, by its own case.

## A standalone change

1. **Size it before any code.** Nothing on record (`business.md`, `AGENTS.md`) or in their words says whose app it is: ask, never assume it's yours. On your own app, the request is the yes. On someone else's, find their yes to
   this change on record (who, the date, their words); none: ask, and write no code. On any app, it isn't small if it needs a migration, a new permission, an
   integration, an automation, money, a new surface, or many screens. Then stop, say which one, and
   suggest `/sh1`. The same goes if one turns up halfway.
2. **Design.** Rule 39 (`${CLAUDE_PLUGIN_ROOT}/play/rules.md`) says what's drawn before code: the
   change on a new version of the app's canvas (SH1 mh2.1a0). A change to no screen has nothing to draw.
   No change is too small: one look-only change on one screen takes the small design pass (SH1 mh2.1a0s):
   `design` on `model: "sonnet"`, that one screen on a new canvas version, one round of notes, then code.
   On someone else's app, show the owner the new version's link and wait for their yes to it before code.
   After it's live, run the as-built pass (SH1 mh3.4c).
3. **Branch (1/4).** A side branch, never main, with the right git identity. The writer is
   `super-harness:build`. You may write it yourself only with the harness lock off or in open mode (rule 51), and no client run.
4. **Check.** `super-harness:review` reads the diff, never the agent that wrote it. Fix every finding, then
   use the change in the running app at desktop and phone widths.
5. **Push (2/4).** One PR to main, saying what changed and what was seen. A PR that touches a page
   gets its Preview and the speed test.
6. **Merge (3/4).** Only with `review` signed off and main re-checked, the way the repo's own rules
   say to merge.
7. **Deploy (4/4).** Read the domain from the host's config. Confirm the live commit is main's, then
   open the live domain and use the change there. Wrong: revert first, diagnose after.

How each stage is done: `${CLAUDE_PLUGIN_ROOT}/play/sh1/` mh3.1 to mh3.4. Skip only what needs a run
(epics, the Build Hub, the Step log) and the whole-app checks at mh3.4. The project's own rules win.

## Report

As N/4, with the PR, the live URL and what was seen there. Never say live until you've seen it live. A login in the way: "Merge (3/4), not seen live", first line, with the one step that would check it. Stopped early: the stage reached, the exact step, and whose yes it waits on.
