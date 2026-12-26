# SH4 mh1.4 Closing access

Serves: both lines of `objective.md`. What the client bought keeps running on accounts only they
hold, and nobody from the firm can still get in after the work ends. It covers access only: what the
firm keeps or deletes of the client's data isn't decided yet, and this step doesn't decide it.
Runs in: any work for an outside client, once, when the client leaves or takes the work over, however
that's agreed; not part of a quarter. Entry: the owner's word that it's happening, with the end date.
Agent: writer `scout` (read only on every system) · checker `critic`
Skills: none
STOP: none; gates: every removal, key rotation and share revoked, each a person's yes and their own click ([gates](../gates.md))

## Input
- the account owners in `run.md`, the stack map in `intake.md`, the last `security.md` (SH1 mh4.2g) when there's software
- `feedback.md` (the app to CRM key) and `comms.md` (the call watcher), when they exist
- `<run>/sh3/stack-security.md` ss4 when SH3 runs; the mini's alias in `run.md` when there is one

## Do
- SH4 mh1.4a Write the end date, who asked, and whether the client leaves or takes over.
- SH4 mh1.4b List every way the firm still gets in, one row each, names only and never a value:
  - accounts: code, hosting, database, domain, email, AI, billing, and any tool with a seat for the firm
  - keys: every key the firm made or holds
  - the app to CRM key, and the CRM's grant to write to the app's chat ([FB4](../uh/feedback-loop.md))
  - the token of whatever watches for the client's calls ([CM.5b](../uh/comms-loop.md))
  - connections into the firm's systems: mailboxes, recording webhooks and any app signed in through
    the client's account ([CM.1 and CM.2](../uh/comms-loop.md))
  - the firm's machines: command line logins, connectors, and keys in local clones and env files
  - alerts: uptime and error alerts for the client's app that reach the firm
  - shares: files, calendars, design files, the private network, the mini's SSH line
  - routines: every scheduled job that runs as the firm or on its machines
- SH4 mh1.4c Check that each account has an admin of the client's own who can sign in. One that
  doesn't is fixed before anything on it is removed.
- SH4 mh1.4c2 Write on each row what depends on it, and its replacement or the client's dated yes to
  losing it. A row with neither isn't handed over for removal.
- SH4 mh1.4d Order the rows: routines and alerts first, then connections, keys and grants, then the
  firm's machines, then shares, then account seats.
  The code account goes last, after this file's last commit.
- SH4 mh1.4e Write each row's exact click or command, and who does it.
- SH4 mh1.4f For the mini, use the handover line in [client mini](../uh/client-mini.md) § Exit; for
  the build's accounts, [SH1 mh4.2g](../sh1/mh4.2-security-sweep.md); for the company's tools,
  [SH3 ss4](../sh3/stack-security.md).
- SH4 mh1.4g Hand the list over as one numbered batch. The agent removes nothing itself.
- SH4 mh1.4h After each removal, prove it: the old key is refused, the seat is gone from the member
  list, the share doesn't open, the connection and the login are refused, the test alert reaches the client
  and not the firm, the routine doesn't fire at its next time. Write the date and what was seen.

## Output
- `<run>/sh4/closing-access-YYYY-MM-DD.md`: one table, one row per way in: what, kind, what depends on it,
  its replacement or the yes to losing it, whose click, the exact step, the yes with its date, the proof with its date
- the proof for the code seat, on the client's record in the firm's CRM

## Exit
- every kind in mh1.4b has a row, or a line saying there's none and where that was checked
- every account has a named admin of the client's own, dated before the firm's seat was removed
- every row names what depends on it, and its replacement is working or the client's yes to losing it is
  dated, before the removal
- every row has a person's dated yes, and a proof dated after the removal
- a row with no proof is open, with an owner and a date; the step doesn't pass until it's proven
- no key, password or token value is in the file
- the agent removed, rotated and revoked nothing
