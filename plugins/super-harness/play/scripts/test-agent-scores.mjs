#!/usr/bin/env node
// Checks agent-scores.mjs against made-up runs in fixtures/agent-scores: every phrase an old Checker
// cell can hold, which rows make one step, the rule 38(f) format, repeats, checker misses, minutes and
// the pick. The expected files are written by hand, never saved from the script. Also checks that
// check-run.mjs flags each rule 38(f) miss on a 2027 row and none on the same row dated 2026.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), F = join(here, "fixtures", "agent-scores");
const node = (script, ...args) => spawnSync("node", [join(here, script), ...args], { encoding: "utf8" });
const scores = (...args) => { const r = node("agent-scores.mjs", ...args, "--json"); try { return JSON.parse(r.stdout); } catch { return fails.push(`no JSON from ${args.join(" ")}: ${r.stderr}`), {}; } };
const fails = [], bad = (m) => fails.push(m);
const same = (what, got, want) => { const [g, w] = [got, want].map((x) => JSON.stringify(x)); if (g !== w) bad(`${what}: got ${g}, want ${w}`); };
const want = JSON.parse(readFileSync(join(F, "expected.json"), "utf8"));
const run = (n) => join(F, "runs", n);

// Every step of the three runs, both ways: none missing, none extra.
const all = scores(run("client-a/old-words"), run("client-b/keys"), run("client-b/new-format"));
for (const [name, steps] of Object.entries(want.steps)) {
  const mine = all.steps.filter((s) => s.run === name), seen = new Set();
  for (const [key, line] of Object.entries(steps)) {
    const [labels, at] = key.split(" @"), s = mine.find((x) => x.labels.join(", ") === labels && (!at || x.line === +at));
    if (!s) { bad(`${name}: no step ${key}`); continue; }
    seen.add(s);
    const checkers = Object.entries(s.checkers).map(([k, c]) => `${k} ${c.round1}${c.reasons.length ? ` (${c.reasons.join(", ")})` : ""}`).join(", ");
    same(`${name} ${key}`, `${s.writers.join(" + ")} | ${s.result} | ${checkers}${s.loggingOnly ? " | logging only" : ""}`.trimEnd(), line);
  }
  for (const s of mine) if (!seen.has(s)) bad(`${name}: a step that shouldn't be: line ${s.line} ${s.labels.join(", ")}`);
}
const repeat = (r) => `${r.id} ${r.run} ${r.date}: ${r.text}`;
same("repeats", all.repeats.filter((r) => !/new-format/.test(r.run)).map(repeat).sort(), want.repeats);
same("the last row's lessons", all.steps.find((s) => s.labels.includes("sh1 mh1.1i")).lessons, want.lastStepLessons);
for (const k of ["misses", "unknown"]) same(`checker ${k}`, all.checkers[k].map((m) => `${m.checker} ${m.source}`), want.misses[k]);
same("no step covers it", all.checkers.noStep.map((m) => m.source), want.misses.noStep);

const old = scores(run("client-a/old-words"), run("client-b/keys"), "--lessons", join(F, "lessons-other.md"));
same("repeats with a second table", old.repeats.map(repeat).sort(), want.repeatsWithOther);
same("ids with two meanings", old.notCounted.lessonsWithTwoMeanings.map((e) => `${e.id} ${e.run}`).sort(), want.twoMeanings);
if (old.checkers.list.some((c) => c.misses !== null)) bad("misses with no file in any run should be unknown, not a number");
same("handoffs with no reasons", old.handoffs.fails, 0);
const keys = scores(run("client-b/keys"));
same("minutes", Object.fromEntries([...keys.writers.map((w) => [w.agent, w.minutes.total]), ...keys.shared.map((s) => [s.agents.join(" + "), s.minutes.total])].sort()), Object.fromEntries(Object.entries(want.minutes).sort()));

