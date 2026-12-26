#!/usr/bin/env node
// Checks a run's Step log (rule 38) against the step files, so a skipped writer, skill,
// checker or visual check shows up without anyone remembering to look.
//   node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs docs/clients/<slug>/run.md
// For each step in the log, judged by its latest row (a re-run adds a row): the Writer cell
// names the step's writer (or says "rule 38 flex"); every required skill on the step's Skills
// line is in the Skills cell in backticks; every required checker is in the Checker cell and
// no named checker's own last verdict is fail and the cell's last verdict is pass; a step `design` writes has both rule 40 skills. A sub-step
// (mh1.3b5, UH0.5d) is checked against its step file (mh1.3, UH0.5). SH2's deal is `SH2 d1` to `d4`;
// an SH2 row dated before 2.22.0 is read through sh2/README.md § Old labels. A skill logged "not called", a
// writer logged as "not `x`", a logged rule 38 miss and "main session wrote" all count as misses. Ids only mentioned in the
// Step cell (in parentheses, or after "from", "feeds", "at the") aren't the step being logged. Prints one line per miss
// and exits 1, or prints "ok". Every row also carries Start and End clock times (rule 38e); the
// last lines total agent time, time waiting on a person (STOP rows) and wall clock. --json prints
// the totals and timed rows for analytics instead. A row dated from 2027-01-01 also gives each verdict
// its round, each fail its reason and a Lesson that isn't blank (rule 38f). Read only.
// agent-scores.mjs imports the functions marked export, so a Step log is read one way; the check runs only as a command.
import { readFileSync, readdirSync, existsSync, realpathSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The play sits at ../docs/sh in the firm's own repo, or one level up in the plugin (play/scripts).
const here = dirname(fileURLToPath(import.meta.url));
export const SH = existsSync(join(here, "..", "docs", "sh")) ? join(here, "..", "docs", "sh") : join(here, "..");

export const ticks = (s) => [...s.matchAll(/`([^`]+)`/g)].map((x) => x[1]);
export const isName = (s) => /^\/?[a-z][a-z0-9:-]*$/.test(s); // a /skill counts too
// A segment like "`schedule` or `loop`" needs one of them; "(when ...)" or "also" makes it optional.
const groups = (text) =>
  text.split(/ · |;|,\s*(?=`)/).map((seg) => ({
    any: ticks(seg).filter(isName),
    optional: /\bwhen\b|\balso\b|\bfor any\b|\bon mh\d|\(anything\b|\(code\)/i.test(seg),
  })).filter((g) => g.any.length);

// Index every step file by id: "uh0.2", "uh0", "sh1 mh1.3", "sh2 mh1.3", and SH2's deal, "sh2 d1".
// Two SH2 devices are opened at a sub-step of mh2.4, so a row logging that sub-step is checked
// against the device's own file.
const UH_DEVICES = { "trueup.md": [null, "tu"] }; // the true-up logs as TU, TU4, TU5a
const DEVICE_STEPS = { "proof-testimonial-reviews.md": [null, "mh2.4h"], "referral.md": [null, "mh2.4i"] };
// SH2 labels before 2.22.0 (sh2/README.md § Old labels): a row dated before the cutoff is read
// through this map, so an old run log is checked against the step it meant.
const SH2_OLD_BEFORE = "2026-12-24";
const SH2_OLD = { "mh1.3": "mh2.1", "mh1.4": "mh2.2", "mh2.1": "d1", "mh2.2": "d2", "mh2.3": "d3", "mh2.4": "d4", "mh3.1": "mh2.3", "mh3.2": "mh2.4", "mh3.3": "mh2.4h", "mh3.4": "mh2.4i" };
const oldSh2 = (id) => {
  if (id === "mh1.3f") return "mh1.3";
  if (id === "mh2.1d") return "mh1.4c";
  const m = id.match(/^(mh\d\.\d)(.*)$/);
  return m && SH2_OLD[m[1]] ? SH2_OLD[m[1]] + m[2] : id;
};
// The part of a Step cell that names the row's own step: drop anything in parentheses, and stop at a
// colon or at words that point at another step ("at the mh1.3 STOP", "from mh1.2", "feeds SH1 mh2.1").
// "(with mh1.2c verbs)" does log mh1.2c alongside, so it's kept apart.
export const ownStep = (step) => ({
  text: step.replace(/\([^)]*\)/g, "").split(/:|\b(?:at the|from|feeds|for|after|before|with)\b/i)[0],
  withIds: [...step.matchAll(/\(with ([^)]*)\)/gi)].map((x) => x[1]).join(" "),
});
// The step ids in a text, an old SH2 label read through the map. "mh3" with no step number counts only when asked for.
export const stepIds = (text, harness, date, noNumber = false) => {
  const out = [];
  for (const { 0: whole, 1: h, 2: raw, index } of text.matchAll(noNumber ? /\b(?:(SH[1-4])\s+)?(UH\d+(?:\.\d+)?[a-z]?\d*|TU\d*[a-z]?|mh\d\.\d+[a-z]*\d*|mh\d|d\d[a-z]*\d*)\b/gi
    : /\b(?:(SH[1-4])\s+)?(UH\d+(?:\.\d+)?[a-z]?\d*|TU\d*[a-z]?|mh\d\.\d+[a-z]*\d*|d\d[a-z]*\d*)\b/gi)) {
    if (/^d/i.test(raw) && (h || "").toUpperCase() !== "SH2") continue; // a deal label always carries SH2
    let id = raw.toLowerCase();
    const hk = /^(uh|tu)/.test(id) ? "" : (h || harness).toLowerCase();
    if (hk === "sh2" && date < SH2_OLD_BEFORE) id = oldSh2(id);
    out.push({ raw, id, key: hk ? `${hk} ${id}` : id, index, whole });
  }
  return out;
};
export const harnessOf = (path) => (/\/sh([234])\//.test(path) ? `sh${RegExp.$1}` : "sh1");
export const stepLog = (text) => (text.split(/^## Step log.*$/m)[1] || "").split(/^## /m)[0];
export const cellsOf = (line) => line.split("|").slice(1, -1).map((c) => c.trim());
// A time is HH:MM on the row's Date (the day of Start), or "YYYY-MM-DD HH:MM" for an End on a later day.
export const stamp = (date, v, tz = "") => { const m = (v || "").match(/^~?(?:(\d{4}-\d{2}-\d{2})\s+)?(\d{1,2}):(\d{2})$/);
  return m && +m[2] < 24 && +m[3] < 60 ? { dated: !!m[1], t: new Date(`${m[1] || date}T${m[2].padStart(2, "0")}:${m[3]}:00${tz}`).getTime() } : null; };
export const isWait = (step, writer) => /^waiting:/i.test(step) || (/\bSTOP\b/i.test(step) && /\b(yes|no)\b/i.test(step + " " + writer));
const RULE_38F = "2027-01-01"; // rows dated before it need no round numbers, fail reasons or Lesson
const CHECKED_BY = /`(?:critic|review|ledger|compliance|design:accessibility-review|design:design-critique)`/;
export const bare = (s) => { let p; do { p = s; s = s.replace(/\([^()]*\)/g, ""); } while (p !== s); return s; };
// The verdicts in a piece of a Checker cell: only the numbered ones (r1 fail) once it has any.
const words = (s) => { const r = [...bare(s).matchAll(/\br\d+ (pass|fail)\b/gi)];
  return (r.length ? r : [...s.matchAll(/\b(pass|fail)\b/gi)]).map((m) => m[1].toLowerCase()); };
const formOf = (checker, lesson, at) => {
  const out = [];
  for (const seg of bare(checker).split(";").filter((s) => CHECKED_BY.test(s)))
    if (!/\br\d+ (?:pass|fail)\b/i.test(seg) || /(?<!\br\d+ )\b(?:pass|fail)\b/i.test(seg)) out.push(`${at}: a verdict with no round number: "${seg.trim()}" (rule 38f)`);
  for (const [v] of checker.matchAll(/\br\d+ fail\b(?! \((?:work|logging|handoff from [a-z]+)\b)/gi)) out.push(`${at}: ${v} has no reason: work, logging or handoff from <agent> (rule 38f)`);
  if (!lesson) out.push(`${at}: Lesson cell is blank, write an id or "none" (rule 38f)`);
  else if (/\br\d+ fail \([^:)]*\b(?:work|handoff)\b/i.test(checker) && !/\bL-[\w.-]*\w/.test(lesson)) out.push(`${at}: a fail for work or a handoff has no lesson id (rule 38f)`);
  return out;
};

function main() { // the check itself, down to the end of the file
const json = process.argv.includes("--json");
const runPath = process.argv.filter((a) => !a.startsWith("--"))[2];
if (!runPath) { console.error("usage: node scripts/check-run.mjs <run.md>"); process.exit(2); }
const steps = new Map();
for (const dir of ["uh", "sh1", "sh2", "sh3", "sh4"]) {
  let files = [];
  try { files = readdirSync(join(SH, dir)); } catch { continue; }
  for (const f of files) {
    const m = f.match(/^(uh\d+(?:\.\d+)?|mh\d\.\d+[a-z]?)-/i) || (dir === "sh2" && (f.match(/^deal-(d\d)-/) || DEVICE_STEPS[f])) || (dir === "uh" && UH_DEVICES[f]);
    if (!m) continue;
    const text = readFileSync(join(SH, dir, f), "utf8");
    const line = (k) => (text.match(new RegExp(`^${k}:([^\\n]*(?:\\n(?![A-Z][a-z]+:|\\n|#)[^\\n]*)*)`, "m")) || [])[1] || "";
    const agent = line("Agent");
    const writerPart = (agent.split(/·/)[0] || "").replace(/^\s*writers?\s*/i, "");
    const checkerPart = (agent.match(/checkers?\s+(.*)$/is) || [])[1] || "";
    const subWriters = Object.fromEntries([...writerPart.matchAll(/\((mh\d\.\d+[a-z]+\d*):\s*`([^`]+)`\)/gi)].map((x) => [x[1].toLowerCase(), x[2]]));
    steps.set(dir === "uh" ? m[1].toLowerCase() : `${dir} ${m[1].toLowerCase()}`, {
      file: `${dir}/${f}`,
      writer: ticks(writerPart.replace(/\([^)]*\)/g, ""))[0],
      subWriters,
      checkers: groups(checkerPart.replace(/visual check[^;·]*?`design:design-critique`/i, "")),
      skills: groups(line("Skills")),
      visual: /rule 40/.test(agent),
    });
  }
}
// The step file for an id: the id itself, else drop trailing sub-step letters and digits.
const find = (key) => {
  for (let k = key; k.length; k = k.slice(0, -1)) {
    if (steps.has(k)) return steps.get(k);
    if (/[.\s]$/.test(k)) break;
  }
};

const run = readFileSync(runPath, "utf8");
const log = stepLog(run);
if (!log.trim()) { console.log(`${runPath}: no § Step log (rule 38)`); process.exit(1); }
const rows = log.split("\n").filter((l) => l.startsWith("|")).map(cellsOf);
const head = rows.shift().map((h) => h.toLowerCase());
const col = (name) => head.findIndex((h) => h.startsWith(name));
const C = { date: col("date"), start: col("start"), end: col("end"), step: col("step"), writer: col("writer"), skills: col("skills"), checker: col("checker"), lesson: col("lesson") };
const offset = (head[C.start] || "").match(/\(([^)]*)\)/)?.[1] || "";
const harness = harnessOf(runPath);

const latest = new Map(); // step key -> misses on its latest row
const timeMiss = [];
const formMiss = [];
const timed = [];
let openRows = 0;
const RULE_38E = "2026-12-07"; // rows dated before the rule aren't held to it
const dataRows = rows.filter((r) => !/^:?-+:?$/.test(r[0]));
const tz = /^[+-]\d{2}:\d{2}$/.test(offset) ? offset : "";
dataRows.forEach((r, n) => {
  const cell = (k) => (C[k] >= 0 ? r[C[k]] || "" : "");
  const date = cell("date"), step = cell("step"), at = `${date} ${step}`;
  if (C.start < 0 || C.end < 0) return;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { timeMiss.push(`${at}: Date isn't YYYY-MM-DD (rule 38e)`); return; }
  const needed = date >= RULE_38E;
  const open = !cell("end") && (n === dataRows.length - 1 || /\bpending\b/i.test(cell("checker")));
  const s = stamp(date, cell("start"), tz), e = stamp(date, cell("end"), tz);
  if (!s && needed) timeMiss.push(`${at}: no Start time (rule 38e)`);
  if (!e && needed && !open) timeMiss.push(`${at}: no End time; a step still running says "pending" in its Checker cell (rule 38e)`);
  if (open && s) openRows++;
  if (!s || !e) return;
  const waiting = isWait(step, cell("writer"));
  let minutes = (e.t - s.t) / 60000;
  if (minutes < 0 && !e.dated) minutes += 1440;
  if (minutes < 0 || (minutes > 720 && !waiting)) { timeMiss.push(`${at}: ${minutes < 0 ? "End before Start" : "over 12 h"}, check the times (rule 38e)`); return; }
  timed.push({ date, start: cell("start"), end: cell("end"), startMs: s.t, minutes: Math.round(minutes), waiting, step,
    writer: cell("writer"), estimated: /~/.test(cell("start") + cell("end")) });
});
if ((C.start < 0 || C.end < 0) && dataRows.some((r) => (C.date >= 0 ? r[C.date] : "") >= RULE_38E))
  timeMiss.push("§ Step log has no Start and End columns (rule 38e, step-template.md § The run folder)");
for (const r of dataRows) {
  const cell = (k) => (C[k] >= 0 ? r[C[k]] || "" : "");
  if ((/\byes\b/i.test(cell("step") + " " + cell("writer")) || isWait(cell("step"), cell("writer"))) && !/\bre-?run\b/i.test(cell("step"))) continue; // records a STOP's answer or a wait
  if (cell("date") >= RULE_38F && !/\bpending\b/i.test(cell("checker"))) formMiss.push(...formOf(cell("checker"), cell("lesson"), `${r[0]} ${cell("step")}`));
  const called = new Set(ticks(cell("skills").replace(/`[^`]+`\s+not called/gi, ""))); // "`x` not called" isn't a call
  const checkedBy = new Set(ticks(cell("checker")));
  const numbered = /\br\d+ (?:pass|fail)\b/i.test(bare(cell("checker")));
  const checkerText = numbered ? bare(cell("checker")) : cell("checker"); // a reason can hold any word
  const verdicts = words(checkerText);
  // A name's own verdict: the last pass or fail between it and the next backticked name.
  const verdictOf = (name) => {
    const parts = checkerText.split(/(`[^`]+`)/);
    const i = parts.lastIndexOf(`\`${name}\``);
    return i < 0 ? null : words(parts[i + 1] || "").at(-1) || null;
  };
  // An old id in "(with ...)" with no step file is skipped rather than flagged.
  const { text, withIds } = ownStep(cell("step"));
  for (const { raw, id, key } of stepIds(text + " " + withIds, harness, cell("date"))) {
    const s = find(key);
    const at = `${r[0]} ${raw}`;
    const miss = [];
    latest.set(key, miss);
    if (!s) { if (withIds.includes(raw)) latest.delete(key); else miss.push(`${at}: no step file for ${key}`); continue; }
    const writer = s.subWriters[id] || s.writer;
    // "not `scout`" doesn't name the writer, and a logged miss is a miss whoever else the cell names.
    if (writer && (!cell("writer").replace(/\bnot\s+`[^`]+`/gi, "").includes(writer) || /rule 38c? miss|main session (?:wrote|ran|fixed|took)/i.test(cell("writer"))) && !/rule 38 flex/.test(cell("writer")))
      miss.push(`${at}: writer should be \`${writer}\` (${s.file}), row says "${cell("writer")}"`);
    for (const g of s.skills) if (!g.optional && !g.any.some((k) => called.has(k)))
      miss.push(`${at}: skill \`${g.any.join("` or `")}\` not called`);
    for (const g of s.checkers) if (!g.optional && !g.any.some((k) => checkedBy.has(k)))
      miss.push(`${at}: checker \`${g.any.join("` or `")}\` missing`);
    for (const k of checkedBy) if (verdictOf(k) === "fail") miss.push(`${at}: \`${k}\` verdict is fail`);
    if (!verdicts.length) miss.push(`${at}: no checker verdict`);
    else if (verdicts.at(-1) !== "pass") miss.push(`${at}: last verdict is fail (a fix with no re-check is not a pass)`);
    if (s.visual && !["design:accessibility-review", "design:design-critique"].every((k) => cell("checker").includes(k)))
      miss.push(`${at}: visual check missing (rule 40: accessibility-review and design-critique)`);
  }
}
const miss = [...latest.values()].flat().concat(timeMiss, formMiss);
const hm = (m) => `${Math.floor(m / 60)} h ${m % 60} m`;
const span = (t) => [t.startMs, t.startMs + t.minutes * 60000];
// The minutes covered by at least one row in the list (overlapping rows count once).
const busyOf = (list) => { let total = 0, end = -Infinity;
  for (const [a, b] of list.map(span).sort((x, y) => x[0] - y[0])) { if (b <= end) continue; total += b - Math.max(a, end); end = b; }
  return Math.round(total / 60000); };
const agentHours = timed.filter((t) => !t.waiting).reduce((a, t) => a + t.minutes, 0);
const logged = busyOf(timed), wait = busyOf(timed.filter((t) => t.waiting));
const busy = logged - wait; // a wait inside a step's span is taken out of agent time
const wall = timed.length ? Math.round((Math.max(...timed.map((t) => span(t)[1])) - Math.min(...timed.map((t) => t.startMs))) / 60000) : 0;
const gap = Math.max(0, wall - logged);
const est = timed.filter((t) => t.estimated).length;
if (json) {
  console.log(JSON.stringify({ run: runPath, ok: !miss.length, misses: miss, offset, timedRows: timed.length, openRows, estimatedRows: est,
    wallMinutes: wall, busyMinutes: busy, agentMinutes: agentHours, waitingMinutes: wait, unloggedMinutes: gap,
    rows: timed.map(({ startMs, ...t }) => t) }, null, 2));
} else {
  console.log(miss.length ? miss.join("\n") : "ok");
  if (timed.length) console.log(`time: ${hm(wall)} wall clock; agents busy ${hm(busy)} and did ${hm(agentHours)} of work (parallel rows add up); ${hm(wait)} waiting on a person; ${hm(gap)} with no row; ${timed.length} timed rows${est ? `, ${est} estimated (~)` : ""}${openRows ? `, ${openRows} still open` : ""}`);
}
process.exit(miss.length ? 1 : 0);
}
if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main();
