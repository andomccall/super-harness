# UH0.0 The profile

Serves: both lines in `objective.md`, before there is one: the first call starts from what's
public, so the meeting goes straight to what only the client knows.
Runs in: every run, every mode, first (unless [UH0.8](uh0.8-resume.md) marked it met or past), before the CRM record. Entry: a company name and its site
or one public link.
Agent: writer `scout` (public sources only; never signs in, never contacts anyone) · checker `critic`
Skills: none (Apify actors for social counts)
STOP: none

## Input
- the lead: company name, its site or one public link, how they came in

## Do
- UH0.0a The company: what they sell, to whom, where, how long, headcount band, ownership. Each fact with its source link.
- UH0.0b The team: owners and leaders by name and role, from the site and LinkedIn. Public profiles only.
- UH0.0c Reviews: Google, Yelp, BBB and the vertical's own sites. Count, average, trend, the three praise themes and three complaint themes, quoted short with links.
- UH0.0d Positioning: their headline promise, offer, price signals, and who they say they serve, in their own words.
- UH0.0e Brand and visual identity: logo, palette (hex from the site), type, photo style, tone of voice. Save the logo file from the site (SVG first, else the largest PNG). Screenshot the home page at 1280 and 375.
- UH0.0f Archetype: one brand archetype with the two lines of evidence for it, and the gap between it and how reviews describe them.
- UH0.0g Social reach: each account, followers, posting rate in the last 90 days, best post. Counts come from a scrape or the page, dated; never estimated.
- UH0.0h Competitors: 3 to 5 in the same market and area, each on c, d, e and g, in one table with the client as the first row.
- UH0.0h2 Competitor prices: each public plan's name, price, basis and what's in it, with the link and the date read; "not public" is a value. P1 of [price and terms](../price/README.md) builds on this table.
- UH0.0i Software they show in public: booking, chat, forms, review widgets, site builder, CRM tells in the page source. This seeds the UH0.5 stack map.
- UH0.0j Write 3 to 5 openings: where the public record shows a problem software or marketing could fix, each tied to a line above. No price, no pitch. A price that's hidden, a quote only, or far off the competitors' is an opening.
- UH0.0k Mark every fact not found [unknown]. Never invent a number.

## Output
- `docs/clients/<slug>/profile.md`, linked from the CRM record made at UH0.1

## Exit
- every fact carries a source link and a date
- the competitor table has at least 3 rows on the same measures as the client
- every competitor has its prices or "not public", each with a link and a date
- no private source used, no one contacted, nothing signed into
- the openings each point at a line in the profile
