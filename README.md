# Super Harness plugin

The Super Harness play for Claude Code: 13 agents, 25 skills, the Hygiene panel and the step files from UH0.0
Profile to SH1 mh4.4 Upskill, plus SH2 (sales), SH3 (team and scale) and SH4 (assurance).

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

Turn on updates, since Claude Code leaves them off for marketplaces like this one: run `/plugin`, go to the
**Marketplaces** tab, select `super-harness` and turn on auto-update.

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
play's own agents, and your own that you name, can write files in that session (in [open mode](#locked-or-open), any agent). It reads your prompt for the
command, each Write, Edit, NotebookEdit and Bash call for the files it writes, and your project's
`.claude/super-harness.json`. When that file asks for open mode, it also reads who the work is for in `AGENTS.md` and `business.md`,
and looks for `docs/clients/` and `.git`. It reads `run.md` for its open mark. It stores only whether it's on, its mode, whether anything
was written in open mode, the command, your own agents' names, any problem with the settings, and a count of agents and refusals, with the conversation. `/harness-off` lifts it, `/harness-status` shows it.

## Use your own agent

Have your own design agent? Give it the role. Put `.claude/super-harness.json` in the folder you open in
Claude Code, and commit it:

```json
{
  "agents": { "design": "her-agent" },
  "extraWriters": ["my-agent", "other-plugin:writer"]
}
```

Save it, then type `/harness-status`: it lists your agents and anything it ignored. You can leave either part out.

**`agents` swaps a role.** Wherever a step names `design`, Claude spawns your agent instead, and the play's own is refused.
- Roles you can swap: scout, design, marketer, operator, goals, build, db, observer, sweep. One agent can take several.
- The steps, STOPs, exit checks and checkers don't change. The four checkers (review, critic, ledger, compliance) are always
  the plugin's own, so no agent grades its own work. Your own `critic.md` doesn't count as one.
- **What your agent must return:** the step's output files, then an "Exit check:" block, one line per Exit line of the step,
  each marked met or not met with its evidence. The checker rejects work without it. Claude gives your agent the step file
  and asks for the block; for steadier results, put it in the agent's own instructions too:

  ```
  Exit check:
  - every screen has a Back button: met (screens.md, all 7)
  - contrast measured on rendered colors: not met (the footer is 3.9 to 1)
  ```

- The run's log reads `` `her-agent` as `design` ``, and its scores go to your agent, not the play's.
- Your agent's file has to be there, and allow the tools the step needs. If it isn't in the agent list, the step stops and says so.

**`extraWriters` only help.** They can write files, but never count as a step's named writer.

For both:

- Use each agent's name exactly as Claude Code lists it. A play agent's name, a checker's name from
  any plugin, or one of Claude's own agents like `general-purpose` is ignored with a message. Your own
  `.claude/agents/build.md`, or any other writer's name, can already write. To make sure it's the one picked, list it: `"build": "build"`.
- Neither ever counts as a checker. After one runs or writes, or after you add a new one, a checker has to start again before a merge.
- Only you edit that file. While the lock is on, Claude is refused it, by its file tools or by shell.
  The lock reads a command's text, so it's no sandbox. That's why your list is only re-read when the
  lock turns on or you type a harness command or `/harness-status`. With the lock off, nothing guards it.
- No file, or a broken one, means no swaps and no extra writers.

## Locked or open

The lock has two modes, set per project in the same `.claude/super-harness.json`:

```json
{ "mode": "open" }
```

| | Locked (the default) | Open |
|---|---|---|
| Who writes files | the play's agents, and the ones you name | any agent, and Claude itself, in this project's folder only |
| Steps, STOPs, gates, checkers | all hold | all hold |
| A merge | needs a checker first | needs a checker after the last file written |
| Works on | any project | your own business only |
| The run's record | `ok` | `ok, open run` |

**Use locked** for a client, for anything other people rely on, or when you want proof of who did each step.
**Use open** on your own business when typing `/harness-off` in every chat is slowing you down.

To turn it on, put `Work is for: own business` in the project's `AGENTS.md` (`/kickoff` writes that line when you say it's yours),
save the setting, then type `/harness-status`. It says which mode you're in, and why if open didn't take.

- Client work is always locked. Anything but the exact words `own business` on that line, or a `docs/clients/` folder, keeps the project
  locked. Another repo or a client's folder inside your project counts as outside it.
- Give paths in full. A write by shell to a path with a variable in it, or over ssh, is refused in open mode, because the lock can't tell where it lands.
- Only you switch it. Claude is refused that file in both modes, and an edit counts once you type a harness command or `/harness-status`.
- One open step marks the run open for good: a `Lock: open` line in its `run.md`, and `(open)` on each step's row.
- A missing or broken file means locked.
- The lock reads a command's text, so it's no sandbox in either mode. A formatter run on a whole folder reaches a client's repo kept
  inside it, so keep client repos out of your own projects.

## Tokens and models

A run spends most of its tokens re-reading: every turn sends the whole chat again, and every agent re-reads what it opened. Rule 52 cuts that.

- **Models by fit.** The writers `scout`, `sweep`, `goals`, `observer`, `operator` and `build` run on Sonnet. The four checkers, `critic`, `compliance`, `ledger` and `review`, run on Opus, and always the plugin's own. `design`, `db` and `marketer` follow your session. A `build` task on sign-in, payments, access policies or a data migration runs on Opus. Want another model for a writer's role? Swap in your own agent (Use your own agent).
- **Fresh chats, and why.** Every turn of a long chat sends the whole conversation again, so the same question costs more the longer the chat runs. A fresh chat with a short resume card does the same work for far less, which is why each mini harness hands over to a new one (rule 49). The lead logs the harness command you typed in `run.md` as a `Command:` line (for example `Command: /sh1 mh1-mh4`). Answer a STOP's questions, and once they're logged, type `/clear`, then that command (`/uh` when none is logged). The fresh chat gets a short resume card from `run.md` (the step, the command, the last row, up to five open questions with their defaults), so nothing is lost and nothing is re-read.
- **Compact early.** Add `"autoCompactWindow": "150k"` to your own `~/.claude/settings.json`. The plugin tells a compaction what to keep: the step, the open questions and answers, gates, branches and stages.
- **One table per message.** Every message leads with a table of Item, Status (with N/4) and Waits on. A done row shows once and drops off; the numbered questions come last.
- **Measure it.** `node <plugin>/play/scripts/tokens.mjs` prints the last 14 days of a project by chat and agent, at list prices. On a subscription those dollars are only for comparison: your plan's usage page is what counts.

## CIS Controls

The security steps cite safeguard numbers from the [CIS Controls® v8.1](https://www.cisecurity.org/controls/cis-controls-list).
CIS Controls® is a registered trademark of the Center for Internet Security, Inc. This project is independent and not authorized, sponsored or approved by CIS.

## Thanks

The people who ran the play on real work and wrote up where it broke. Each found problems we've since solved.

- **Saskia (Sas), Paira design studio**, 2.40.0: ran it end to end on her studio's CRM and found the hidden progress, the shrinking aim, the missing audit command, the hand-saved settings file, the slow first look, the click-through walkthrough, three rules that couldn't all be met, the missing private-data route, the 14 missing audit items, the lock's false refusals and the scan's blind spot for a live app with no repo.

## License

MIT. See [LICENSE](LICENSE).
