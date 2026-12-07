# SH3 Legal and risk

Serves: both lines of `objective.md`. Short term: no lapsed entity filing, expired contract or
unowned trademark stops the work the 90 day line needs. Long term: the company the 12 month line
builds is one the owner actually owns, on paper, with its risks named and owned.
Runs in: every mode with SH3, at SH3 mh1.3h, and re-checked each quarter at SH3 mh4.1h. Entry:
`compliance-calendar.md` rows from SH3 mh1.3a to mh1.3e.
Agent: writer `operator` · checkers `compliance` (entity, IP and contract facts against their
primary sources), `critic`
Skills: `legal:legal-risk-assessment`, `legal:vendor-check` (each unverified until SH3 mh1.0f)
STOP: none; gates: filing anything, signing anything, sending a demand or a response to one

Licenses, permits and insurance live in the compliance map (SH3 mh1.3b); this file links them,
never lists them again.

## Input
- the state business registry record, the formation and ownership documents, the contracts
  folder, the stack map's domains, `org-map.md` (contractors), `compliance-map.md`,
  `vendors.md` (when vendors run) and `stack-security.md`, by path

## Do
- SH3 lr1 Write the entity: type, state of formation, every state it's registered to do business in, good standing as the registry shows it today with the date read, the registered agent, and the next annual report date (onto the compliance calendar).
- SH3 lr2 Write who owns the company: the owners and their shares, from the operating agreement or the cap table, and any agreement that governs a sale, a buyout or a new owner. Missing documents are listed as gaps.
- SH3 lr3 Write the contracts register: every customer master agreement, vendor contract, lease, loan and partnership, each with its parties, term, renewal date, notice period and how it ends. Renewal and notice dates go on the compliance calendar.
- SH3 lr4 Write what the company owns: its names and logos in use and whether each is registered (the trademark register, read on the date), its domains and whose account holds them, and whether every employee and contractor who made something for it signed an agreement that assigns that work to the company.
- SH3 lr5 Write open matters: any claim, dispute, demand letter, chargeback pattern or regulator notice, each with its date, its status and its owner.
- SH3 lr6 Write the risk register: the top five things that could stop the business (a key person, a single customer over a quarter of revenue, a lapsed policy from [mh1.3b](mh1.3-compliance-map.md), a vendor with no backup from [vd3](vendors.md), a data loss from [ss3](stack-security.md)), each with its likelihood, its cost if it happens, its owner and the one step that lowers it.
- SH3 lr7 Each quarter at SH3 mh4.1h, re-read lr1 to lr6 and list what changed.

## Output
- `<run>/sh3/legal-risk.md`: the entity and its good standing, ownership, the contracts
  register, what the company owns, open matters, the risk register, each quarter below

## Exit
- the entity's good standing is read from the state registry, with the date read
- every contract in the folder is on the register with its renewal and notice dates, and those dates are on the compliance calendar
- every name in use has a trademark status read from the register, every domain has an account owner, and every maker has a signed assignment or is listed as a gap
- every open matter has a status and an owner
- the risk register has five risks, each with a likelihood, a cost, an owner and one step that lowers it
- ownership lists every owner and share from a named document, or each missing document as a gap
- the registered agent and next annual report date are on the compliance calendar
- each quarter's re-read lists what changed
- licenses, permits and insurance are linked to mh1.3b, not listed again
- `compliance` passed lr1, lr3 and lr4 against their primary sources
- nothing was filed, signed or sent by the agent
