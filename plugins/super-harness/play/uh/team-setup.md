# Team setup: the owner first, then every person, on the same commands

Serves: both lines in `objective.md`. No line moves if the people who run the play can't run it,
or the people who use what it builds can't get in. One standard set of commands means a step
runs the same way whoever types it.
Runs in: every mode, once per client, in two passes. Pass 1, the owner: right after UH0.1, before
UH0.2. Pass 2, the team: once SH1 mh1.1e (people and access) is written, or the UH0.5 intake when
the run has no SH1; again for each person who joins later. Entry: UH0.1 done.
Agent: writer `scout` · checkers `critic`, `compliance` (only when a seat reaches regulated data)
Skills: none · the person's own session runs [Setup Code](setup-code.md)
STOP: none; gates: every access grant, and every invite sent to a person ([../gates.md](../gates.md))

## Input
- `profile.md` UH0.0b (the team), the CRM record (UH0.1)
- `people-access.md` (SH1 mh1.1e): the roles and the role by route matrix, when SH1 is in the run
- `intake.md` (UH0.5): the stack map and the people count

## Do
- team1 The owner first. Name the one person who decides for the client. Mark whether
  they will run the agent themselves. If they will: [Setup Code](setup-code.md) on their own
  machine, the plugin installed, their own accounts (GitHub, Vercel, Supabase, the Claude plan),
  every login theirs ([../rules.md](../rules.md), the client owns every account). If the client
  gets its own machine, [client-mini.md](client-mini.md) on it, signed in as the owner only.
- team2 The owner's first command. The owner types `/uh` once in their own session and the scan
  reads "ok" for their machine. Their date goes in `team.md`.
- team3 Every other person, one row each: name, role, which of the three kinds they are, and
  what they need:
  - **runs the agent** (an ops lead, a manager who runs steps): Setup Code, the plugin, and the
    command card below. Never the owner's logins: each person signs in as themselves.
  - **uses the build** (staff in the app or CRM): a seat with the role from the role by route
    matrix (SH1 mh1.1e6 and mh1.1e8), and the onboarding from mh1.1e4.
  - **sells** (a rep, an SDR, a closer): a CRM seat with the rep role, enrolled in the LMS
    ([SH2 mh3.1](../sh2/mh3.1-lms.md)); no live leads before their certification
    ([SH2 mh3.3](../sh2/mh3.3-certification.md), rule 32).
- team4 Write each seat's access as the least that does the job, and mark any seat that reaches
  regulated data (UH0.4e) for `compliance`.
- team5 Draft each invite. Sending it, and granting the access, is a gate: the owner's yes in
  chat, then the owner or the firm owner clicks. The agent never types a password, a code or a
  key for anyone.
- team6 On the way out: the deactivate verb (SH1 mh1.1e1) for each seat, and the person's agent
  machine signed out of the client's accounts the same day.
- team7 Put the command card in the client repo's `AGENTS.md` (the `kickoff` skill writes it
  there on a new project) so every person's session reads the same commands.

## The command card (the same for everyone who runs the agent)

| Type | Does | Stops at |
|---|---|---|
| `/uh` | scans this machine and the repo, then runs the run's next due step | every STOP and gate |
| `/sh1` | runs SH1 Build from the run's next step to the end of SH1 mh4 | every STOP and gate |
| `/sh1 mh2` | runs SH1 from the next step through the end of mh2, then stops | the end of mh2 (the design freeze) |
| `/sh1 mh1-mh2` | the same, starting at mh1 (steps already passed in the log aren't rerun) | the end of mh2 |
| `/sh1 mh1.3` | runs through step mh1.3, then stops | after mh1.3 |
| `/sh2`, `/sh3` | the same grammar for Sales and marketing, Team and scale | as above |
| `/sh4` | runs every Assurance check that's due today: the check-in, the true-up, the quarter pass; `/sh4 mh2` runs that mini harness, `/sh4 mh1.5` that step, due or not | every STOP and gate |
| `/4go` | takes the work in hand live with no check-in per stage: a small change from idea to production, through the small design pass, or, after the SH1 mh2 STOP, the approved designs through mh3; `/4go all` takes everything in flight in this session | every gate, the next STOP, or a change too big for it (it suggests `/sh1`) |
| `/team` | runs this step: a new person, a new seat, someone leaving | every gate |
| `/trueup` | the true-up: every ask from mail, calls, design and the scope against the live app, with a fix for each one open or missed; `/sh1` runs it by itself after SH1 mh4.2 | the outstanding table, before anything is built |
| `/hygiene` | the hygiene audit | its decision list |
| `/harness-status` | the harness lock's mode (locked or open), which agents have run in this session, how many writes it refused, and the project's swapped agents and extra writers (`.claude/super-harness.json`, rule 51) | right away |
| `/harness-off` | lifts the harness lock for this session, so the main session may write the work itself; the person types it, never an agent | right away |

A command never runs past a STOP without the person's yes, and never past a gate. Labels follow
rule 30: `/sh2 mh2` runs every step of SH2 mh1 and mh2 that the log doesn't show passed, in order.

## Output
- `docs/clients/<slug>/team.md`: one row per person: name, role, kind (runs the agent, uses the
  build, sells), machine, Setup Code date, `/uh` ok date, seat and role, invite sent date,
  certification date (sellers), out date
- the command card in the client repo's `AGENTS.md`

## Exit
- the owner's row is first, with the `/uh` ok date, before UH0.2 runs
- every person who runs the agent has a Setup Code date and signs in as themselves; no shared login
- every seat names its role from the role by route matrix, or "no SH1" and the stand-in
- no seller has live leads without a certification date (rule 32)
- every invite and access grant waited on the owner's yes in chat
- `critic` finds no person in the profile, intake or people and access file missing from `team.md`