// The printed report.
const now = new Date(), today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((x) => String(x).padStart(2, "0")).join("-");
const page = (r) => r.stdout.replaceAll(today, "<today>").replaceAll(`${F}/`, "");
const lines = (what, got, file) => { const w = readFileSync(join(F, file), "utf8").trimEnd().split("\n"), g = got.trimEnd().split("\n");
  for (let i = 0; i < Math.max(w.length, g.length); i++) if (w[i] !== g[i]) bad(`${what}, line ${i + 1}: got "${g[i]}", want "${w[i]}"`); };
const report = node("agent-scores.mjs", run("client-b/new-format"), run("client-a/no-log"), run("client-a/thin"), run("client-a/unreadable"), join(F, "branch-copy"));
same("exit code of a report", report.status, 0);
lines("the report", page(report), "expected.md");
const quarter = node("agent-scores.mjs", join(F, "quarters"), "--since", "2027-03-31");
lines("the quarter's pick", page(quarter).split("\n## Writers")[0], "expected-quarter.md");
const both = scores(join(F, "quarters"));
same("the pick over both quarters", [both.pick.call, both.pick.agents.map((a) => [a.who, a.passed, a.checked])], ["fix next", [["scout", 11, 24]]]);

// The pick, on logs made here: agent -> [passed, failed, failed only on logging] in each run.
const tmp = mkdtempSync(join(tmpdir(), "agent-scores-"));
const PICKS = [
  ["a clear gap", { scout: [[1, 3], [1, 3], [1, 3]], design: [[2, 2], [2, 2], [2, 2]] }, "fix next", ["scout"], []],
  ["within 10 points, most failed steps wins", { scout: [[1, 4], [1, 4], [1, 4]], design: [[2, 6], [2, 6], [2, 6]], build: [[4, 0], [4, 0], [4, 0]] }, "too close", ["design"], ["scout"]],
  ["the same failed count", { scout: [[1, 3], [1, 3], [1, 3]], design: [[1, 3], [1, 3], [1, 3]] }, "too close", ["design", "scout"], []],
  ["exactly 10 points is still close", { scout: [[2, 2], [2, 2], [1, 1]], design: [[2, 2], [2, 1], [2, 1]] }, "too close", ["scout"], ["design"]],
  ["10 steps in 2 runs", { scout: [[0, 5], [0, 5]], design: [[3, 1], [3, 1], [3, 1]] }, "fix next", ["design"], []],
  ["9 steps in 3 runs, nobody eligible", { scout: [[0, 3], [0, 3], [0, 3]] }, "too few", [], []],
  ["the main session is lowest", { "main session": [[0, 5], [0, 5], [0, 5]], scout: [[3, 1], [3, 1], [3, 1]] }, "fix next", ["scout"], []],
  ["logging only fails are left out", { scout: [[4, 0, 3], [4, 0, 3], [4, 0, 3]], design: [[3, 1], [3, 1], [3, 1]] }, "fix next", ["design"], []],
  ["9 steps once logging only fails are out", { scout: [[2, 1, 3], [2, 1, 3], [2, 1, 3]] }, "too few", [], []],
  ["2 runs once logging only fails are out", { scout: [[4, 1], [4, 1], [0, 0, 5]] }, "too few", [], []],
  ["no failed step", { scout: [[4, 0], [4, 0], [4, 0]] }, "nothing to fix", [], []],
];
const HEAD = "## Step log\n\n| Date | Step | Writer | Checker · verdict | Lesson |\n|---|---|---|---|---|\n";
PICKS.forEach(([what, agents, call, named, close], i) => {
  for (const [who, perRun] of Object.entries(agents)) perRun.forEach(([passed, failed, logging = 0], r) => {
    const dir = join(tmp, String(i), `run-${r}`), file = join(dir, "run.md");
    mkdirSync(dir, { recursive: true });
    let text; try { text = readFileSync(file, "utf8"); } catch { text = HEAD; }
    for (let k = 0; k < passed + failed + logging; k++) text += `| 2027-02-01 | ${who} part ${k} | ${who === "main session" ? who : `\`${who}\``} | \`critic\` · ${k < passed ? "r1 pass" : `r1 fail (${k < passed + failed ? "work: short" : "logging: no row"}), r2 pass`} | none |\n`;
    writeFileSync(file, text);
  });
  const { pick } = scores(join(tmp, String(i)));
  same(what, [pick?.call, pick?.agents.map((a) => a.who).sort(), pick?.close.map((a) => a.who)], [call, named, close]);
});

