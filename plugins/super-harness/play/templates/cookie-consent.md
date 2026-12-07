# Template: cookie and tracking consent

For every app or site a build ships that stores anything beyond what it strictly needs to work
(analytics, ads, session replay, chat widgets, embedded video). Written at SH1 mh1.1e10 with the
fine print, checked by `compliance` against [terms compliance](../price/terms-compliance.md) T9.
Light theme, the build's picked look, and the two design rules ([design rules](../design-rules.md)).

## The banner
- Three buttons, the same size and weight: **Accept all**, **Reject all**, **Customize**.
- One line: "We use cookies to run this site and, if you agree, to measure it and improve it." and a link to the cookie policy.
- Shown on the first visit, before any non-essential cookie or tracker loads. Nothing optional fires until the visitor chooses.

## Customize
| Category | What it covers | Default |
|---|---|---|
| Necessary | sign-in, security, the consent choice itself | always on, can't be turned off |
| Analytics | traffic and usage measurement | off |
| Marketing | ads, retargeting, social pixels | off |
| Functional | chat widgets, embedded video, saved preferences | off |

Save, then close. The visitor can change it any time from a "Cookie settings" link in the footer.

## Rules the build follows
- Store the choice with its time and the policy version, and ask again when the categories change. Re-asking after 12 months is common practice, not a legal rule; regulators such as the CNIL suggest about 6 months.
- Honor the browser's Global Privacy Control signal as a valid opt-out of sale and sharing, and since 1 January 2026 show that it was processed (California, 11 CCR 7025, current text at cppa.ca.gov). Colorado, Connecticut and Texas also require honoring universal opt-out signals.
- When the business sells or shares personal information and meets a state law's thresholds (California and others, T8), show a site-wide "Do Not Sell or Share My Personal Information" link in the footer.
- UK: since 5 February 2026 (DUAA 2025), first party statistics cookies may be set without consent, with notice and an opt-out. Reject as easy as accept comes from regulator guidance (EDPB, CNIL, ICO), and the build follows it everywhere.
- List every cookie and tracker in the cookie policy: its name, who sets it, what for, how long it lasts.
- A site that stores only necessary cookies writes that in the policy and shows no banner.

## Checks
- The verb sweep includes "change my cookie choices" (SH1 mh1.2c).
- At SH1 mh3.4, load the live site in a fresh browser and confirm no optional tracker fires before a choice, and that Reject all keeps them off.
