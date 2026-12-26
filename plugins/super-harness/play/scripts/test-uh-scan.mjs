#!/usr/bin/env node
// Checks uh-scan.mjs's SH4 rows on runs made here: due from signing, a merge or the close; "never
// run" once one is due; a failed or pending row doesn't count; nothing recurs after closing access.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), tmp = mkdtempSync(join(tmpdir(), "uh-scan-")), bad = [];
const ago = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const HEAD = "| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |\n|---|---|---|---|---|---|---|---|---|";
const line = ([n, step, checker = "`critic` · r1 pass"]) => `| ${ago(n)} | 09:00 | 09:10 | ${step} | \`x\` | none | ${checker} | none | next ${ago(-30)} |`;
const build = [[400, "SH1 mh1.4 STOP: yes", "none"], [300, "SH1 mh3.3 Merge"]];
const cases = {
  "nothing signed": ["", [[5, "UH0.2"]], ["INFO no signing", "INFO no merged", "INFO no signing"]],
  "signed last week": ["", [[7, "SH2 d3 STOP: yes", "none"]], ["INFO none yet", "INFO no merged", "INFO none yet"]],
  "no software, never run": ["", [[100, "SH2 d3 STOP: yes", "none"]], ["DUE never run", "INFO no merged", "DUE never run"]],
  "the owner's dated line": [`Rate and term: ${ago(40)}, as today`, [[40, "UH0.8 Resume"]], ["DUE never run", "INFO no merged", "INFO none yet"]],
  "a build not closed": ["", build, ["DUE never run", "DUE never run", "INFO waits on"]],
  "closed, never a quarter": ["", [...build, [250, "SH1 mh4.2 Security sweep"], [240, "TU The true-up"], [200, "SH1 mh4.4 Upskill"], [3, "SH4 mh4.3 Check-in, month 2027-01"]], ["INFO last", "DUE last", "DUE never run"]],
  "all current": ["", [...build, [200, "SH1 mh4.4 Upskill"], [20, "SH1 mh4.2 Security sweep, quarter 2027-Q1"], [4, "TU The true-up, month 2027-01"], [3, "SH4 mh4.3 Check-in, month 2027-01"]], ["INFO last", "INFO last", "INFO last"]],
  "a failed row and a pending one": ["", [...build, [200, "SH1 mh4.4 Upskill"], [20, "SH1 mh4.2 Security sweep, quarter 2027-Q1", "`review` · r1 fail (work: a pass left out)"], [4, "TU The true-up, month 2027-01", "pending"], [40, "SH4 mh4.3 Check-in, month 2026-12"]], ["DUE last", "DUE never run", "DUE never run"]],
  "access closed": ["", [...build, [90, "SH4 mh1.4 Closing access"]], ["INFO access closed", "INFO access closed", "INFO access closed"]],
};
for (const [name, [mode, rows, want]] of Object.entries(cases)) {
  const dir = join(tmp, name.replace(/\W+/g, "-"));
  mkdirSync(dir);
  writeFileSync(join(dir, "run.md"), `# Run\n\n## Mode\n\n${mode}\n\n## Step log\n\n${HEAD}\n${rows.map(line).join("\n")}\n`);
  const out = spawnSync("node", [join(here, "uh-scan.mjs"), dir, "--claude", tmp], { encoding: "utf8" }).stdout.split("\n");
  ["SH4 mh4.3 Check-in", "TU True-up", "SH4 Quarter pass"].forEach((label, i) => {
    const got = (out.find((l) => l.includes(label)) || "no row").replace(label, "").replace(/\s+/g, " ");
    if (!got.startsWith(want[i])) bad.push(`${name}, ${label}: got "${got}", want "${want[i]}"`);
  });
}
rmSync(tmp, { recursive: true });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