// Small logs made here, one per rule. log(name, rows, files): rows are [date, start, end, step, writer, checker, lesson].
const log = (name, rows, files = {}) => {
  const dir = join(tmp, "small", name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "run.md"), `## Step log\n\n| Date | Start (-05:00) | End (-05:00) | Step | Writer | Checker · verdict | Lesson |\n|---|---|---|---|---|---|---|\n${rows.map((r) => (typeof r === "string" ? r : `| ${r.join(" | ")} |`)).join("\n")}\n`);
  for (const [f, text] of Object.entries(files)) { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), text); }
  return dir;
};
const D = "2027-02-01", PASS = "`critic` · r1 pass", results = (o) => o.steps.map((s) => `${s.writers.join("+")} ${s.result}`);
const row = (step, writer, checker, lesson = "none", date = D, start = "09:00", end = "10:00") => [date, start, end, step, writer, checker, lesson];

// What isn't known is never 0.
const plain = scores(log("plain", [row("UH0.2", "`scout`", "`critic` · fail", "", "2026-12-20"), row("UH0.3", "`scout`", "`critic` · pass", "", "2026-12-20")]));
same("no reason and no id", [plain.writers[0].loggingOnly, plain.writers[0].repeats], [null, null]);
same("a fail beats an unknown", results(scores(log("beats", [row("UH0.2", "`scout`", "`ledger` · read in full; `critic` · fail (2)")]))), ["scout failed"]);

// A file counts only when its table was read.
const POST = "## What broke\n\n| Date | What broke | Source | Step | Checker | Cause |\n|---|---|---|---|---|---|\n", SEEN = "| Row | Verdict | Role | Date | Seen | PR |\n|---|---|---|---|---|---|\n| T-001 | live | lead | 2027-02-05 | it loads | 9 |\n";
const one = [row("SH1 mh3.1, E1 import", "`build`", "`review` · r1 pass"), row("SH1 mh3.1, E1 tables", "`db`", "`review` · r1 pass, r2 fail (work: a lost row)", "L-r1 (x)")];
const at = (o) => [o.checkers.list[0]?.misses, o.notCounted.files.map((f) => f.file)];
for (const [what, files, expected] of [
  ["a post mortem with no table", { "sh1-post.md": "## What broke\n\nNothing much.\n" }, [null, ["sh1-post.md"]]],
  ["a post mortem with no Checker column", { "sh1-post.md": POST.replace(" Checker |", "") }, [null, ["sh1-post.md"]]],
  ["a table with no breaks", { "sh1-post.md": POST }, [0, []]],
  ["a recheck with no table", { "trueup/2027-02-05/app.md": SEEN, "trueup/2027-02-05/recheck.md": "All fine.\n" }, [null, ["trueup/2027-02-05/recheck.md"]]],
  ["a recheck with no app.md", { "trueup/2027-02-05/recheck.md": SEEN }, [null, ["trueup/2027-02-05/app.md"]]],
  ["a recheck that was read", { "trueup/2027-02-05/app.md": SEEN, "trueup/2027-02-05/recheck.md": SEEN }, [0, []]],
]) same(what, at(scores(log(`file ${what}`, one, files))), expected);
const broke = scores(log("broke", one, { "sh1-post.md": `${POST}| 2027-02-03 | a row was lost | PR 1 | mh3.1 E1 | review | x |\n| 2027-02-03 | a slow page | PR 2 | mh3.1 E1 | | x |\n| soon | a blank page | PR 3 | mh3.1 E1 | review | x |\n` }));
same("a miss needs a pass on every matching step, and a blank Checker is unknown", [broke.checkers.misses.length, broke.checkers.unknown.map((b) => b.source)], [0, ["PR 1", "PR 2"]]);
same("a break with no readable date", broke.notCounted.files.length, 1);

