# Terms compliance: the one copy

The rule list `compliance` checks P4 and P5 against, line by line, for each state in `pricing.md`
§ Terms. Built like [../sh2/outbound-compliance.md](../sh2/outbound-compliance.md). Facts with
their source and the date read; a rule not on this list is checked at its primary source and
added here in the same pass.

| # | Rule | Applies when | What the terms must do | Primary source | Read |
|---|---|---|---|---|---|
| T1 | Restore Online Shoppers' Confidence Act (ROSCA), 15 U.S.C. 8401 to 8405 | any renewing or continuing charge sold online, any state | show all material terms before billing info; get express informed consent before the charge; give a simple way to stop recurring charges | https://www.ftc.gov/legal-library/browse/statutes/restore-online-shoppers-confidence-act | [verify at first use] |
| T2 | FTC amended Negative Option Rule ("click to cancel") | none today | vacated in full by the Eighth Circuit, 2025-07-08 (*Custom Communications v. FTC*), before its 2025-07-14 effective date; re-check status at each use | https://www.morganlewis.com/pubs/2025/07/ftcs-click-to-cancel-rule-vacated-ahead-of-planned-july-14-effective-date | 2026-12-05 |
| T3 | California Automatic Renewal Law, Bus. and Prof. Code 17600 and after, as amended by AB 2863 | a renewing offer to a California buyer, contracts made or amended from 2025-07-01 | express affirmative consent to the renewal; clear terms before the charge; cancel online if signed up online ("click to quit"); a yearly reminder on annual plans with the charge, how often, and how to cancel; free to paid conversions included | https://www.cooley.com/news/insight/2025/2025-06-04-california-automatic-renewal-law-amendments-take-effect-on-july-1-2025 and https://oag.ca.gov/node/608083 | 2026-12-05 (statute text: verify) |
| T4 | Other states' auto renewal laws (more than half the states have one) | a renewing offer to a buyer in that state | check the state's statute for consent, reminder and cancel rules; record it here as its own row | the state's statute | per state |
| T5 | FTC Cooling-Off Rule, 16 CFR part 429 (429.0(a), as amended 2015) | a sale of $25 or more at the buyer's residence (including when the buyer invited the seller: door to door, in-home solar), or $130 or more at any other place that isn't the seller's place of business (workplace, hotel, fair) | tell the buyer orally and in writing they can cancel until midnight of the third business day; give the cancel form; refund on time after a cancel; check the state's longer window | https://www.law.cornell.edu/cfr/text/16/429.0 | 2026-12-05 |
| T6 | Sales tax on subscriptions and software (SaaS) | a subscription or software sold into a state | taxable in some states and not others; record each state's answer from its revenue department, and say in § 2 Price who pays it | each state's revenue department | per state |
| T7 | Refund and guarantee words | any guarantee, money back window or trial | the promise, the window and the remedy are stated as P4b wrote them; a "no refunds" line keeps "except where the law requires" | P4b; T3 to T5 for the windows the law sets | n/a |
| T8 | State consumer privacy laws (California's CCPA as amended by the CPRA, and each state's own) | the company collects personal data from that state's residents above the statute's threshold | give the notice, the opt out, and the access and delete rights the statute sets | the state's statute | per state, added at SH3 mh1.3g |
| T9 | Cookie and tracking consent: the EU ePrivacy Directive and GDPR, the UK's PECR, and US state laws that require honoring opt-out signals (California's CCPA regulations require honoring Global Privacy Control) | a site or app that stores non-essential cookies or trackers for visitors in that place | EU and UK: consent before any non-essential cookie (UK first party statistics cookies exempt under DUAA 2025), with reject as easy as accept per regulator guidance; US states (California, Colorado, Connecticut, Texas and others): an opt-out of sale and sharing that honors the signal, and in California shows it was processed; per [templates/cookie-consent.md](../templates/cookie-consent.md) | the directive, the regulation, the state's statute and regulations | per place, added at SH3 mh1.3g or SH1 mh1.1e10 |

## How `compliance` reports

One line per rule per state: pass, fails (the clause and the change it needs), or "not checked"
with why. A rule marked [verify] is read at its source before a pass.
