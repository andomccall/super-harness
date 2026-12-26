#!/usr/bin/env node
// Checks uh-scan.mjs's SH4 rows on runs made here: due from the day delivery starts, a merge or the
// close, never from a contract; "never run" once one is due; a failed or pending row doesn't count; a
// quarter ends on SH1 mh4.4; software live before its run owes its first sweeps now; our own run needs
// no client; nothing recurs after closing access.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), tmp = mkdtempSync(join(tmpdir(), "uh-scan-")), bad = [];
const ago = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const HEAD = "| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |\n|---|---|---|---|---|---|---|---|---|";
const line = ([n, step, checker = "`critic` · r1 pass"]) => `| ${ago(n)} | 09:00 | 09:10 | ${step} | \`x\` | none | ${checker} | none | next ${ago(-30)} |`;
const build = [[301, "SH1 mh3.1 Branch"], [300, "SH1 mh3.3 Merge"]];
const LIVE = `# Resume\n\n## Steps\n\n| Step | State | Evidence |\n|---|---|---|\n| SH1 mh3.3 Merge | met | the PR, ${ago(500)} |\n| SH1 mh3.4 Deploy | met | the live URL, ${ago(9)} |\n| SH1 mh4.2 Security sweep | owed | none on file ${ago(9)} |\n`;
const cases = {
  "only a contract signed": ["", [[100, "SH1 mh1.4 STOP: yes", "none"], [100, "SH2 d3 STOP: yes", "none"]], ["INFO nothing being", "INFO no merged", "INFO waits on"]],
  "delivery started last week": ["", [[7, "SH2 mh2.3 Launch"]], ["INFO none yet", "INFO no merged", "INFO none yet"]],
  "no software, never run": ["", [[100, "SH3 mh1.1 Org map"]], ["DUE never run", "INFO no merged", "DUE never run"]],
  "a build not closed": ["", build, ["DUE never run", "DUE never run", "INFO waits on"]],
  "closed, never a quarter": ["", [...build, [250, "SH1 mh4.2 Security sweep"], [240, "TU The true-up"], [200, "SH1 mh4.4 Upskill"], [3, "SH4 mh4.3 Check-in, month 2027-01"]], ["INFO last", "DUE last", "DUE never run"]],
  "all current": ["", [...build, [200, "SH1 mh4.4 Upskill"], [21, "SH1 mh4.2 Security sweep, quarter 2027-Q1"], [20, "SH1 mh4.4 Upskill, quarter 2027-Q1"], [4, "TU The true-up, month 2027-01"], [3, "SH4 mh4.3 Check-in, month 2027-01"]], ["INFO last", "INFO last", "INFO last"]],
  "a failed row and a pending one": ["", [...build, [200, "SH1 mh4.4 Upskill"], [20, "SH1 mh4.4 Upskill, quarter 2027-Q1", "`critic` · r1 fail (work: a leak left out)"], [4, "TU The true-up, month 2027-01", "pending"], [40, "SH4 mh4.3 Check-in, month 2026-12"]], ["DUE last", "DUE never run", "DUE never run"]],
  "a quarter that stopped at the sweep": ["", [...build, [200, "SH1 mh4.4 Upskill"], [20, "SH1 mh4.2 Security sweep, quarter 2027-Q1"], [19, "The process, quarter 2027-Q1"]], ["DUE never run", "DUE never run", "DUE never run"]],
  "no software, a quarter done": ["", [[100, "SH2 mh2.3 Launch"], [5, "The process, quarter 2027-Q1"], [4, "SH1 mh4.4 Upskill, quarter 2027-Q1"]], ["DUE never run", "INFO no merged", "INFO last"]],
  "live before its run file": ["", [[9, "UH0.8 Resume"]], ["DUE never run", "DUE never run, and owed now", "INFO counts from"], LIVE, ["DUE never run, and owed now", "DUE never run, and owed now"]],
  "live before its run file, swept a quarter ago": ["", [[100, "SH1 mh4.1 Code and speed sweep"], [99, "SH1 mh4.2 Security sweep"], [9, "TU The true-up"]], ["DUE never run", "INFO last", "DUE never run"], LIVE, ["INFO last", "INFO last"]],
  "live before its run file, a fix shipped since": ["", [[100, "SH1 mh4.1 Code and speed sweep"], [99, "SH1 mh4.2 Security sweep"], [98, "SH1 mh3.3 Merge, a fix"], [9, "TU The true-up"]], ["DUE never run", "INFO last", "DUE never run"], LIVE, ["INFO last", "INFO last"]],
  "live before its run file, a fix shipped mid sweep": ["", [[10, "SH1 mh4.1 Code and speed sweep"], [9, "SH1 mh3.3 Merge, a fix"]], ["DUE never run", "DUE never run, and owed now", "INFO counts from"], LIVE, ["INFO last", "DUE never run, and owed now"]],
  "live before its run file, a new build closed since": ["", [[99, "SH1 mh4.2 Security sweep"], [50, "SH1 mh3.3 Merge, a new page"], [40, "SH1 mh4.4 Upskill"]], ["DUE never run", "DUE never run, and owed now", "DUE never run"], LIVE],
  "access closed": ["", [...build, [90, "SH4 mh1.4 Closing access"]], ["INFO access closed", "INFO access closed", "INFO access closed"]],
};
for (const [name, [mode, rows, want, resume, sweeps]] of Object.entries(cases)) {
  if (sweeps) want.push(...sweeps);
  const dir = join(tmp, name.replace(/\W+/g, "-"));
  mkdirSync(dir);
  writeFileSync(join(dir, "run.md"), `# Run\n\n## Mode\n\n${mode}\n\n## Step log\n\n${HEAD}\n${rows.map(line).join("\n")}\n`);
  if (resume) writeFileSync(join(dir, "resume.md"), resume);
  const out = spawnSync("node", [join(here, "uh-scan.mjs"), dir, "--claude", tmp], { encoding: "utf8" }).stdout.split("\n");
  ["SH4 mh4.3 Check-in", "TU True-up", "SH4 Quarter pass", ...(sweeps ? ["SH1 mh4.1 Speed sweep", "SH1 mh4.2 Security sweep"] : [])].forEach((label, i) => {
    const got = (out.find((l) => l.includes(label)) || "no row").replace(label, "").replace(/\s+/g, " ");
    if (!got.startsWith(want[i])) bad.push(`${name}, ${label}: got "${got}", want "${want[i]}"`);
  });
}
// Our own run beside a product's run, alone, in the firm's repo, and missing: [the runs, does the repo
// look like the firm's, our row, the product's quarter row, words in the next: line].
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
  ["our own run named by --run", { [OWN]: ours(old) }, true, "DUE last", "no row", "the quarter pass on our own machines due beside it", ["--run", OWN]],
]) {
  const dir = join(tmp, name.replace(/\W+/g, "-"));
  mkdirSync(join(dir, "docs", firm ? "clients" : "notes"), { recursive: true });
  for (const [f, text] of Object.entries(files)) { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), text); }
  const out = spawnSync("node", [join(here, "uh-scan.mjs"), dir, "--claude", tmp, ...args.map((a) => a === OWN ? join(dir, a) : a)], { encoding: "utf8" }).stdout.split("\n");
  for (const [label, want] of [["SH4 Quarter, our machines", own], ["SH4 Quarter pass", theirs]]) {
    const rows = out.filter((l) => l.includes(label)).map((l) => l.replace(label, "").replace(/\s+/g, " "));
    if (rows.length > 1 || !(rows[0] || "no row").startsWith(want)) bad.push(`${name}, ${label}: got ${JSON.stringify(rows)}, want "${want}"`);
  }
  const said = out.find((l) => l.startsWith("next:")) || "";
  if (!said.includes(next)) bad.push(`${name}: got "${said}", want "${next}"`);
}
rmSync(tmp, { recursive: true });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
