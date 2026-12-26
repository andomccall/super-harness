#!/usr/bin/env node
// Checks how check-run.mjs reads § Open questions and § Decisions (questions.md § Tables): each missing column, bad
// row, blank cell, unknown state or topic, and broken link is a miss, late counts from both tables, --questions works on a file with no
// § Step log, and a run that still has its old list passes.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), bad = [], fixture = (f) => join(here, "fixtures", f);
const same = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}\n  got  ${JSON.stringify(got)}\n  want ${JSON.stringify(want)}`); };
const run = (...args) => { const r = spawnSync("node", [join(here, "check-run.mjs"), ...args], { encoding: "utf8" }); return { status: r.status, lines: r.stdout.trim().split("\n") }; };

same("every row right, no § Step log", run("--questions", fixture("questions-ok.md")), { status: 0, lines: ["ok", "questions: late: 5, set aside: 1, weekly: 1"] });
same("the same file without --questions", run(fixture("questions-ok.md")).status, 1);
const MISSES = [
  "question 1: Raised is blank (questions.md § Tables)",
  "question 2: Who is blank (questions.md § Tables)",
  "question 3: Topic is blank (questions.md § Tables)",
  "question 4: State is blank (questions.md § Tables)",
  "question 5: Today is blank (questions.md § Tables)",
  "question 6: Default is blank (questions.md § Tables)",
  'question 7: topic "Deliveries" isn\'t on the business map, "this build" or "other: <name>" (rule 14)',
  'question 8: topic "other:" isn\'t on the business map, "this build" or "other: <name>" (rule 14)',
  'question 9a: If "9=A" points at no question in either table',
  "question 10: Raised is blank (questions.md § Tables)",
  'question 11: State "set asied" isn\'t open, late, set aside, weekly or LO (questions.md § Tables)',
  'question 12: State "parked" isn\'t open, late, set aside, weekly or LO (questions.md § Tables)',
  'question 13: State "open, late" isn\'t open, late, set aside, weekly or LO (questions.md § Tables)',
  'question 14: 10 cells under 9 columns; a "|" inside a cell is written "\\|"',
  "question 15: Default is none with no reason (questions.md § Tables)",
  "question 15: its number is used twice",
  "question 16: Question is blank (questions.md § Tables)",
  'question 17: 10 cells under 9 columns; a "|" inside a cell is written "\\|"',
  'decision D1: topic "Bikes" isn\'t on the business map, "this build" or "other: <name>" (rule 14)',
  'decision D2: Replaces "D9" points at no decision',
  "decision D3: Decided is blank (questions.md § Tables)",
  "decision D4: From is blank (questions.md § Tables)",
], COUNTS = "questions: late: 2, set aside: 2, weekly: 1";
same("one miss per row", run("--questions", fixture("questions-misses.md")), { status: 1, lines: [...MISSES, COUNTS] });
const whole = run(fixture("questions-misses.md"));
same("the same misses in the whole check", [whole.status, whole.lines.slice(0, -2), whole.lines.at(-1)], [1, MISSES, COUNTS]);
const json = JSON.parse(run("--questions", "--json", fixture("questions-misses.md")).lines.join("\n"));
same("--questions --json", [json.ok, json.misses, json.questions], [false, MISSES, { late: 2, setAside: 2, weekly: 1 }]);

// A run from before the tables: "old list", and its Step log alone decides.
const tmp = mkdtempSync(join(tmpdir(), "questions-")), old = join(tmp, "run.md");
writeFileSync(old, `## Open questions\n\n| # | Question | Default |\n|---|---|---|\n| 1 | An old row | |\n\n${readFileSync(fixture("questions-misses.md"), "utf8").split(/^(?=## Step log)/m)[1]}`);
const before = run(old);
same("an old list passes", [before.status, before.lines[0], before.lines.at(-1)], [0, "ok", "questions: old list"]);
same("an old list, --questions", run("--questions", old), { status: 0, lines: ["ok", "questions: old list"] });
// One new column makes it a new table: its missing columns are named, never "old list". A row that starts like a column isn't a header.
const table = (name, head, row) => { writeFileSync(old, `## ${name}\n\n| ${head.join(" | ")} |\n|${head.map(() => "---|").join("")}\n| ${row.join(" | ")} |\n`); return run("--questions", old); };
const missing = (name, ...cols) => cols.map((c) => `§ ${name}: no ${c} column (questions.md § Tables)`);
same("a State column alone", table("Open questions", ["#", "Question", "State"], ["1", "x", "late"]), { status: 1, lines: [...missing("Open questions", "Raised", "Who", "Topic", "If", "Today", "Default"), "questions: late: 1, set aside: 0, weekly: 0"] });
same("a Today column alone", table("Open questions", ["#", "Question", "Today (source)"], ["1", "x", "y"]).lines.length, 7);
same("a Decided column alone", table("Decisions", ["#", "Decided"], ["D1", "x"]), { status: 1, lines: [...missing("Decisions", "Date", "Topic", "From", "Changed", "Replaces"), "questions: late: 0, set aside: 0, weekly: 0"] });
same("a Replaces column alone", table("Decisions", ["#", "Replaces"], ["D1", "none"]).lines.length, 6);
same("a table of places", table("Open questions", ["State", "Rule"], ["Ohio", "x"]), { status: 0, lines: ["ok", "questions: old list"] });
same("State beside #", table("Open questions", ["#", "State"], ["1", "open"]).status, 1);
same("State beside Question", table("Open questions", ["Question", "State"], ["x", "open"]).status, 1);
same("an old row that starts with State", table("Open questions", ["#", "Question"], ["State", "Today"]), { status: 0, lines: ["ok", "questions: old list"] });
rmSync(tmp, { recursive: true });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
