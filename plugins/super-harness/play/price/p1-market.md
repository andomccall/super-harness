# P1 Market prices

Serves: the short term line in `objective.md`: an offer priced off the market sells sooner than
one priced from a guess.
Runs in: see [README.md](README.md) § Where it runs. Entry: UH0.0h competitor table.
Agent: writer `marketer` in SH2, `scout` in SH1 · checker `critic`, `ledger`
Skills: none (web search; Apify actors for pages that need them)
STOP: none

## Input
- `profile.md` (UH0.0h competitors, UH0.0d the client's price signals), `interview.md`

## Do
- P1a Take the 3 to 5 competitors from UH0.0h. Add any the client named at the interview.
- P1b For each: every public plan's name, price, basis (per project, per month, per seat, per use, per result, retainer), what's in it, setup fees, contract length, guarantee, the pricing page link, the date read.
- P1c Write "not public" with the link checked when a price isn't shown. Never estimate.
- P1d Put the client's current price as the first row, from their site, a past invoice or `interview.md`, with its source.
- P1e Write the band: lowest, median and highest, for each basis that has at least 3 public figures.
- P1f Convert mixed bases to one unit the buyer feels (a month, a job, a seat), showing the math.
- P1g Fewer than 3 public figures on any basis: write "no band" and the reason; P3 then places prices on cost and value only.

## Output
- `pricing.md` § Market: the price table and the band

## Exit
- at least 3 competitors plus the client's row, each figure with a link and a date, or "not public"
- each band names its basis and has at least 3 figures, or reads "no band" with its reason
- every conversion shows its math (`ledger`)
- `critic` opened two links and the figures matched the page that day
