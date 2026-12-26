# The feedback loop: in-app requests, back to the builder and back to the user

Serves: both lines in `objective.md`. Short term: a user who hits a bug or wants a change says
so in one tap from the screen they're on, so nothing in the first 90 days waits on an email.
Long term: every request lands where the builder works, on the client's record, and becomes the
next fix or the next build.
Runs in: every mode with SH1, designed at SH1 mh1.1e9a and checked live at mh3.4a7; and the daily
read (FB8, FB9) for everyone the work is for, app or not, each business day. Entry: something live or being delivered, for the daily read; for the app, SH1 mh1.1e1 to mh1.1e9 written (roles, who sees whose data, regulated data).
Agent: writer `scout` (the design, the request rows and drafted replies), `build` (in SH1 mh3) · checker `critic`, then `compliance`
on the screenshot rules when regulated data is marked (UH0.4e)
Skills: none
STOP: none; gates: the client app's key to the builder's CRM is a live integration; every reply goes out on the owner's send

## Input
- `people-access.md` (roles, regulated data), the client's record in the builder's CRM (UH0.1)

## Do
- FB1 Put a Feedback button on every signed-in screen of the app: the user picks bug, change or question, and writes a note.
- FB2 Attach a screenshot of the screen on its own, with password, payment and any regulated fields, and other people's names and contact details, blurred before it's taken; the user can remove it before sending.
- FB3 Send with it the page, the user, their role, the app version and the time.
- FB4 Land it in the builder's CRM on the client's record, in that client's Requests list, through a key that belongs to this one app, lives on the app's server only, and can read only this client's requests; when FB4c syncs, a second scoped grant lets the CRM write only into that app's Feedback and bugs threads. Each user sees only their own requests in the app, except the roles FB4b names, who see the client's Feedback and bugs channel.
- FB4b When the app has its own chat (group threads and DMs), open each request as a thread in a Feedback and bugs channel there, seen by the person who sent it, the builder and the client roles `people-access.md` names for it (the client's admins by default), with the note, the status, and the screenshot only as FB7's expiring link.
- FB4c Sync replies both ways between that thread and the request in the builder's CRM, so the ticket is followed up in one thread on both sides.
- FB5 Show the user its status in the app, each with its date: Submitted; Viewed (stamped when the builder opens it); In progress; Answered; Done.
- FB6 Let the builder reply from the CRM, and show the reply on the request in the app (and in its thread, FB4c) on the builder's send, never auto-posted.
- FB7 Keep screenshots in private storage, opened by a link that expires.
- FB8 Read every request each business day. The person FB9 names reads the app's requests, the inbox and the CRM's call items, and checks the uptime alerts and the liveness signals the company mod names.
  - FB8a Give each request a row in `<run>/requests.md` that day: who, their words quoted short, type (bug, change, question, or a missed signal), lane ([../lanes.md](../lanes.md)), first reply, closed. The main session hands `scout` what it read, since `scout` has no mail connector.
  - FB8b `scout` drafts the first reply: what it is, its lane, when they hear next. The owner sends it.
  - FB8c A bug on delivered work, or a Pilot push change, goes to the work queue as its lane says. A Full ring change is a new ask: it waits for the owner's yes, which opens the next run at [UH0.0](uh0.0-profile.md). With no app, every new ask is raised here.
- FB9 Name, for every client, app or not, who reads requests and the reply time the business set at UH0 (one business day when it set none), at the top of `requests.md`. A fix reported again within 30 days reopens its row, marked a repeat.
- FB10 Delete each screenshot 90 days after its request is Done, the thread's link with it.

## Output
- `feedback.md` in the run folder: where the button sits, the fields sent, the blur list, the
  key and what it can read, the chat channel and thread sync (when the app has chat), the statuses, the reply path, the screenshot storage and deletion
  rule
- `<run>/requests.md`, for every client: the reader and the reply time on top, then one row per request

| In | Who | Words | Type | Lane | First reply | Closed | How |
|---|---|---|---|---|---|---|---|

## Exit
- `feedback.md` lists every signed-in screen that carries the button (the live check is SH1 mh3.4a7)
- `feedback.md` lists the fields sent with each request (FB3)
- `requests.md` names the reader and the reply time (FB9), and every request has a row dated the business day it landed, with a type, and a lane when it's a bug or a change (FB8)
- every first reply is dated, and one past the reply time is marked late; none is marked sent without the sender's yes
- no fix is closed without a dated live check; one reported again within 30 days is reopened as a repeat
- the screenshot deletion rule is written (FB10)
- the reply posts only on the builder's send (FB6)
- the blur list covers passwords, payments and every regulated field in `people-access.md`
- when the app has chat, each request opens a thread seen only by its sender, the builder and the named roles, with the screenshot as an expiring link (FB4b)
- a reply on either side of the sync shows on the other (FB4c)
- the key is per app, server side only, reads only that client's requests, and each user sees only their own requests, except the roles FB4b names, who see the client's Feedback and bugs channel
- all five statuses show in the app with dates, and a reply written in the CRM shows in the app
- screenshots are private with expiring links
- `compliance` passed the blur list when regulated data is marked
