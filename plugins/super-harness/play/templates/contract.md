# Contract template

Used at SH1 mh1.4a; with no SH1 in the mix, at SH2 d3 when SH2 runs, else SH3 mh1.0b. One
contract for the whole run mix (UH0.3). The scout, marketer or operator fills every bracket from the run folder; `critic` and `ledger` check it; the client signs.
This is the structure the firm's contracts carry. The firm owner sets the final wording. Replace {{FIRM}}, {{FIRM SIGNER}} and {{CLIENT}} throughout.

```markdown
# {{CLIENT}} and {{FIRM}}: engagement

Date: [DATE] · Run: [MODE FROM run.md, e.g. SH1 + SH2]

## 1. What this engagement is for
The objective, word for word from objective.md:
- Short term, by [DATE]: [LINE]
- Long term, by [DATE]: [LINE]

## 2. What {{FIRM}} delivers
[The stages and epics from plan.md, one line each.] [For SH2: the campaign assets.]
[For SH3: the baseline, GCCO letters in order, the monthly run.]
Out of scope: [the cut list from scope.md, by name]. Anything added later is added in writing.

## 2b. The campaign (SH2)
[In a combo with SH2: the asset lines from proposal.md § Campaign, one line each, no price.]

## 3. What the client provides
[Access, accounts, data exports, decisions, a named owner who answers within [N] business days.]
[SH3: the intake addendum items, and the data handling in section 7.]

## 4. Price and payment
[The price from proposal.md, stated once: one flat monthly size tier, small, midsize or
enterprise, never by scope or harness count.] [Term: N months.]
[How it's paid: invoice through the firm's billing tool, due in [N] days.] [Any deposit: only if
agreed here.] Running costs: [each service, who pays it, its cap].

## 4b. Support and renewal
[Support: the support terms set at the proposal STOP; requests by [CHANNEL], first reply within one business day.] [Monthly update: {{FIRM}} sends {{CLIENT}} one short update each month on progress and deliverables.] [Renewal: past the term, month to month at the same rate, automatically unless {{CLIENT}} cancels under section 8; a tier change or a next build by written amendment.]

## 5. Ownership
The client owns the code, designs and content made for them, from the first commit.
{{FIRM}} keeps its own tools, templates and the Super Harness play.

## 6. Timeline and STOPs
[Milestones from plan.md with dates.] The client's decisions at each STOP: [list, from gates.md].

## 7. Data and confidentiality
[What client data {{FIRM}} holds, where, and who sees it.] Raw financial, payroll or HR
exports are kept out of source control. [Any regulated data and how it's handled.]

## 8. Ending it
{{CLIENT}} may stop from the end of the first term, with 30 days' written notice given after it.
[FIRM: Notice given during the first term doesn't count early.] [FIRM: {{FIRM}} may stop at any
month end with [N] days' written notice.] The client keeps everything built and paid for to that date.

## 8b. Amendment (a next build, a tier change or a support term change inside a live term)
[Amends the contract dated [DATE]: the new scope and cut list, the new tier, or the new support terms. The price stays the current tier unless the tier changes. Term: [N] months from this amendment's signature.]

## 9. Signatures
[CLIENT SIGNER, TITLE, DATE] · {{FIRM SIGNER}}, {{FIRM}}, [DATE]
```

## Exit (the checker rejects on)
- every bracket filled, or marked [FIRM] with a default
- the objective lines match `objective.md` word for word
- the price appears once and matches `proposal.md` (`ledger`)
- the cut list matches `scope.md`
- § 4b names the channel, the one business day reply and the monthly update, and states support and renewal as SH1 mh1.3b2 and mh1.3b6 set them
- § 8 gives the client no way out during the first term and 30 days' notice after it
- `compliance` has read § 4b and § 8 in these words
- no play label (mh1.3b6, SH4, a step id) appears in the text the client signs
- in a combo with SH2, § 2b matches `proposal.md` § Campaign
