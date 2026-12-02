# SH3 mh4.4 Edits

Serves: both lines of `objective.md`. Short term: the next quarter starts with the
fixes for what cost the last one. Long term: the company and the play both get better each
quarter on the way to the 12 month line.
Runs in: every mode with SH3, every quarter, at the QCA. Entry: SH3 mh4.1 to mh4.3 written.
Agent: writer `operator` · checkers `critic` (edits), `ledger` (the QCA page's figures)
Skills: `recap`
STOP: the client owner approves edits to their own company; the builder approves edits to the play

## Input
- `<run>/sh3/quarters/YYYY-QN.md` (re-score, fail points, root causes)
- the company's `governance.md`, `cadence.md`, `compensation.md`, `okrs.md` and mod

## Do
- SH3 mh4.4a Draft each edit to the client's company as a diff: a governance gap becomes a new
  row; a cadence that died is cut or fixed. Route it to the client owner.
- SH3 mh4.4b Draft each edit to the play as a diff to `docs/sh/sh3/` or the base. Route it to the
  builder.
- SH3 mh4.4c Write the QCA page: the score against baseline, pace on each objective line and
  channel goal, the top three fail points, the one decision for the quarter, and a one page
  summary the owner can send to a board, lenders or investors if they have them (the owner
  sends it).
- SH3 mh4.4d Write the STOP packet and recap; the client's copy goes only on your send. Take
  both approvals at the QCA. Apply only what's
  approved, and fill the log's Edit, Approver and Status columns.
- SH3 mh4.4e If OKRs is introduced, run SH3 mh2.4h for the quarter. At the ASR, rerun SH3 mh2.4
  in full.
- SH3 mh4.4f Hand back to SH3 mh3 for the next month with the edited files.

## Output
- `<run>/sh3/quarters/YYYY-QN.md` § Edits and QCA page; the log's last three columns filled
- `<run>/sh3/stop-mh4.4-YYYY-QN.md` and its recap
- the approved diffs applied; a change log line in the company's mod

## Exit
- `critic` rejects an edit that doesn't cite a fail point or a result, an edit to the client's
  company routed to the builder (or the reverse), an edit applied with no approval, and a QCA
  page with no decision
- `ledger` rejects a QCA or board summary figure that doesn't tie to the MIC pages, the budget
  and the money map
