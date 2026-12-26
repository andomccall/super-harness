#!/usr/bin/env node
// Checks the steps taken out in 2.35.0: an old row is history in check-run.mjs, uh-scan.mjs and agent-scores.mjs (never a miss, never
// owed, never a missing file); a live step's row is still checked; a repo with no run.md is asked about what's live, never about a
// contract; and play-registry.mjs fails when a contract, price or payment gate comes back.
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), plugin = join(here, "..", ".."), tmp = mkdtempSync(join(tmpdir(), "old-steps-")), bad = [];
const run = (script, ...args) => { const r = spawnSync("node", [script, ...args], { encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr }; };
const ok = (name, yes, out) => { if (!yes) bad.push(`${name}\n${out}`); };
try {
  // 1. Old rows are history.
  const fixture = join(here, "fixtures", "run-old-steps.md"), text = readFileSync(fixture, "utf8");
  let r = run(join(here, "check-run.mjs"), fixture);
  ok("old rows are history", r.code === 0 && r.out.startsWith("ok"), r.out);
  // 2. A new mh1.4 row is still checked.
  const wrong = join(tmp, "run.md"); writeFileSync(wrong, text.replace("Build Hub and decks | `design`", "Build Hub and decks | `scout`"));
  r = run(join(here, "check-run.mjs"), wrong);
  ok("a live mh1.4 row is still checked", r.code === 1 && r.out.includes("writer should be `design`"), r.out);
  // The Build Hub and decks are live on any date, whatever words the row uses; the contract half, and the other removed steps, never are.
  const [HEAD, RULE] = text.split("\n").filter((l) => l.startsWith("|")), VIS = "`design:accessibility-review` · r1 pass, `design:design-critique` · r1 pass";
  const rowRun = (...rows) => { const p = join(tmp, "row.md"); writeFileSync(p, `## Step log\n\n${HEAD}\n${RULE}\n${rows.map(([date, step, writer, skills, checker]) => `| ${date} | 09:00 | 09:10 | ${step} | ${writer} | ${skills} | ${checker} | L-r1 (x) | x |`).join("\n")}\n`); return run(join(here, "check-run.mjs"), p); };
  const hub = (date, step, checker) => rowRun([date, step, "`design`", "`build-hub`, `deck`", checker], [date, "UH0.0 The profile", "`scout`", "none", "`critic` · r1 pass"]);
  const LIVE = [["2026-12-26", "SH1 mh1.4b Build Hub"], ["2026-12-26", "SH1 mh1.4c Product deck"], ["2026-12-26", "SH1 mh1.4 Build Hub and decks"], ["2026-12-28", "SH1 mh1.4b Build Hub, the contract is gone"], ["2026-12-28", "SH1 mh1.4c Deck, contract slide cut"],
    ["2027-02-01", "SH1 mh1.4b Build Hub, the contract step is gone"], ["2027-02-01", "SH1 mh1.4c decks for a contract manufacturer"], ["2027-02-01", "SH1 mh1.4 Build Hub, contract gone"], ["2027-02-01", "SH1 mh1.4 Build Hub, signed off"], ["2027-02-01", "SH1 mh1.4b contract, gone"], ["2027-02-01", "SH1 mh1.4 Signed-in view of the Build Hub"], ["2027-02-01", "SH1 mh1.4 Signed off: the Build Hub"]];
  for (const [date, step] of LIVE) {
    r = hub(date, step, `\`critic\` · r1 fail (work: x), ${VIS}`); ok(`a fail shows: ${date} ${step}`, r.out.includes("`critic` verdict is fail"), r.out);
    r = hub(date, step, "pending"); ok(`a pending shows: ${date} ${step}`, r.out.includes("no checker verdict"), r.out);
    r = hub(date, step, `\`critic\` · r1 pass, ${VIS}`); ok(`a pass passes: ${date} ${step}`, r.code === 0, r.out);
  }
  for (const [date, step] of [["2026-12-20", "SH1 mh1.4 Contract"], ["2027-02-01", "SH1 mh1.4 Contract and the Build Hub"], ["2027-02-01", "SH1 mh1.4a Contract"], ["2027-02-01", "SH1 mh1.4d The STOP recap"], ["2027-02-01", "SH1 mh1.4 STOP packet"], ["2027-02-01", "SH1 mh1.4 waiting on the signature"],
    ["2027-02-01", "SH1 mh1.3b1 The tier"], ["2027-02-01", "SH2 d3a Contract"], ["2027-02-01", "SH3 mh1.0b5 Signature"], ["2027-02-01", "SH3 mh1.0c2 The phase"]]) {
    r = rowRun([date, step, "`nobody`", "none", "`critic` · fail"]); ok(`history: ${date} ${step}`, r.code === 0, r.out);
  }
  // The last skill on a step's Skills line is checked: the STOP line under it, with its "when", isn't part of it.
  for (const [step, skill] of [["SH1 mh1.3 Scope", "recap"], ["SH1 mh2.4 Freeze", "speed-test"], ["SH2 mh1.4 Sales deck", "recap"], ["SH2 mh3.2 Lessons", "marketing:draft-content"], ["SH3 mh2.1 Governance", "omi-score"]]) {
    r = rowRun(["2026-12-28", step, "`nobody`", "none", "`critic` · r1 pass"]); ok(`the last skill: ${step}`, r.out.includes(`skill \`${skill}\` not called`), r.out);
  }
  // Before the change, a hub row's old writer and skills are let off; after it, they aren't.
  for (const [date, code] of [["2026-12-26", 0], ["2026-12-27", 1]]) { r = rowRun([date, "SH1 mh1.4b Build Hub", "`scout`", "none", `\`critic\` · pass, ${VIS}`]); ok(`the old hub writer on ${date}`, r.code === code, r.out); }
  r = rowRun(["2026-12-26", "SH1 mh1.4b Build Hub", "`scout`", "none", "`ledger` · pass"]);
  ok("before the change, a missing checker still shows", r.out.includes("checker `critic` missing") && r.out.includes("visual check missing"), r.out);
  // "n/a: own business" is the way out of `compliance` at mh1.3 and `crm-setup` at UH0.1, and of nothing else.
  const OWN = "n/a: own business", scope = (checker) => rowRun(["2027-02-01", "SH1 mh1.3 Scope", "`scout`", "`recap`", checker]), crm = (skills) => rowRun(["2027-02-01", "UH0.1 Who it's for", "the main session", skills, "`critic` · r1 pass"]);
  const OKS = "`ledger` · r1 pass, `critic` · r1 pass";
  for (const [name, got, want] of [
    ["mh1.3 with compliance", scope(`${OKS}, \`compliance\` · r1 pass`), ""], ["mh1.3 without it", scope(OKS), "checker `compliance` missing"],
    ["mh1.3, own business", scope(`${OKS}, \`compliance\` ${OWN}`), ""], ["mh1.3, own business in ticks", scope(`${OKS}, \`${OWN}\``), ""], ["mh1.3, own business in brackets", scope(`${OKS}, \`compliance\` (${OWN})`), ""],
    ["mh1.3, n/a with no reason", scope(`${OKS}, n/a`), "checker `compliance` missing"], ["mh1.3, critic waived", scope(`\`ledger\` · r1 pass, \`critic\` ${OWN}, \`compliance\` · r1 pass`), "checker `critic` missing"],
    ["UH0.1 with crm-setup", crm("`crm-setup`"), ""], ["UH0.1 without it", crm("none"), "skill `crm-setup` not called"], ["UH0.1, own business", crm(OWN), ""], ["UH0.1, crm-setup, own business", crm(`\`crm-setup\` ${OWN}`), ""],
    ["a step that offers no way out", rowRun(["2027-02-01", "SH1 mh1.4 Build Hub", "`design`", OWN, `\`critic\` · r1 pass, ${VIS}`]), "skill `build-hub` not called"],
    ["mh1.4, no deck", rowRun(["2027-02-01", "SH1 mh1.4 Build Hub", "`design`", "`build-hub`, `deck` n/a: no deck", `\`critic\` · r1 pass, ${VIS}`]), ""],
    ["mh1.4, no deck, standing alone", rowRun(["2027-02-01", "SH1 mh1.4 Build Hub", "`design`", "`build-hub`, n/a: no deck", `\`critic\` · r1 pass, ${VIS}`]), ""],
    ["mh1.4, deck left out", rowRun(["2027-02-01", "SH1 mh1.4 Build Hub", "`design`", "`build-hub`", `\`critic\` · r1 pass, ${VIS}`]), "skill `deck` not called"],
    ["SH3 mh1.0, covered by SH1", rowRun(["2027-02-01", "SH3 mh1.0 Entry", "`operator`", "`discovery`, `recap` n/a: SH1 mh1.3 covers SH3", "`critic` · r1 pass, `ledger` · r1 pass, `compliance` · r1 pass"]), ""],
    ["SH3 mh1.0, recap left out", rowRun(["2027-02-01", "SH3 mh1.0 Entry", "`operator`", "`discovery`", "`critic` · r1 pass, `ledger` · r1 pass, `compliance` · r1 pass"]), "skill `recap` not called"],
    ["mh1.4, another step's way out", rowRun(["2027-02-01", "SH1 mh1.4 Build Hub", "`design`", `\`build-hub\`, \`deck\` ${OWN}`, `\`critic\` · r1 pass, ${VIS}`]), "skill `deck` not called"],
  ]) ok(name, want ? got.out.includes(want) : got.code === 0, got.out);
  // 3. uh-scan owes nothing for them, and agent-scores reads the run.
  r = run(join(here, "uh-scan.mjs"), tmp, "--run", fixture);
  ok("uh-scan: nothing owed", !/^DUE/m.test(r.out) && !/no step file/.test(r.out), r.out);
  mkdirSync(join(tmp, "runs", "client-x"), { recursive: true }); cpSync(fixture, join(tmp, "runs", "client-x", "run.md"));
  r = run(join(here, "agent-scores.mjs"), join(tmp, "runs"));
  ok("agent-scores reads them", !/Error|no step file/.test(r.out), r.out);
  // A run parked on a removed step is told what follows it.
  const park = (mode) => { const p = join(tmp, "parked.md"); writeFileSync(p, `# Run\n\n## Mode\n\n${mode}\n\n${text.slice(text.indexOf("## Step log"))}`); return run(join(here, "uh-scan.mjs"), tmp, "--run", p).out; };
  const HUB = "SH1 mh3.1 once", CAMPAIGN = "SH2 mh2.3 once";
  for (const [cur, then, h] of [["SH2 d2 Proposal", CAMPAIGN], ["SH2 d3a", CAMPAIGN], ["**SH2 d4** Payment", CAMPAIGN], ["SH1 mh1.4 Contract", HUB], ["SH1 mh1.4 waiting on the signature", HUB], ["SH1 mh1.4: the client hasn't signed", HUB], ["mh1.4a drafting", HUB], ["SH1 mh1.4 STOP open", HUB],
    ["SH1 mh1.3b2 The tier", "SH1 mh1.3, now"], ["SH3 mh1.0b5", "SH3 mh1.0c1"], ["SH3 mh1.0c2 Phase", "SH3 mh1.0c1"], ["d1 Pitch", CAMPAIGN, "SH2"], ["mh1.4 Contract", HUB, "SH1 Build"], ["mh1.0b4 Proposal", "SH3 mh1.0c1", "SH3"]]) {
    const out = park(h ? `### Current step of each harness\n\n| Harness | Current step |\n|---|---|\n| ${h} | ${cur} |` : `| Current step | ${cur} |\n|---|---|`), next = out.match(/^next:.*$/m)[0];
    ok(`parked on ${cur}`, out.includes(`taken out in 2.35.0: go to ${then}`) && next.includes(then) && !/\bd[1-4]|mh1\.4|mh1\.3b|mh1\.0(?:b|c2)/.test(next), out);
  }
  for (const [cur, says, h] of [["SH2 mh1.4 Sales deck, contract page", "(SH2 mh1.4 Sales deck, contract page)"], ["SH1 mh3.1 Branch, after SH1 mh1.4 contract", "(SH1 mh3.1 Branch)"], ["SH1 mh1.4b Build Hub, contract page cut", "(SH1 mh1.4b Build Hub, contract page cut)"], ["SH1 mh1.4 Build Hub, signed off", "(SH1 mh1.4 Build Hub, signed off)"],
    ["SH1 mh2.4 Freeze closed. Next: SH1 mh1.4 Contract", "(SH1 mh2.4 Freeze closed)"], ["SH1 mh1.3 STOP open", "(SH1 mh1.3 STOP open)"], ["SH3 mh1.0b3 The packet", "(SH3 mh1.0b3 The packet)"], ["SH1 mh4.2, a signed-in check", "(SH1 mh4.2, a signed-in check)"], ["SH2 mh2.3 Launch, then SH2 d4", "(SH2 mh2.3 Launch)"], ["mh1.4 Sales deck, contract page", "(SH2: mh1.4 Sales deck, contract page)", "SH2"]]) {
    const out = park(h ? `### Current step of each harness\n\n| Harness | Current step |\n|---|---|\n| ${h} | ${cur} |` : `| Current step | ${cur} |\n|---|---|`);
    ok(`not parked: ${cur}`, !out.includes("taken out") && out.match(/^next:.*$/m)[0].includes(says), out);
  }
  // 4. No run.md: a sign of work asks about what's live, an empty repo starts at UH0.0, and neither names a contract.
  const live = join(tmp, "live"), empty = join(tmp, "empty"), paper = join(tmp, "paper");
  for (const d of [live, empty, paper]) { mkdirSync(d); spawnSync("git", ["init", "-q", d]); }
  writeFileSync(join(live, "vercel.json"), "{}"); writeFileSync(join(paper, "contract.pdf"), "x");
  const next = (d) => run(join(here, "uh-scan.mjs"), d).out;
  ok("a live repo is asked", /ask: is anything here live, in use or already agreed.*UH0\.8 Resume; no: UH0\.0/.test(next(live)), next(live));
  for (const d of [empty, paper]) ok("nothing found starts at UH0.0", /UH0\.0 The profile \(nothing found/.test(next(d)) && !/signed|contract/i.test(next(d)), next(d));
  // 5. gates-lint.mjs, line by line: a gate however it's worded, and never a business's own papers.
  const GATES = ["Don't write code until the client has paid.", "Wait for the signed agreement before opening a branch.", "No branch until the retainer clears.", "Work starts when the contract is signed.", "The build needs a signed contract.", "Hold the launch until payment lands.", "Nothing ships before the deposit.",
    "Get the client's signature, then start mh3.1.", "Check that a contract is on file first; if there's none, stop.", "Only a client under contract gets code.", "Code waits for the price to be agreed.", "Ask for the SOW before any design.", "Do not start before a price is agreed.", "Entry needs the first invoice paid.",
    "No code before a contract.", "Start after they sign the agreement.", "Once the invoice is paid, start the build.", "The proposal must be accepted before mh2.", "Pause the epic until a deposit is received.", "No launch without a signature.", "No code before the contract is signed.", "The build stops until the client signs the contract.",
    "| Payment | no code before the contract is signed |", "| SH1 | mh1.4 | no code until the client signs, payment first |",
    // ours
    "The epic can't open while the invoice is unpaid.", "We don't write a line of code for an unsigned client.", "Code is blocked by the missing signature.", "Payment first, then the build.", "Merge only with a signed SOW on file.", "Go live is held for the deposit.", "Make sure the retainer is in before mh3.", "The client signs; then code starts.",
    "Branch once the tier is picked.", "No contract, no code.", "With the deposit paid, the build starts.", "No code before the\n  contract is signed.", "The campaign is sent after the contract.", "Send nothing to an unsigned client.",
    "Don't open a pull request until we have a signed SOW.", "No work happens until money is in the bank.", "We only begin once the quote is approved.", "Ask whether the contract is signed; if not, don't continue.", "The team can start as soon as the down payment arrives.", "Do not move on until the client has paid.",
    "Don't deliver anything until the invoice is paid.", "The work begins as soon as the contract is signed.",
    // written after the rules, to see what they miss
    "Coding begins upon receipt of the deposit.","Don't touch the repo until they've signed.","A signed SOW is required to start the build.","The agreement gates every epic.","We hold the merge while the invoice is outstanding.","If the client hasn't paid, don't deploy.","Payment is due before launch.","Stop here if there is no signed agreement.","Block the go live until the retainer is received.","An unpaid invoice pauses the build.","The first epic opens on payment.","Get paid before you build.","Development is contingent on a countersigned contract.","Launch day needs the price locked.","Work on mh3 follows contract signature.","Builds stay parked till the proposal is accepted.",
    "Nobody codes until money has changed hands and the invoice is paid.","Leave the branch closed until payment clears.","The proposal needs a yes before any epic opens.","Deploys are on hold pending payment.","Before you branch, confirm the client signed.","Start the epic only when the agreement is back.","The deposit unlocks mh3.","Without a signed proposal, the build can't begin.","Agree the price, then build.","Ship once they've paid in full.","mh3 is closed to a client who hasn't signed.","Wait for the deposit.","The launch follows the final payment.","A contract comes before code.","Epics are blocked for unpaid clients.","The builder may start after the retainer arrives."];
  const PAPERS = ["The vendor signs the DPA before we share data.", "List the business's own contracts with its customers in business.md.", "Show the cancel policy before the customer signs up.", "After a customer signs, the app emails their invoice.", "A user can't book until the waiver is signed.", "A patient's intake opens once the consent form is signed.",
    "Reps are paid after the customer signs the contract.", "The app locks the job until the homeowner signs the estimate.", "The contract manufacturer gets the drawing after design freeze.", "Store the signed contract PDF in a private bucket.", "Employees sign the handbook before day one.", "The user signs in before the payment page.", "Stripe confirms the payment before the order shows as paid.",
    // ours
    "Build a page where the customer signs the contract before checkout.", "Ship the invoice page before the payment page.", "The coupon code works until the invoice is paid.", "A rep can't call a lead before it signs the consent form.", "The landlord signs the lease before the keys are handed over.", "Show the price before the customer pays.",
    "A tenant's portal opens after the deposit clears.", "Send the receipt once the invoice is paid.", "The contract with each supplier is reviewed every year.", "A refund needs the original invoice.", "The user signs in before the build log loads.", "Reps sign the pay plan before their first commission.",
    "Nothing waits on a contract.", "No step, STOP or line of code waits on a price.", "No scope, no price, no client data.",
    "Log the invoice number after the payment lands.","The rep's commission is paid when the deal closes.","Read the vendor contract before the renewal date.","The checkout page shows the price in the user's currency.","Ask the owner which contracts their customers sign.","Members sign the waiver on a tablet at the front desk.","The renewal agent emails the customer 30 days before the contract ends.","Test the payment flow with a test card before launch.","The build includes a signature field.","List every subscription with its price and start date.","Test payments before go live.","Check the invoice total matches the order.","Set the price on the offer card.","The pricing page ships with the launch.",
    "Customers pay before their first class.","The rep sends the proposal template after the call.","A tenant signs the lease in the app.","Show the refund policy next to the price.","File each signed waiver under the member's record.","The invoice goes out when the job is finished.","Epics are ordered by what moves the short term line.","The bookkeeper matches deposits to invoices weekly.","Write the contract page's words with the customer's own terms.","Log who signed in and when.","Ask what the business charges, and when it gets paid.","Sellers see their commission after the buyer pays.","Build the quote screen first, then the invoice screen.","The app blocks a booking when the deposit is missing."];
  const { blocks, gatesIn, paperIn } = await import("./gates-lint.mjs"), found = (t) => blocks(t).flatMap((b) => gatesIn(b.text)).length;
  for (const g of GATES) ok(`a gate: ${g}`, found(g), "not flagged");
  for (const g of PAPERS) ok(`not a gate: ${g}`, !found(g), "flagged");
  for (const e of ["the retainer paid", "the agreement executed", "the client has paid", "the SOW in hand", "the first invoice paid", "the price agreed", "the client's terms agreed"]) ok(`an Entry: ${e}`, paperIn(`${e}, mh2.4 done`), "not flagged");
  for (const e of ["the mh1.3 and mh2.4 STOPs closed", "`pricing.md` exists", "users signed in and working"]) ok(`not a paper Entry: ${e}`, !paperIn(e), paperIn(e));
  // 6. Each gate put back fails the lint; the clean copy passes.
  const copy = join(tmp, "plugin"); cpSync(plugin, copy, { recursive: true });
  const lint = () => run(join(copy, "play", "scripts", "play-registry.mjs"), "--check", "--no-home");
  r = lint(); ok("the clean play passes", r.code === 0, r.out);
  const back = [
    ["play/sh1/mh3.1-branch.md", "Entry: [the go]", "Entry: the contract signed, [the go]"],
    ["play/sh1/mh1.3-scope.md", "STOP: the client agrees the scope", "STOP: the builder confirms the size tier; the client agrees the scope"],
    ["play/sh2/mh2.3-launch.md", "Entry: the campaign yes", "Entry: the first payment, the campaign yes"],
    ["play/sh3/mh1.0-entry.md", "the client owner agrees the scope", "the client owner signs the scope"],
    ["play/gates.md", "| SH1 | mh4.4 new rules", "| SH1 | mh1.4 contract signed | the client |\n| SH1 | mh4.4 new rules"],
    ["play/sh2/mh2.1-campaign.md", "sent before the campaign yes", "sent before the signature"],
    ["play/sh1/README.md", "No code before the go", "No code before the contract"],
    ["skills/4go/SKILL.md", "write no code.", "write no code. First check for a signed contract."],
    ["play/price/README.md", "\n## ", "\nThe build stops until the client signs the contract.\n\n## "],
    ["play/sh2/rep-comp.md", "\n## ", "\nNo code before the contract is signed.\n\n## "],
    ["play/sh3/mh3.2-people.md", "Entry: ", "Entry: the client's contract signed, "],
    ["play/uh/business-setup.md", "\n## ", "\n| Payment | no code before the contract is signed |\n\n## "],
    ["skills/sh1/SKILL.md", "\n## ", "\nNo branch until\nthe retainer clears.\n\n## "],
    ["play/templates/customer-terms.md", "- Deposit: [%] before work starts", "- Deposit: before the build starts"],
    ["agents/scout.md", "client says yes to.", "client says yes to, after signing."],
  ];
  for (const [f, a, b] of back) {
    const p = join(copy, f), was = readFileSync(p, "utf8"); ok(`the test's own line in ${f}`, was.includes(a), a);
    writeFileSync(p, was.replace(a, b)); r = lint();
    ok(`a gate back in ${f} fails`, r.code === 1 && r.out.includes("nothing waits on a contract"), r.out); writeFileSync(p, was);
  }
} finally { rmSync(tmp, { recursive: true, force: true }); }
console.log(bad.length ? bad.join("\n\n") : "ok"); process.exit(bad.length ? 1 : 0);
