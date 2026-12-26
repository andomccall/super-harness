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
  "our own run, new": ["Our own run", [], ["no row", "no row", "DUE never run, and owed now"]],
  "our own run, done": ["Our own run", [[6, "Stack security, quarter 2027-Q1"], [5, "The agents, quarter 2027-Q1", "none, a script"]], ["no row", "no row", "INFO last"]],
  "our own run, scores still running": ["Our own run", [[100, "The agents, quarter 2026-Q4", "none, a script"], [5, "The agents, quarter 2027-Q1", "pending"]], ["no row", "no row", "DUE last"]],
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
rmSync(tmp, { recursive: true });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
