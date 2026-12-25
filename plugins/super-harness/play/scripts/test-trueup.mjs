#!/usr/bin/env node
// Checks that trueup.mjs passes a clean true-up and names each miss planted in a copy of it.
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), clean = join(here, "fixtures", "trueup");
const run = (dir) => spawnSync("node", [join(here, "trueup.mjs"), join(dir, "trueup.md")], { encoding: "utf8" });
const fails = [];
const good = run(clean);
if (good.status !== 0 || !good.stdout.endsWith("\nok\n") || !good.stdout.includes("5 found, 4 asks: 2 done, 1 outstanding, 1 superseded. 1 open, 1 of them missed") || !good.stdout.includes("2 open PRs and branches, 1 orphaned."))
  fails.push(`the clean one failed:\n${good.stdout}`);
const M = "trueup.md", S = "trueup/2026-01-05/";
// [what's planted, file, from, to, the line it must print]
const PLANTED = [
  ["a merged PR as proof", M, "live 2026-01-05 as manager: file downloads, PR 41", "PR 41 merged", "T-001: done, but Evidence isn't"],
  ["a live claim with no check", S + "app.md", "| T-001 | live |", "| T-001 | preview |", "T-001: done, but no app.md has it live"],
  ["a feature that broke since", S + "app.md", "| T-004 | not live |", "| T-001 | not live |", "T-001: done, but its newest check"],
  ["a dropped ask", M, "M-001, C-002", "M-001", "C-002 (2026-01-05/calls.md) is in no master row"],
  ["an ask in two rows", M, "| M-002 |", "| M-002, M-001 |", "M-001 is in two master rows"],
  ["a source that isn't there", M, "| C-001 |", "| C-001, C-009 |", "T-003: C-009 is in no sweep file"],
  ["a made up status", M, "| outstanding | none |", "| shipped | none |", 'T-004: status "shipped"'],
  ["no fix", M, "| text the lead at 15 minutes late, Pilot push | build | no:", "| none | build | no:", "T-004: outstanding with no fix"],
  ["a miss with no leak", M, "| no: calls never reached the ledger |", "| no |", "T-004: Tracked needs"],
  ["superseded by nothing", M, "T-003, the ops lead owns the look", "a later call", "T-002: superseded, but Evidence names no other"],
  ["superseded in a loop", M, "| done | live 2026-01-05 as manager: white, PR 44 |", "| superseded | T-002 |", "T-002: superseded in a loop"],
  ["an open row left off the report", M, "| T-004 | Text on a late job | Ops lead | 2025-11-02 | outstanding | yes |", "| T-001 | Text on a late job | Ops lead | 2025-11-02 | outstanding | yes |", "T-004 is open but not in § Outstanding"],
  ["a malformed sweep id", S + "mail.md", "| M-002 |", "| M002 |", `"M002" isn't a M-number id`],
  ["an unescaped pipe", S + "mail.md", "blue \\| or", "blue | or", "M-002 has 7 cells"],
  ["a signed out connector", S + "design.md", "Status: complete", "Status: incomplete: not signed in", "never read: design"],
  ["no coverage line", S + "record.md", "Not read: none", "", 'record.md: no "Not read:" line'],
  ["an open PR left out", M, "| P-001 | PR 52 | T-004 | finish | the ask is still open |\n", "", "P-001 (PR 52) is open but not in § Open code"],
  ["a branch tied to nothing", M, "| orphaned | ask |", "| none | ask |", 'P-002: Ask needs a T id or "orphaned"'],
  ["a PR tied to no real ask", M, "| PR 52 | T-004 |", "| PR 52 | T-009 |", "P-001: T-009 is no master row"],
  ["an orphan with no call on it", M, "| orphaned | ask |", "| orphaned | delete it |", "P-002: Recommend needs finish, close or ask"],
  ["a recommendation with no why", M, "| no ask names a nav change |", "| |", 'P-002: no reason for "ask"'],
  ["a PR closed since the list", S + "code.md", "| P-001 | PR 52 | 2026-01-02 | build | starts the late job text |\n", "", "P-001 is in § Open code but not in the newest code.md"],
  ["a short list", S + "code.md", "Listed: 1 open PR,", "Listed: 3 open PRs,", "Listed says 4, the table has 2"],
  ["PRs never listed", S + "code.md", "Status: complete", "Status: incomplete: gh signed out", "never read: code"],
  ["a changed source", S + "record.md", "Changed at source: none", "Changed at source: 1 label", 'record.md: no "Changed at source: none"'],
];
for (const [what, f, from, to, want] of PLANTED) {
  const dir = mkdtempSync(join(tmpdir(), "trueup-"));
  cpSync(clean, dir, { recursive: true });
  const text = readFileSync(join(dir, f), "utf8");
  if (text.split(from).length !== 2) fails.push(`${what}: the text to change is there ${text.split(from).length - 1} times`);
  writeFileSync(join(dir, f), text.replace(from, () => to));
  const out = run(dir);
  if (out.status !== 1 || !out.stdout.includes(want)) fails.push(`${what}: not flagged\n${out.stdout}`);
  rmSync(dir, { recursive: true });
}
// A newer list that failed: the last whole one stands, and it's never "ok". A complete one after it is.
const newer = mkdtempSync(join(tmpdir(), "trueup-"));
cpSync(clean, newer, { recursive: true });
const day = (d, from) => { mkdirSync(join(newer, "trueup", d)); cpSync(from, join(newer, "trueup", d, "code.md")); return run(newer); };
const cut = day("2026-01-06", join(here, "fixtures", "trueup-code-incomplete.md"));
if (cut.status !== 1 || !cut.stdout.includes("code not read whole") || !cut.stdout.includes("2 open PRs and branches, 1 orphaned") || cut.stdout.includes("P-001"))
  fails.push(`an incomplete newer code.md: want exit 1, the gap named and the old list kept\n${cut.stdout}`);
const again = day("2026-01-07", join(clean, S, "code.md"));
if (again.status !== 0) fails.push(`a complete code.md after an incomplete one should pass\n${again.stdout}`);
rmSync(newer, { recursive: true });
console.log(fails.length ? fails.join("\n") : "ok");
process.exit(fails.length ? 1 : 0);
