# SH3 The SOP library

Serves: both lines of `objective.md`. Short term: the work the 90 day line depends on keeps
running when its owner is out. Long term: the company grows by people running written
processes, not by the owner doing everything.
Runs in: every mode with SH3, started at SH3 mh2.2h and kept at every QCA (SH3 mh4.1f).
Entry: the governance table (SH3 mh2.2), with one owner per recurring action.
Agent: writer `operator` · checker `critic`
Skills: `operations:process-doc` (unverified until SH3 mh1.0f)
STOP: none

Know-how written down: the process docs someone other than the owner runs from. Training (SH3
mh3.2d) teaches from these.

## Input
- `governance.md` (every recurring action and its owner), `org-map.md`, the cadence gap log

## Do
- SH3 sop1 List every recurring action in the governance table, and rank them: what breaks the 90 day line if its owner is out for two weeks, first.
- SH3 sop2 Write one SOP per action, top of the list first: the trigger, who does it, the steps in order with the tool and the screen, what done looks like, and what to do when it goes wrong. One page each.
- SH3 sop3 Test each SOP with someone other than its owner: they run it once from the page alone, and every place they had to ask becomes an edit.
- SH3 sop4 Store them in one place the team already opens, with the owner and the last tested date on each.
- SH3 sop5 At each QCA, re-test any SOP whose tool, step or owner changed, and add the next ones from the ranked list.

## Output
- `<run>/sh3/sop-library.md`: the ranked list, each SOP's location, owner, last tested date
  and tester; the SOPs themselves where the client keeps them

## Exit
- every recurring action in the governance table is on the ranked list
- every written SOP has a trigger, steps, a done line and a what-if line, and fits one page
- every SOP marked done was run once by someone other than its owner, with the date and the name
- `critic` rejects an SOP with a step that names no tool or screen, or that its tester had to ask about and that wasn't edited
