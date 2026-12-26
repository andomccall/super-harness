#!/usr/bin/env node
// Checks how check-run.mjs reads § Open questions and § Decisions (questions.md § Tables): each blank cell,
// unknown topic and broken link is a miss, late counts from both tables, --questions works on a file with no
// § Step log, and a run that still has its old list passes.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), bad = [], fixture = (f) => join(here, "fixtures", f);
const same = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}\n  got  ${JSON.stringify(got)}\n  want ${JSON.stringify(want)}`); };
const run = (...args) => { const r = spawnSync("node", [join(here, "check-run.mjs"), ...args], { encoding: "utf8" }); return { status: r.status, lines: r.stdout.trim().split("\n") }; };

same("every row right, no § Step log", run("--questions", fixture("questions-ok.md")), { status: 0, lines: ["ok", "questions: late: 2, set aside: 1, weekly: 1"] });
same("the same file without --questions", run(fixture("questions-ok.md")).status, 1);
const MISSES = [
  "question 1: Raised is blank (questions.md § Tables)",
  "question 2: Who is blank (questions.md § Tables)",
  "question 3: Topic is blank (rule 14)",
  "question 4: State is blank (questions.md § Tables)",
  "question 5: Today is blank (questions.md § Tables)",
  "question 6: Default is blank (questions.md § Tables)",
  'question 7: topic "Deliveries" isn\'t on the business map, "this build" or "other: <name>" (rule 14)',
  'question 8: topic "other:" isn\'t on the business map, "this build" or "other: <name>" (rule 14)',
  'question 9a: If "9=A" points at no question in either table',
  "question 10: Raised is blank (questions.md § Tables)",
  'decision D1: topic "Bikes" isn\'t on the business map, "this build" or "other: <name>" (rule 14)',
  'decision D2: Replaces "D9" points at no decision',
], COUNTS = "questions: late: 2, set aside: 1, weekly: 1";
same("one miss per row", run("--questions", fixture("questions-misses.md")), { status: 1, lines: [...MISSES, COUNTS] });
const whole = run(fixture("questions-misses.md"));
same("the same misses in the whole check", [whole.status, whole.lines.slice(0, -2), whole.lines.at(-1)], [1, MISSES, COUNTS]);
const json = JSON.parse(run("--questions", "--json", fixture("questions-misses.md")).lines.join("\n"));
same("--questions --json", [json.ok, json.misses, json.questions], [false, MISSES, { late: 2, setAside: 1, weekly: 1 }]);

// A run from before the tables: "old list", and its Step log alone decides.
const tmp = mkdtempSync(join(tmpdir(), "questions-")), old = join(tmp, "run.md");
writeFileSync(old, `## Open questions\n\n| # | Question | Default |\n|---|---|---|\n| 1 | An old row | |\n\n${readFileSync(fixture("questions-misses.md"), "utf8").split(/^(?=## Step log)/m)[1]}`);
const before = run(old);
same("an old list passes", [before.status, before.lines[0], before.lines.at(-1)], [0, "ok", "questions: old list"]);
same("an old list, --questions", run("--questions", old), { status: 0, lines: ["ok", "questions: old list"] });
rmSync(tmp, { recursive: true });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