// The second writer isn't charged the first one's fail.
same("a takeover", results(scores(log("takeover", [
  row("UH0.2", "main session", "`critic` · r1 fail (work: thin)", "L-r1 (x)"), row("UH0.2", "`scout`", "`critic` · r2 pass"),
  row("UH0.3", "main session", "`critic` · fail"), row("UH0.3", "`scout`", "`critic`: pass on the 2nd check"),
  row("UH0.4", "main session", "`critic` · r1 pass"), row("UH0.4", "`scout`", "`ledger` · r2 pass"),
  row("UH0.5", "main session", "`critic` · r1 pass"), row("UH0.5", "`scout`", "`critic` · r2 fail (work: thin), r3 pass", "L-r1 (x)")]))),
["main session failed", "scout passed", "main session failed", "scout passed", "main session passed", "scout failed", "main session passed", "scout failed"]);

// A lesson's words: never from a table dated after the row, never picked between two.
const firm = join(tmp, "firm.md");
writeFileSync(firm, "| Id | Date | Lesson | Landed in |\n|---|---|---|---|\n| L-015 | 2026-12-05 | the firm's own words | here |\n");
const early = log("early", [row("UH0.2", "`scout`", PASS, "L-015", "2026-12-05"), row("UH0.3", "`scout`", PASS, "L-015", "2026-12-05"), row("UH0.4", "`scout`", PASS, "L-015", "2026-12-20")]);
same("a lesson dated after the row", scores(early).repeats.map((r) => r.text), ["[unknown]", "Read the running system before naming a cause: a counter means nothing without the time it was last reset"]);
same("the same, with the firm's list", scores(early, "--lessons", firm).repeats.map((r) => r.text), ["the firm's own words (firm.md)", "[unknown]"]);
same("a repeat on the lesson's own date", scores(log("own date", [row("UH0.2", "`scout`", PASS, "L-009", "2026-12-05"), row("UH0.3", "`scout`", PASS, "L-009", "2026-12-05"), row("UH0.4", "`scout`", PASS, "L-008", "2026-12-05"), row("UH0.5", "`scout`", PASS, "L-010", "2026-12-06")])).repeats.map((r) => `${r.id} ${r.labels[0]}`), ["L-009 uh0.3", "L-010 uh0.5"]);

same("a handoff from the main session, scored", scores(log("from main", [row("UH0.2", "`scout`", "`critic` · r1 fail (handoff from main session: no list), r2 pass", "L-r1 (x)")])).handoffs, { fails: 1, handoffs: 1, lines: [{ line: "main session -> scout", count: 1 }] });

// Rows that can't be read are listed, and the rows after them still count.
const odd = log("odd", [row("UH0.2", "`scout`", "`critic` · r1 fail (work: a \\| b), r2 pass", "L-r1 (x)"), "| 2027-02-01 | 10:00 | 11:00 | UH0.3 | `scout` | `critic` · r1 pass | a | b | none |", row("UH0.4", "`scout`", PASS, "none", "soon"), row("UH0.5", "`scout`", PASS, "none", "", "11:00", "12:00"), row("UH0.6", "`scout`", PASS, "none", D, "12:00", "12:30")]);
for (const args of [[], ["--since", D]]) {
  const o = scores(odd, ...args);
  same(`rows that can't be read ${args}`, [results(o), o.writers[0].minutes.total, o.notCounted.rowsWithNoDate.map((r) => r.line), o.notCounted.raggedRows.map((r) => r.line)], [["scout failed", "scout passed"], 90, [7, 8], [6]]);
}

