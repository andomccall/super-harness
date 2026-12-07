# Business setup: the pieces a business runs on

Serves: both lines in `objective.md`. Short term: the business can sign, get paid, send email
that lands and keep clean books before the first customer in the 90 days. Long term: the
company the 12 month line builds is set up the way a buyer, a bank or an investor expects.
Runs in: every mode, when UH0.4b's asset inventory shows any piece below missing (always at
stage 0 and 1), at UH0.4h; each missing piece is owed before the run's first step that needs it
(the contract, the first payment, the first send, the first hire). Entry: `starting-point.md`
(UH0.4b).
Agent: writer `scout` · checkers `compliance` (every legal and tax fact against its primary
source), `ledger` (the cap table's math), `critic`
Skills: none
STOP: none; gates: forming or registering anything, opening any account, buying a domain,
turning Stripe live, any filing or payment. Each is the client's own click; the agent writes
the checklist and never enters a credential, an account number or an ID.

## Input
- `starting-point.md` (UH0.4b), the company mod

## Do
- SU1 Write the entity: LLC or corporation, the state of formation and why (usually where they operate), the registered agent, the operating agreement or bylaws, the EIN from the IRS (online needs a responsible party with an SSN or ITIN, otherwise Form SS-4), a foreign registration in each other state where they operate, and each state's annual report and franchise tax dates. US companies owe no beneficial ownership (BOI) report under FinCEN's March 2025 interim final rule. With SH3 in the mode, link SH3 lr1 instead. Each item: done (with the document's path) or owed (with the official site to file it).
- SU2 Write the registrations: state and local business licenses, the sales tax permit in each state where they have sales tax nexus (a physical presence, or sales over that state's economic threshold, after South Dakota v. Wayfair, 2018) and sell something taxable ([terms compliance](../price/terms-compliance.md) T6), and the employer accounts when they hire. With SH3 in the mode, link SH3 mh1.3b instead.
- SU3 Write the cap table: every owner and their share, the document it rests on, vesting for any co-founder (with its cliff), the 83(b) election date for restricted stock subject to vesting (within 30 days after the shares are transferred, not when they vest; never for options; for LLC profits interests it's optional under Rev. Proc. 2001-43 and a protective filing is common), any S corporation election (Form 2553, due within 2 months and 15 days of the start of the tax year it takes effect), and any option pool. Missing documents are gaps. With SH3 in the mode, link SH3 lr2 instead.
- SU4 Write the business bank account: the bank, opened with the EIN and formation documents, used only for the business, and connected to the books.
- SU5 Write the books: the tool (QuickBooks, Xero or the client's own), the chart of accounts, the bank and Stripe connected, receipts captured as they happen, and the monthly close (SH3 mh3.1 when SH3 runs).
- SU6 Write Stripe: the account in the business's name, business verification, payouts to the business account, the statement descriptor, tax settings, test mode first. Going live is a gate.
- SU7 Write the domain and email: the domain at Namecheap in the client's own account, auto renew on, WHOIS privacy on, DNS pointed at Vercel for the app (Namecheap's shared hosting can't run the play's apps), and email on Google Workspace or Microsoft 365 with SPF, DKIM and DMARC records set. No law requires them; Google and Yahoo do since 1 February 2024: every sender needs SPF or DKIM, and bulk senders (5,000 or more a day to Gmail) need all three with alignment, one-click unsubscribe and spam under 0.3 percent.
- SU8 Write account ownership: every account above in the business's name, on a company email, with two-factor sign-in, listed in `business-setup.md` for UH0.5's stack map to carry.
- SU9 Link what other steps own instead of repeating it: insurance (SH3 mh1.3b), trademark search and IP (SH3 legal and risk lr4), cookie consent ([../templates/cookie-consent.md](../templates/cookie-consent.md)).

## Output
- `business-setup.md` in the run folder: each piece done (with its document or account owner)
  or owed (with where to do it, who does it, and the step that needs it first)

## Exit
- every piece SU1 to SU8 is done with its evidence or owed with its owner and the step that needs it
- SU1 done or owed before SH1 mh1.4 or price P5 (SH2 mh1.2a0); SU4 and SU6 done before SH2 mh2.4; SU7 done before SH2 mh2.1 (the first outbound, after the mh1.4 STOP); SU2's employer accounts done before SH3 mh3.2c (onboard). An owed SU1 never holds mh1.4: the client signs as a person, and the contract assigns to the entity once it's formed
- the cap table's shares add to 100 percent (`ledger`)
- `compliance` passed every legal and tax fact against its primary source
- `business-setup.md` holds no EIN, account or routing number, credential or key; documents are cited by path
