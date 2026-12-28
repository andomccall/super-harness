# Setup Code: a person who isn't on Claude Code yet

Serves: both lines in `objective.md`: no step toward either line runs for a person without a
working Claude Code and their own accounts.
Runs in: every mode, once per person who runs the agent (the firm's team, or a client who will run
their own), before UH0; never a requirement for a client in SH2 or SH3 alone. No scope, no price, no client data. Entry: the person and their machine (Mac or Windows).
Agent: the person's own Claude Code session · checker: the main session reads the printed checklist
Skills: none · the prompt is the firm's Setup Code prompt
STOP: none (the person types the two Terminal lines themselves)

## Input
- the person's Mac and their GitHub email

## Do
- setup1 Switch the Claude desktop app from Chat to Code; pick the home folder.
- setup2 Paste the setup prompt. It makes a projects folder with one folder per project; installs Homebrew, Git,
  GitHub CLI, Node, Supabase CLI, Vercel CLI and terminal Claude; sets the Git identity to the
  GitHub email.
- setup2b Install the Super Harness plugin (agents, skills, the play) in Claude Code:
  `/plugin marketplace add <owner>/super-harness`, then `/plugin install super-harness@super-harness`.
  Then turn on updates, off by default for this marketplace: `/plugin`, the Marketplaces tab,
  select `super-harness`, turn on auto-update
- setup3 Walk the sign ups: GitHub (Free), Vercel (Hobby), Supabase (Free), then the terminal sign ins.
- setup4 The person pastes two lines into Terminal themselves (the Homebrew install and the logins):
  an agent can't type a Mac password or answer a login prompt.

## Output
- the checklist, all done, printed in the person's session; its date goes in `run.md` at UH0.4f

## Exit
- the main session reads the printed checklist, all done
- connectors, a company GitHub org and paid plans wait for the run (UH0 onward)