// --since counts its own day, for steps, repeats and minutes.
const days = log("days", [row("UH0.2", "`scout`", PASS, "L-002", "2027-01-31"), row("UH0.3", "`scout`", PASS, "L-002", D), row("UH0.4", "`scout`", PASS, "L-002", "2027-02-02")]);
for (const [day, count] of [["2027-01-31", 3], [D, 2], ["2027-02-02", 1], ["2027-02-03", 0]]) {
  const o = scores(days, "--since", day);
  same(`--since ${day}`, [o.steps.length, o.repeats.length, o.writers[0]?.minutes.total ?? 0], [count, count, count * 60]);
}
same("waits that overlap", scores(log("waits", [row("UH0.2", "`scout`", PASS, "none", D, "09:00", "12:00"), row("waiting: a yes", "the owner", "none", "none", D, "10:00", "10:30"), row("waiting: a file", "the owner", "none", "none", D, "10:15", "10:45")])).writers[0].minutes.total, 135);
const counts = node("agent-scores.mjs", (() => { for (const r of [1, 2, 3]) log(`quotes/run-${r}`, [1, 2, 3, 4].map((k) => row(`part ${k}`, "`scout`", k === 1 ? "`critic`: fail, no owner named; pass on the 2nd check" : k === 2 ? "`critic`: fail, then pass" : "`critic`: pass on the 4th check", "", "2026-12-20"))); return join(tmp, "small", "quotes"); })()).stdout;
same("quotes skip a bare pass count", counts.split("Newest, not most common:\n")[1]?.split("\n\n")[0].split("\n").map((l) => l.split(": ")[1]), Array(3).fill("no owner named; pass on the 2nd check"));

// Exit codes and bad input.
for (const [what, code, ...args] of [["nothing checked in the window", 1, F, "--since", "2030-01-01"], ["a path that isn't there", 2, join(F, "nope")], ["no path", 2],
  ["a bad date", 2, F, "--since", "2027-13-01"], ["an unknown option", 2, F, "--sinse", "2027-01-01"], ["a lessons file that isn't there", 2, F, "--lessons", join(F, "nope.md")]])
  same(`exit code, ${what}`, node("agent-scores.mjs", ...args).status, code);

