#!/usr/bin/env node
// Checks uh-scan.mjs's SH4 rows on runs made here: due from the day delivery starts, a merge or the
// close, never from a contract; "never run" once one is due; a failed or pending row doesn't count; a
// quarter ends on SH1 mh4.4; software live before its run owes its first sweeps now; our own run needs
// no client; nothing recurs after closing access.
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), tmp = mkdtempSync(join(tmpdir(), "uh-scan-")), bad = [];
const TODAY = "2027-06-30"; // fixed, so the label cutoff and the calendar never move under a case
const ago = (n) => new Date(Date.parse(TODAY) - n * 864e5).toISOString().slice(0, 10);
const HEAD = "| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |\n|---|---|---|---|---|---|---|---|---|";
const line = ([n, step, checker = "`critic` · r1 pass"]) => `| ${typeof n === "string" ? n : ago(n)} | 09:00 | 09:10 | ${step} | \`x\` | none | ${checker} | none | next ${ago(-30)} |`;
const build = [[301, "SH1 mh3.1 Branch"], [300, "SH1 mh3.3 Merge"]];
const LIVE = `# Resume\n\n## Steps\n\n| Step | State | Evidence |\n|---|---|---|\n| SH1 mh3.3 Merge | met | the PR, ${ago(500)} |\n| SH1 mh3.4 Deploy | met | the live URL, ${ago(9)} |\n| SH1 mh4.2 Security sweep | owed | none on file ${ago(9)} |\n`;
const closed = [...build, [200, "SH1 mh4.4 Upskill"]], Q = "SH1 mh4.4 Upskill, quarter 2027-Q2";
const cases = {
  "only a contract signed": ["", [[100, "SH1 mh1.4 STOP: yes", "none"], [100, "SH2 d3 STOP: yes", "none"]], ["INFO nothing being", "INFO no merged", "INFO waits on"]],
  "delivery started last week": ["", [[7, "SH2 mh2.3 Launch"]], ["INFO none yet", "INFO no merged", "INFO none yet"]],
  "no software, never run": ["", [[100, "SH3 mh1.1 Org map"]], ["DUE never run", "INFO no merged", "DUE never run"]],
  "a build not closed": ["", build, ["DUE never run", "DUE never run", "INFO waits on"]],
  "closed, never a quarter": ["", [...build, [250, "SH1 mh4.2 Security sweep"], [240, "TU The true-up"], [200, "SH1 mh4.4 Upskill"], [3, "SH4 mh1.5 Check-in, month 2027-01"]], ["INFO last", "DUE last", "DUE never run"]],
  "all current": ["", [...build, [200, "SH1 mh4.4 Upskill"], [21, "SH1 mh4.2 Security sweep, quarter 2027-Q1"], [20, "SH1 mh4.4 Upskill, quarter 2027-Q1"], [4, "TU The true-up, month 2027-01"], [3, "SH4 mh1.5 Check-in, month 2027-01"]], ["INFO last", "INFO last", "INFO last"]],
  "a failed row and a pending one": ["", [...build, [200, "SH1 mh4.4 Upskill"], [20, "SH1 mh4.4 Upskill, quarter 2027-Q1", "`critic` · r1 fail (work: a leak left out)"], [4, "TU The true-up, month 2027-01", "pending"], [40, "SH4 mh1.5 Check-in, month 2026-12"]], ["DUE last", "DUE never run", "DUE never run"]],
  "a quarter that stopped at the sweep": ["", [...build, [200, "SH1 mh4.4 Upskill"], [20, "SH1 mh4.2 Security sweep, quarter 2027-Q1"], [19, "The process, quarter 2027-Q1"]], ["DUE never run", "DUE never run", "DUE never run"]],
  "no software, a quarter done": ["", [[100, "SH2 mh2.3 Launch"], [5, "The process, quarter 2027-Q1"], [4, "SH1 mh4.4 Upskill, quarter 2027-Q1"]], ["DUE never run", "INFO no merged", "INFO last"]],
  "live before its run file": ["", [[9, "UH0.8 Resume"]], ["DUE never run", "DUE never run, and owed now", "INFO counts from"], LIVE, ["DUE never run, and owed now", "DUE never run, and owed now"]],
  "live before its run file, swept a quarter ago": ["", [[100, "SH1 mh4.1 Code and speed sweep"], [99, "SH1 mh4.2 Security sweep"], [9, "TU The true-up"]], ["DUE never run", "INFO last", "DUE never run"], LIVE, ["INFO last", "INFO last"]],
  "live before its run file, a fix shipped since": ["", [[100, "SH1 mh4.1 Code and speed sweep"], [99, "SH1 mh4.2 Security sweep"], [98, "SH1 mh3.3 Merge, a fix"], [9, "TU The true-up"]], ["DUE never run", "INFO last", "DUE never run"], LIVE, ["INFO last", "INFO last"]],
  "live before its run file, a fix shipped mid sweep": ["", [[10, "SH1 mh4.1 Code and speed sweep"], [9, "SH1 mh3.3 Merge, a fix"]], ["DUE never run", "DUE never run, and owed now", "INFO counts from"], LIVE, ["INFO last", "DUE never run, and owed now"]],
  "live before its run file, a new build closed since": ["", [[99, "SH1 mh4.2 Security sweep"], [50, "SH1 mh3.3 Merge, a new page"], [40, "SH1 mh4.4 Upskill"]], ["DUE never run", "DUE never run, and owed now", "DUE never run"], LIVE],
  // One case per finding: [mode, rows, check-in, true-up and quarter rows, resume.md, sweep rows, words in the output].
  "a fail by one checker, passes by the others": ["", [...closed, [5, Q, "`critic` · r1 fail (work: x); `ledger` · r1 pass"], [4, "TU The true-up", "`review` · r1 fail (work: x), `critic` · r1 pass"], [3, "SH4 mh1.5 Check-in", "`critic` · r1 fail (work: long); `ledger` · r1 pass; `compliance` · r1 pass"], [6, "SH1 mh4.2 Security sweep", "`review` · r1 fail (work: x); `compliance` · r1 pass"]], ["DUE never run", "DUE never run", "DUE never run"], "", ["INFO no passed", "INFO no passed"]],
  "a pass inside a nested reason": ["", [...closed, [5, Q, "`critic` · r1 fail (work: a (b) pass c)"]], ["DUE never", "DUE never", "DUE never"]],
  "a fail its fix round closes, the other checker's pass kept": ["", [...closed, [6, Q, "`critic` · r1 fail (work: x); `ledger` · r1 pass"], [5, `Fix round 2: ${Q}`, "`critic` · r2 pass"]], ["DUE never", "DUE never", "INFO last"]],
  "a named checker with no verdict": ["", [...closed, [5, Q, "`critic` · r1 pass; `ledger` · read it"]], ["DUE never", "DUE never", "DUE never"]],
  "labels from before 2.33.0": ["", [["2026-08-01", "SH1 mh3.3 Merge"], ["2026-12-20", "SH4 mh1.4 Cadence"], ["2026-12-21", "SH4 mh2.4 Check-in"], ["2026-12-25", "SH4 mh4.3 Root cause"]], ["DUE never run", "DUE never run", "INFO waits on"]],
  "steps only mentioned": ["", [...build, [200, "SH1 mh4.3 Post mortem, feeds SH1 mh4.4"], [9, "Prep note for SH4 mh2.4"], [8, "The draft, before SH4 mh1.5"]], ["DUE never run", "DUE never run", "INFO waits on"]],
  "no software, SH1 mentioned and an SH3 range": ["", [[100, "SH3 mh1.1 to mh1.4 The maps"], [90, "SH3 mh2.1 Governance, from SH1 mh2.1"]], ["DUE never run", "INFO no merged", "DUE never run"]],
  "ranges and lists": ["", [[9, "SH1 mh4.1 to mh4.3 The close"], [5, "TU1 to TU9 The true-up"]], ["DUE never run", "INFO last", "INFO none yet"], LIVE, ["INFO last", "INFO last"]],
  "a list of two sweeps": ["", [[9, "SH1 mh4.1, mh4.2 The sweeps"], [5, "TU1 The window"]], ["DUE never run", "DUE never run, and owed now", "INFO none yet"], LIVE, ["INFO last", "INFO last"]],
  "our own run named in a sentence": ["A client's product. Our machines are in our own run, not here.", closed, ["DUE never", "DUE never", "DUE never"]],
  "met in bold, the State column moved": ["", [], ["DUE never run", "DUE never run, and owed now", "INFO counts from"], `## Steps\n\n| Step | Evidence | State |\n|---|---|---|\n| SH1 mh3.1 to mh3.4 | the PR, ${ago(500)} | **met** |\n`, ["DUE never run", "DUE never run"]],
  "met with no date": ["", [], ["INFO being delivered from a date", "DUE never run, and owed now", "INFO counts from"], "## Steps\n\n| Step | State | Evidence |\n|---|---|---|\n| SH1 mh3.4 Deploy | met | the live URL |\n| SH1 mh4.1 Speed sweep | met | sweep.md |\n", ["INFO met in resume.md with no date", "DUE never run"], '"SH1 mh3.4 Deploy" is met with no date'],
  "owed, though its evidence says met": ["", [], ["INFO nothing", "INFO no merged", "INFO nothing"], `## Steps\n\n| Step | State | Evidence |\n|---|---|---|\n| SH1 mh3.3 Merge | owed | met with the owner ${ago(5)} | met |\n`],
  "an impossible date": ["", [...closed, ["2027-13-45", Q], ["2027-02-31", "TU The true-up"]], ["DUE never", "DUE never", "DUE never"], "", undefined, 'not a date: "2027-13-45"'],
  "a date still to come": ["", [...closed, ["2099-01-01", Q]], ["DUE never", "DUE never", "DUE never"], "", undefined, 'a date still to come: "2099-01-01"'],
  "a STOP's yes over a fail": ["", [...closed, [5, `${Q}, STOP: yes`, "`critic` · r1 fail (work: x)"]], ["DUE never", "DUE never", "DUE never"]],
  "a STOP's yes after a fail left open": ["", [...closed, [6, Q, "`critic` · r1 fail (work: x)"], [5, `${Q}, STOP: yes`, "none"]], ["DUE never", "DUE never", "DUE never"]],
  "a STOP's yes after the pass": ["", [...closed, [6, Q], [5, `${Q}, STOP: yes`, "none"]], ["DUE never", "DUE never", "INFO last"]],
  "a failed re-run reopens its quarter": ["", [...closed, [6, Q], [5, `${Q}, re-run`, "`critic` · r2 fail (work: x)"]], ["DUE never", "DUE never", "DUE never"]],
  "the tag first, a pipe in the cell": ["", [...closed, [5, "Quarter 2027-Q2: SH1 mh4.4 Upskill a \\| b"]], ["DUE never", "DUE never", "INFO last"]],
  "a quarter row never closes a build": ["", [...build, [150, "SH1 mh4.4 Upskill, quarter 2027-Q1"]], ["DUE never", "DUE never", "DUE last"]],
  "a quarter in, no build closed": ["", [...build, [150, "SH1 mh4.4 Upskill, quarter 2027-Q1"], [140, "SH1 mh4.4 Upskill, quarter 2027-Q1, re-run", "`critic` · r2 fail (work: x)"]], ["DUE never", "DUE never", "INFO waits on"]],
  "a failed merge starts no true-up": ["", [[100, "SH1 mh3.3 Merge", "`review` · r1 fail (work: x)"]], ["DUE never", "INFO no merged", "INFO waits on"]],
  "access closing that failed": ["", [...closed, [90, "SH4 mh2.4 Closing access", "`critic` · r1 fail (work: a key left)"]], ["DUE never", "DUE never", "DUE never"]],
  "work again after access closed": ["", [...closed, [150, "SH4 mh2.4 Closing access"], [100, "SH1 mh3.1 Branch E5", "`review` · r1 fail (work: x)"]], ["DUE never", "DUE never", "DUE never"]],
  "an open re-check is no full true-up": ["", [...build, [40, "TU The true-up, month 2027-05"], [5, "TU open, month 2027-06"], [4, "TU, open"], [3, "TU The true-up, open"], [2, "Fix round 2: TU (open)"]], ["DUE never", "DUE last", "INFO waits on"]],
  "a true-up of some lanes": ["", [...build, [6, "TU only mail, calls, month 2027-06"], [5, "TU The true-up, only design"], [4, "TU, /trueup mail calls"]], ["DUE never", "DUE never run", "INFO waits on"]],
  "a whole range, open only": ["", [...build, [5, "TU0 to TU9 open"], [4, "TU0 to TU9 only mail"]], ["DUE never", "DUE never run", "INFO waits on"]],
  "a whole range, in full": ["", [...build, [5, "TU0 to TU9 The true-up"]], ["DUE never", "INFO last", "INFO waits on"]],
  "only open re-checks": ["", [...build, [5, "TU open"]], ["DUE never", "DUE never run", "INFO waits on"]],
  "a full true-up beside a failed open one": ["", [...build, [6, "TU The true-up, month 2027-06"], [5, "TU open, month 2027-06", "`critic` · r1 fail (work: x)"]], ["DUE never", "INFO last", "INFO waits on"]],
  "a full true-up that names open PRs": ["", [...build, [6, "TU The true-up, open PRs listed"]], ["DUE never", "INFO last", "INFO waits on"]],
  "an old check-in logged after the cutoff": ["", [...closed, [90, "SH4 mh2.4 Check-in"]], ["DUE never", "DUE never", "DUE never"]],
  "a closed access whose re-run fails": ["", [...closed, [90, "SH4 mh2.4 Closing access"], [40, "SH4 mh2.4 Closing access, re-run", "`critic` · r2 fail (work: a key still works)"]], ["DUE never", "DUE never", "DUE never"]],
  "a closed access whose quarter re-run fails": ["", [...closed, [90, "SH4 mh2.4 Closing access"], [40, "SH4 mh2.4 Closing access, quarter 2027-Q2", "`critic` · r1 fail (work: a key still works)"]], ["DUE never", "DUE never", "DUE never"]],
  "a failed closing re-run, then its fix": ["", [...closed, [90, "SH4 mh2.4 Closing access"], [40, "SH4 mh2.4 Closing access, re-run", "`critic` · r2 fail (work: a key still works)"], [39, "Fix round 3: SH4 mh2.4 Closing access", "`critic` · r3 pass"]], [`INFO access closed ${ago(39)}`, "INFO access closed", "INFO access closed"]],
  "a failed old check-in never reopens access": ["", [...closed, [90, "SH4 mh2.4 Closing access"], [40, "SH4 mh2.4 Check-in", "`critic` · r1 fail (work: long)"]], ["INFO access closed", "INFO access closed", "INFO access closed"]],
  "closing access that mentions the check-in": ["", [...closed, [90, "SH4 mh2.4 Closing access and the last check-in"]], ["INFO access closed", "INFO access closed", "INFO access closed"]],
  "access closed": ["", [...build, [90, "SH4 mh2.4 Closing access"]], ["INFO access closed", "INFO access closed", "INFO access closed"]],
};
for (const [name, [mode, rows, want, resume, sweeps, says]] of Object.entries(cases)) {
  if (sweeps) want.push(...sweeps);
  const dir = join(tmp, name.replace(/\W+/g, "-"));
  mkdirSync(dir);
  writeFileSync(join(dir, "run.md"), `# Run\n\n## Mode\n\n${mode}\n\n## Step log\n\n${HEAD}\n${rows.map(line).join("\n")}\n`);
  if (resume) writeFileSync(join(dir, "resume.md"), resume);
  const out = spawnSync("node", [join(here, "uh-scan.mjs"), dir, "--today", TODAY, "--claude", tmp], { encoding: "utf8" }).stdout.split("\n");
  if (says && !out.some((l) => l.includes(says))) bad.push(`${name}: "${says}" not said`);
  if (out.some((l) => /NaN/.test(l))) bad.push(`${name}: NaN days`);
  ["SH4 mh1.5 Check-in", "TU True-up", "SH4 Quarter pass", ...(sweeps ? ["SH1 mh4.1 Speed sweep", "SH1 mh4.2 Security sweep"] : [])].forEach((label, i) => {
    const got = (out.find((l) => l.slice(6).startsWith(label)) || "no row").replace(label, "").replace(/\s+/g, " ");
    if (!got.startsWith(want[i])) bad.push(`${name}, ${label}: got "${got}", want "${want[i]}"`);
  });
}
// Our own run beside a product's run, alone, in the firm's repo, and missing: [the runs, does the repo
// look like the firm's, our row, the product's quarter row, words in the next: line].
const LINK = "linked";
const OWN = join("docs", "sh", "runs", "own", "run.md"), log = (mode, rows) => `# Run\n\n## Mode\n\n${mode}\n\n## Step log\n\n${HEAD}\n${rows.map(line).join("\n")}\n`;
const product = log("", build), ours = (...rows) => log("Our own run", rows);
const scored = [5, "The agents, quarter 2027-Q1", "none, a script"], old = [100, "The agents, quarter 2026-Q4", "none, a script"];
for (const [name, files, firm, own, theirs, next, args = []] of [
  ["a product's run and our own", { "run.md": product, [OWN]: ours(scored) }, false, "INFO last", "INFO waits on", "the run's current step"],
  ["a product's run and our own, due", { "run.md": product, [OWN]: ours(old) }, false, "DUE last", "INFO waits on", "our own machines is due too"],
  ["a product's run and no run of ours", { "run.md": product }, false, "INFO no docs/sh/runs/own/run.md here: in our private repo, /sh4 quarter", "INFO waits on", "the run's current step"],
  ["our own run alone isn't the product's", { [OWN]: ours() }, false, "DUE never run, and owed now", "no row", "UH0.0 The profile"],
  ["our own run in the firm's repo", { [OWN]: ours([6, "Stack security, quarter 2027-Q1"], scored) }, true, "INFO last", "no row", "pass --run"],
  ["our own scores still running", { [OWN]: ours(old, [5, "The agents, quarter 2027-Q1", "pending"]) }, true, "DUE last", "no row", "our own machines is due too"],
  ["the firm's repo, no run of ours", {}, true, "DUE never run: no docs/sh/runs/own/run.md", "no row", "/sh4 quarter makes that run"],
  ["the live case, everything in order", { "run.md": log("", [[99, "UH0.8 Resume"]]), "resume.md": LIVE }, false, "INFO no docs", "INFO counts from", "with SH1 mh4.1, then SH1 mh4.2, then TU, then SH4 mh1.5 due beside it"],
  ["the live case, a quarter due too", { "run.md": log("", [[99, "SH1 mh4.2 Security sweep"]]), "resume.md": LIVE }, false, "INFO no docs", "DUE never run", "with SH1 mh4.1, then TU, then SH4 mh1.5, then the SH4 quarter pass due beside it"],
  ["our own quarter with no tag", { [OWN]: ours([5, "The agents", "none, a script"]) }, true, "DUE never run", "no row", "our own machines is due too"],
  ["our own scores that failed", { [OWN]: ours([5, "The agents, quarter 2027-Q2", "`critic` · r1 fail (work: x)"]) }, true, "DUE never run", "no row", "our own machines is due too"],
  ["our own run by a linked path, its Mode left blank", { [OWN]: log("", [old]) }, true, "DUE last", "no row", "the quarter pass on our own machines due beside it", ["--run", LINK]],
  ["our own run named by --run", { [OWN]: ours(old) }, true, "DUE last", "no row", "the quarter pass on our own machines due beside it", ["--run", OWN]],
]) {
  const dir = join(tmp, name.replace(/\W+/g, "-"));
  mkdirSync(join(dir, "docs", firm ? "clients" : "notes"), { recursive: true });
  for (const [f, text] of Object.entries(files)) { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), text); }
  if (args.includes(LINK)) symlinkSync(join(dir, "docs"), join(dir, LINK));
  const out = spawnSync("node", [join(here, "uh-scan.mjs"), dir, "--today", TODAY, "--claude", tmp, ...args.map((a) => a === OWN ? join(dir, a) : a === LINK ? join(dir, LINK, OWN.slice(5)) : a)], { encoding: "utf8" }).stdout.split("\n");
  for (const [label, want] of [["SH4 Quarter, our machines", own], ["SH4 Quarter pass", theirs]]) {
    const rows = out.filter((l) => l.includes(label)).map((l) => l.replace(label, "").replace(/\s+/g, " "));
    if (rows.length > 1 || !(rows[0] || "no row").startsWith(want)) bad.push(`${name}, ${label}: got ${JSON.stringify(rows)}, want "${want}"`);
  }
  const said = out.find((l) => l.startsWith("next:")) || "";
  if (!said.includes(next)) bad.push(`${name}: got "${said}", want "${next}"`);
}
// Live with no code repo: --live, or a resume.md with no run.md, is never "nothing found", and what resume.md
// marks met or past isn't owed. [the folder, args, words in next:, rows that start so].
const fixture = join(tmp, "live-no-repo"); // copied out, so it isn't inside this git repo
cpSync(join(here, "fixtures", "live-no-repo"), fixture, { recursive: true });
for (const [name, dir, args, next, rows] of [
  ["a live address, no repo, no run", join(tmp, "bare"), ["--live", "https://example.com/app"], "UH0.8 Resume (live at https://example.com/app)", []],
  ["resume.md and no run.md", fixture, [], "UH0.8 Resume: finish it", [["SH1 mh4.1 Speed sweep", "INFO past in resume.md"], ["SH1 mh4.2 Security sweep", "INFO past in resume.md"], ["TU True-up", "DUE never run"]]],
]) {
  mkdirSync(dir, { recursive: true });
  const out = spawnSync("node", [join(here, "uh-scan.mjs"), dir, "--today", TODAY, "--claude", tmp, ...args], { encoding: "utf8" }).stdout.split("\n");
  const said = out.find((l) => l.startsWith("next:")) || "";
  if (!said.includes(next) || said.includes("nothing found")) bad.push(`${name}: got "${said}", want "${next}"`);
  for (const [label, want] of rows) {
    const got = (out.find((l) => l.slice(6).startsWith(label)) || "no row").replace(label, "").replace(/\s+/g, " ");
    if (!got.startsWith(want)) bad.push(`${name}, ${label}: got "${got}", want "${want}"`);
  }
}
// A past row stops only the backlog: the monthly true-up still counts from the merge. A past with no reason exempts nothing.
for (const [name, rows, today, args, wants] of [
  ["a past true-up, 17 months on", `| SH1 mh3.3 Merge | met | the PR, 2027-01-05 |\n| TU The true-up | past | nothing to true up then |\n`, "2028-06-05", [], [["TU True-up", "DUE never run, and one is due every month"]]],
  ["past with no reason", `| SH1 mh3.3 Merge | met | the PR, 2027-01-05 |\n| SH1 mh4.2 Security sweep | past | |\n`, TODAY, [], [["SH1 mh4.2 Security sweep", "DUE never run, and owed now"], ["resume.md row, no reason", "INFO \"SH1 mh4.2"]]],
  ["--live beside a run.md", "", TODAY, ["--live", "https://example.com/app"], [["live, per --live", "INFO https://example.com/app"]]],
]) {
  const dir = join(tmp, name.replace(/\W+/g, "-"));
  mkdirSync(dir);
  if (args.length) writeFileSync(join(dir, "run.md"), "# Run\n");
  writeFileSync(join(dir, "resume.md"), `## Steps\n\n| Step | State | Evidence |\n|---|---|---|\n${rows}`);
  const out = spawnSync("node", [join(here, "uh-scan.mjs"), dir, "--today", today, "--claude", tmp, ...args], { encoding: "utf8" }).stdout.split("\n");
  for (const [label, want] of wants) {
    const got = (out.find((l) => l.slice(6).startsWith(label)) || "no row").replace(label, "").replace(/\s+/g, " ");
    if (!got.startsWith(want)) bad.push(`${name}, ${label}: got "${got}", want "${want}"`);
  }
}
rmSync(tmp, { recursive: true });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
