# Super Harness plugin

The Super Harness play for Claude Code: 13 agents, 25 skills, the Hygiene panel and the step files from UH0.0
Profile to SH1 mh4.4 Upskill, plus SH2 (sales), SH3 (team and scale) and SH4 (retain and expand).

## Install

In Claude Code, paste these two lines one at a time:

```
/plugin marketplace add andomccall/super-harness
```

```
/plugin install super-harness@super-harness
```

From a terminal: `claude plugin marketplace add andomccall/super-harness`, then
`claude plugin install super-harness@super-harness`.

Then open an empty
project folder and run `/kickoff`: it writes `CLAUDE.md` (which loads `AGENTS.md`) with the
agents, skills, step order, STOPs, gates and run folder layout.

## What's inside
- `plugins/super-harness/agents/`: scout, design, marketer, operator, goals, build, db, review, critic, ledger, compliance, observer, sweep
- `plugins/super-harness/skills/`: crm-setup, objective, discovery, directions, verb-sweep, deck, recap, build-hub,
  speed-test, funnel-sheet, omi-score, observe, critic, kickoff, uh, hygiene, trueup, sh-propose, sh-sync,
  sh1, sh2, sh3, sh4, 4go, team
- `plugins/super-harness/hooks/`: the Hygiene panel (`/hygiene-panel` opens a pane of a run's
  modules and decision list; the run starts from the Book's purple Hygiene button, which copies
  the prompt)
- `plugins/super-harness/play/`: the step files the skills point to. Index: `play/README.md`
- `book/`: the source of the public Book in 12 languages, and the scripts that keep them in step.
  Not part of the plugin. How to update it: `book/README.md`

The CRM defaults to a `crm.md` file in each run folder; name your own CRM in `AGENTS.md`.
Designs use the client's brand, and black on white only when there is none.

## The hook

`plugins/super-harness/hooks/register.tsx` is a Claude Code mod. For the Hygiene panel it does three things:

- registers the `/hygiene-panel` command;
- when that command runs, opens a pane named Hygiene and reads one local file,
  `~/.hygiene/progress.json`, every 2 seconds, stopping after 30 minutes with no change;
- draws that file's modules and decision list in the pane.

It sends nothing off the machine, runs no commands and changes no files. The file it reads is
written by the hygiene skill's `progress.py` during a run.

It also holds the harness lock (`hooks/lock.ts`, rule 51): once you type a harness command, only the
play's own agents can write files in that session. It reads your prompt for the command, and each
Write, Edit, NotebookEdit and Bash call for the files it writes; it stores only whether it's on, the
command, and a count of agents and refusals, with the conversation. `/harness-off` lifts it,
`/harness-status` shows it.

## CIS Controls

The security steps cite safeguard numbers from the [CIS Controls® v8.1](https://www.cisecurity.org/controls/cis-controls-list).
CIS Controls® is a registered trademark of the Center for Internet Security, Inc. This project is independent and not authorized, sponsored or approved by CIS.

## License

MIT. See [LICENSE](LICENSE).