// check-run.mjs, rule 38(f). [what, Checker cell, Lesson cell, the words a miss must hold, or none]
const FORM = [
  ["a clean row", "`critic` · r1 fail (work: too short), r2 pass", "L-r1 (say more)"],
  ["a logging fail needs no id", "`critic` · r1 fail (logging: no row), r2 pass", "none"],
  ["a reason holding pass, fail and a name", "`critic` · r1 fail (work: the `ledger` fail read as a pass), r2 pass", "L-r1 (x)"],
  ["a verdict with no round", "`critic` · pass", "none", "a verdict with no round number"],
  ["a second verdict with no round", "`critic` · r1 pass; `ledger` · pass", "none", "a verdict with no round number: \"`ledger` · pass\""],
  ["a fail with no reason", "`critic` · r1 fail, r2 pass", "none", "r1 fail has no reason"],
  ["a blank Lesson", "`critic` · r1 pass", "", "Lesson cell is blank"],
  ["a work fail with no id", "`critic` · r1 fail (work: too short), r2 pass", "none", "has no lesson id"],
  ["pending inside a reason", "`critic` · r1 fail (work: marked pending), r2 pass", "none", "has no lesson id"],
  ["two names in one part", "`critic` · r1 pass, `ledger` · pass", "none", "a verdict with no round number: \"`ledger` · pass\""],
  ["bare names", "critic · r1 pass; ledger · pass", "none", "a verdict with no round number: \"ledger · pass\""],
  ["a name with no verdict", "`critic` · r1 pass, `ledger` · read it", "none", "a verdict with no round number"],
  ["a list shares its verdict", "`critic`, `ledger` and `compliance` · r1 pass; main session read it: pass", "none"],
  ["the visual check's two skills", "rule 40 visual check by the main session: `design:accessibility-review` and `design:design-critique` · r1 pass", "none"],
  ["a reason that only starts like one", "`critic` · r1 fail (work was thin), r2 pass", "L-r1 (x)", "r1 fail has no reason"],
  ["an open fail", "`critic` · r1 pass; `ledger` · r1 fail (work: thin)", "L-r1 (x)", "", "ends on a fail"],
  ["a handoff from the main session", "`critic` · r1 fail (handoff from main session: no list), r2 pass", "L-r1 (x)"],
  ["a handoff fail with no id", "`critic` · r1 fail (handoff from scout: no list), r2 pass", "none", "has no lesson id"],
];
const check = (date, checker, lesson) => {
  const file = join(tmp, "form.md");
  writeFileSync(file, `## Step log\n\n| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |\n|---|---|---|---|---|---|---|---|---|\n| ${date} | 09:00 | 09:30 | A made-up step | \`scout\` | none | ${checker} | ${lesson} | a.md |\n| ${date} | 09:30 | 10:00 | UH0.0 | \`scout\` | none | ${checker} | ${lesson} | a.md |\n`);
  return JSON.parse(node("check-run.mjs", "--json", file).stdout).misses;
};
for (const [what, checker, lesson, says, once] of FORM) {
  const now = check("2027-01-01", checker, lesson).filter((m) => m.includes("38f")), before = check("2026-12-31", checker, lesson).filter((m) => m.includes("38f"));
  same(`38f, ${what}, dated 2026`, before, []);
  if (once) same(`38f, ${what}`, now.filter((m) => m.includes(once)).map((m) => m.slice(0, 26)), ["2027-01-01 A made-up step:"]);
  else if (!says) same(`38f, ${what}`, now, []);
  else if (now.length !== 2 || !now.every((m) => m.includes(says))) bad(`38f, ${what}: got ${JSON.stringify(now)}, want "${says}" on both rows`);
}
const open = check("2027-01-01", "`critic` · r1 pass, r2 fail (work: r1 said pass)", "L-r1 (x)");
if (!open.some((m) => m.includes("verdict is fail"))) bad(`an open r2 fail reads ok: ${JSON.stringify(open)}`);
const later = join(tmp, "later.md");
writeFileSync(later, `## Step log\n\n| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson |\n|---|---|---|---|---|---|---|---|\n${[["Tidy", "`critic` · r1 fail (work: x)"], ["Tidy, fix round 2", "`critic` · r2 pass"], ["SH1 mh3.1, E1 one", "`review` · r1 fail (work: x)"], ["SH1 mh3.1, E2 two", "`review` · r1 pass"], ["Sort", "`critic` · r1 fail (work: x)"], ["Sort (re-run)", "`critic` · pending"]].map(([s, v]) => `| 2027-01-02 | 09:00 | 09:30 | ${s} | \`scout\` | none | ${v} | L-r1 (x) |`).join("\n")}\n`);
same("an open fail across rows", JSON.parse(node("check-run.mjs", "--json", later).stdout).misses.filter((m) => m.includes("ends on a fail")).map((m) => m.split(":")[0]), ["2027-01-02 SH1 mh3.1, E1 one", "2027-01-02 Sort"]);
const again = (...pairs) => { writeFileSync(later, `## Step log\n\n| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson |\n|---|---|---|---|---|---|---|---|\n${pairs.map((s, i) => `| 2027-01-02 | 09:00 | 09:30 | ${s} | \`scout\` | none | \`critic\` · ${i ? "r2 pass" : "r1 fail (work: x)"} | L-r1 (x) |`).join("\n")}\n`);
  return JSON.parse(node("check-run.mjs", "--json", later).stdout).misses.filter((m) => m.includes("ends on a fail")).length; };
for (const [first, second, left] of [["Tidy the list", "Fix round 2: Tidy the list", 0], ["Tidy", "Tidy, last fixes", 0], ["Tidy", "Tidy (continued)", 0], ["Tidy the list", "Fix round 2: Tidy the lists page", 1],
  ["Tidy", "Tidy the list, last fixes", 1], ["Tidy the re-check list", "Tidy the re-check form", 1]]) same(`"${second}" after a fail on "${first}"`, again(first, second), left);
const quiet = check("2027-01-01", "`critic` · r1 fail (work: a `ledger` fail), r2 pass (one fail noted)", "L-r1 (x)");
if (quiet.some((m) => /verdict/.test(m))) bad(`words in a reason changed the verdict: ${JSON.stringify(quiet)}`);

rmSync(tmp, { recursive: true });
console.log(fails.length ? fails.join("\n") : "ok");
process.exit(fails.length ? 1 : 0);
