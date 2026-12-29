# Design rules

Written once here. UH0.7, SH1 mh2.1 to mh2.4 and mh3.4 link to this file.

## Directions
- The counts, the boards and the client's pick live in [uh/uh0.7-design.md](uh/uh0.7-design.md), a
  STOP. Boards vary layout, type and density; a brand fixes the palette, the same on every board.
- No brand given: black on white on every board. Black on white is the default only when the client has no brand of its own.

## The tool
- Every board, canvas, screen and mock is drawn in the Claude design canvas (a published artifact,
  the artifacts `guide` with intent `design`). Figma only where a client's design files already live
  there. Never Canva, for anything.

## Two tracks
- **The client's product:** the site, app screens, prototype, mocks, campaign assets, and the
  client's own product or investor deck. The client's picked look (UH0.7) and the client's voice.
- **What a builder shows an outside client:** the design presentation (showing the UH0.7
  boards or the frozen prototype), STOP packets, the monthly recap. The firm's voice
  and the firm's own look (black on white when it has none). The client's boards
  and mocks sit inside as snippets, in their own palette; the frame around them is the firm's.

## Words first (every SH2 piece, and recruiting pieces in any harness, rule 46)
The avatar is the one person a piece is for: one row of `buyer.md`, the buyer or an audience row. A
recruiting piece names the candidate the same way.

1. **`marketer` writes the words** before any layout, and calls `marketing:draft-content` (the
   message) and `design:ux-copy` (headlines, buttons, labels, fine print). It hands `design` a word
   sheet: the avatar, the one thing they should understand, the one action, then every line in order.
2. **Each line passes three questions, or it's cut.** Does this avatar understand it on the first
   read? Do they need it to say yes? Is it theirs to know? Cut lines go in a short list under the
   word sheet with the reason, so nobody adds them back.
3. **Never on the piece:** capacity, headcount, hiring plans, growth strategy, company stage,
   margins, or a note meant for the team. A recruiting piece names the open role and nothing past it.
   How the work gets done goes in only when it's part of the approved offer.
4. **Never cut for tone:** what the avatar is owed. Price terms, limits on a claim, "projections, not
   guarantees" beside pay or results, opt-outs, and anything `compliance` required. Say it once, in
   plain words, with no internal detail. If dropping an internal detail would leave a claim
   misleading, change the claim or state the assumption.
5. **`compliance` reads the word sheet** before layout (rule 47). Each finding is one of three:
   - **Must change:** a law or a platform's rule, with its primary source and the exact new line. `marketer` makes the change.
   - **The owner's call:** lawful either way, or a business choice (who to hire, which states, what to
     offer). It goes to `run.md` § Open questions with no default, never onto the piece. The session
     running the step asks the owner that day, and the piece isn't sent or published until they answer.
   - **Can't confirm:** says what's missing and who can answer. Same place, never onto the piece.
   Nobody adds a restriction, an exclusion or a disclaimer to be safe. Not sure it's required: ask.
6. **`design` sets the words as written.** A line that doesn't fit goes back to `marketer` to
   shorten. `design` never writes filler, a label, a footnote or a caption of its own. It then copies the
   finished piece's full text, notes and fine print included, under the word sheet.
7. **`critic` reads the rendered text** as the avatar, speaker notes and fine print included: what
   is it, is it for me, what do I do next, and which lines weren't for me. Any line in that last
   answer comes out before the visual check (rule 40). A line that changed after step 5 and makes a
   claim, states a term or names who can apply goes back to `compliance`.

## Say it once
One price, one primary action, one list, one place for proof. A section earns its place by
answering the reader's question at that point. No card grid where a sentence does it, no small
caps label repeating the headline.

## Readable before pretty
Contrast measured on rendered colors: 4.5 to 1 for body text, 3 to 1 for large text and
controls. Body at least 16px. No thin weight under 24px. When an owner's preferred look fails,
show it beside a passing version with both numbers; the passing one is the default. If the owner keeps
theirs after seeing both, it's logged as their decision with both ratios ([SH1 mh2.3a7](sh1/mh2.3-walkthrough.md)).

## Rows and lists
Every repeated item is one line high: tables, chat, threads, kanban cards, feeds. Secondary data
sits inline on the same line; long text truncates with the full text in `title`. Check every
touched page at 1280 and 375 (a repeated sibling check script, ship only on "ok").

## Navigation (every app)
A vertical icon rail pinned left, collapsible; on mobile the same icons as a bottom bar. The
active item reads in ink; the action color is for a primary action, never the nav. The one exception is a board whose own nav the owner picked at UH0.7,
recorded in `directions.md` in their words ([SH1 mh2.1a4](sh1/mh2.1-wireframes.md)).

## Every screen has a way back
Every screen a user reaches below the rail (a record, a detail, a settings page, a step in a
flow) shows a `Back` button: the word, in the build's own button style, at the top left of the
content, never a bare arrow or chevron and never left to the browser's back. It returns to where
the user came from, with the list or page they left; opened from a direct link, it goes to the
screen's parent. A rail destination needs none, since the rail is its way back. Check: click
into every screen and leave it with `Back` alone, at desktop and phone widths.

## Open in place before navigating away
A link that shows a detail, a quick view, a short form or a confirmation opens over the page as
a modal or card with a `Close` button (the word, in the build's style; Esc and a click outside
close it too), and the page underneath keeps its place, filters and scroll. A new URL only for a
destination in its own right: a full workspace, a multi-step flow, or a view people share or
bookmark. When in doubt, open in place.

## Light only
Never `prefers-color-scheme: dark` or a dark theme.

## Speed budget
Frozen at mh2.4: Core Web Vitals good (LCP under 2.5s, INP under 200ms, CLS under 0.1) and API
responses under 500ms. Tested on the Preview before every merge (mh3.3), swept at mh4.1.
