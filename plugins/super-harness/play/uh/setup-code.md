# Setup Code: a person who isn't on Claude Code yet

Serves: both lines in `objective.md`: no step toward either line runs for a person without a
working Claude Code and their own accounts.
Runs in: every mode, once per person, before UH0. No scope, no price, no client data.
Agent: the person's own Claude Code session · checker: the person (the checklist prints all done)
Skills: none · the prompt is the firm's Setup Code prompt
STOP: none (the person types the two Terminal lines themselves)

## Input
- the person's Mac and their GitHub email

## Do
- Switch the Claude desktop app from Chat to Code; pick the home folder.
- Paste the setup prompt. It makes `~/dev` with one folder per project; installs Homebrew, Git,
  GitHub CLI, Node, Supabase CLI, Vercel CLI and terminal Claude; sets the Git identity to the
  GitHub email.
- Install the Super Harness plugin (agents, skills, the play) in Claude Code:
  `/plugin marketplace add <owner>/super-harness`, then `/plugin install super-harness@super-harness`
- Walk the sign ups: GitHub (Free), Vercel (Hobby), Supabase (Free), then the terminal sign ins.
- The person pastes two lines into Terminal themselves (the Homebrew install and the logins):
  an agent can't type a Mac password or answer a login prompt.

## Output
- the checklist, all done, printed in the person's session; its date goes in `run.md` at UH0.4f

## Exit
- the agent prints the checklist, all done
- connectors, a company GitHub org and paid plans wait for the run (UH0 onward)
