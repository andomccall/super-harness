---
name: deck
description: "Make the client's own sales deck for its reps, product deck or investor deck, in the client's picked look. 8 slides at most. Use for \"the deck\", \"sales deck\", \"product deck\" or \"investor deck\"."
---

# Decks

Two kinds of deck, both in the client's look (`${CLAUDE_PLUGIN_ROOT}/play/design-rules.md` § Two tracks):

| Deck | Whose | Look and voice | Calling step (owns the slide list and exit) |
|---|---|---|---|
| Sales | the client's own, for its reps to present to their buyers | the client's picked look (UH0.7) and voice, slide order from the scripts' Presenting stage | `sh2/mh1.4-sales-deck.md` (mh1.4b) |
| Product, investor | the client's own, about their product | the client's picked look (UH0.7) and voice | `sh1/mh1.4-build-hub.md` (mh1.4c) |

SH1 mh1.4c reuses the sales deck's words and proof, never the deck itself. Where this skill and
the step differ, the step wins.

## How

1. Read the run's `objective.md`, `plan.md`, `scope.md` and `directions.md`.
2. For the sales deck, get the word sheet first: the `marketer` agent writes every slide line and
   note for the buyer in `buyer.md` (the sales deck: for the client's rep presenting to that buyer) (rule 46, `${CLAUDE_PLUGIN_ROOT}/play/design-rules.md` § Words first). `compliance` reads
   the sheet next (rule 47). No sheet, no slides.
3. Artifact `quickstart`, intent slides, in the look the table gives the deck.
4. Build the calling step's slide list, one idea per slide, 8 slides at most, real content,
   speaker notes on every slide. Snippets of the client's boards or prototype are screenshots,
   one per slide where they carry the point.
5. **No draft price on any slide.** A sales deck shows the client's own card from
   `pricing.md` once it's picked or in force; until then it says what's included and no figure.
6. Link the deck from `run.md` and the Build Hub Overview.
7. Private until the operator shares it; a deck reaches the client only on their send.

No em or en dashes.

## Where it runs
SH2 mh1.4 (the sales deck) and SH1 mh1.4c (the product deck, and an investor deck for a go to market build).
