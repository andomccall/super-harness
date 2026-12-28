#!/usr/bin/env node
// Scores each writer agent's instructions from the runs' Step logs: how often a step passes every
// checker on round one, which lessons repeat, what a checker passed that later broke. Then it says
// whose instructions to fix next, or that it's too close or too few to call.
//   node ${CLAUDE_PLUGIN_ROOT}/play/scripts/agent-scores.mjs <run.md or folder>... [--since <YYYY-MM-DD>] [--lessons <file>]... [--json]
// Every number is counted from the files. What they don't say reads [unknown], never 0. A cell with
// numbered verdicts (rule 38f) is read directly; any other cell is read by the phrase table below.
// Rows, labels, waits and minutes are read with check-run.mjs's own functions. Read only.
// Exit 0: a report. 1: a report with no checked step in the window. 2: bad usage or an unreadable path.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { AS_ROLE, FIX_WORDS, LOOSE, NAME, SH, bare, cellsOf, closing, fill, flat, harnessOf, inPeriod, isName, isWait, labelsOf, numberedIn, periodOf, stamp, stepIds, stepLog, swapsFor, ticks, withoutDenied } from "./check-run.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const UNKNOWN = "[unknown]", MAIN = "main session", VISUAL = "visual check";
const CHECKERS = ["critic", "review", "ledger", "compliance", VISUAL];
const MIN_STEPS = 10, MIN_RUNS = 3, CLOSE = 10; // rule of the pick: enough steps, enough runs, points that count as close

// ---- The command
const stop = (m) => { console.error(`${m}\nusage: node agent-scores.mjs <run.md or folder>... [--since <YYYY-MM-DD>] [--lessons <file>]... [--json]`); process.exit(2); };
const read = (p) => { try { return readFileSync(p, "utf8"); } catch { return stop(`can't read ${p}`); } };
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || "") && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
const inputs = [], lessonFiles = [];
let since = "", json = false;
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a === "--json") json = true;
  else if (a === "--since") { since = process.argv[++i]; if (!isDate(since)) stop("--since needs a date"); }
  else if (a === "--lessons") { if (!process.argv[i + 1]) stop("--lessons needs a file"); lessonFiles.push(process.argv[++i]); }
  else if (a.startsWith("--")) stop(`unknown option ${a}`);
  else inputs.push(a);
}
if (!inputs.length) stop("no run given");
const inWindow = (date) => isDate(date) && (!since || date >= since); // a row with no readable date is under Not counted

const findRuns = (p) => {
  let dir;
  try { dir = statSync(p).isDirectory(); } catch { return stop(`can't read ${p}`); }
  if (!dir) return [p];
  let entries;
  try { entries = readdirSync(p, { withFileTypes: true }); } catch { return stop(`can't read ${p}`); }
  return entries.sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((e) =>
    e.isDirectory() ? (e.name === "node_modules" || e.name.startsWith(".") ? [] : findRuns(join(p, e.name))) : e.name === "run.md" ? [join(p, e.name)] : []);
};

// ---- Who wrote it
const agentDirs = [join(SH, "..", "agents"), join(here, "..", ".claude", "agents")].filter((d) => existsSync(d));
const AGENTS = new Set(agentDirs.flatMap((d) => readdirSync(d)).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)));
// The agents a Writer cell charges, [MAIN], or [] when it names none. "`critic`'s fixes" and what follows
// "then main session" are the session's small edits, not another writer.
// "`her-agent` as `design`" is the project's own agent in that role: its work, never the play's `design`.
// A project's own `design.md` in that role is "design (this project's)", so its results stay out of the play's.
const chargedTo = (written, swaps) => {
  const whole = bare(withoutDenied(written).replace(/\((\s*as\b[^()]*)\)/gi, " $1 ")); // "(as `design`)" is the claim, any other parenthesis an aside
  const mine = (n, role) => (swaps[role] === n && AGENTS.has(n) ? `${n} (this project's)` : n.replace(/^super-harness:/, ""));
  const swapped = [...whole.matchAll(AS_ROLE)].map((m) => mine(m[1], m[2].toLowerCase())), cell = whole.replace(AS_ROLE, "").replace(LOOSE, "");
  const text = bare(cell).replace(/\bnot\s+`[^`]+`|`[^`]+`['’]s\b|\bthen (?:the )?main session\b[^;]*/gi, "").trim();
  const main = /^(?:the )?main session\b/i.test(text);
  const named = ticks(text).map((n) => n.replace(/^super-harness:/, "")).filter((n) => AGENTS.has(n) || (!main && isName(n) && !/[:/]/.test(n)));
  named.push(...swapped, ...ticks(text).filter((n) => !AGENTS.has(n) && Object.values(swaps).includes(n)));
  if (!named.length && AGENTS.has(text.match(/^[a-z][a-z-]*/)?.[0])) named.push(text.match(/^[a-z][a-z-]*/)[0]);
  return named.length ? [...new Set(named)].sort() : main ? [MAIN] : [];
};

// ---- Which step it is
const FIX = new RegExp(`\\b${FIX_WORDS}`, "i");

// ---- What a checker said
// The text with parentheses dropped, except "(round 2 ...)", kept as a mark. `at` maps each character back to the cell.
const M0 = "\u0001", M1 = "\u0002";
const clean = (raw) => {
  let t = "";
  const at = [];
  for (let i = 0; i < raw.length; i++) {
    const end = raw[i] === "(" ? closing(raw, i) : -1;
    if (end < 0) { t += raw[i]; at.push(i); continue; }
    const round = raw.slice(i + 1, end).match(/^rounds? (\d+)/i);
    if (round) for (const ch of M0 + round[1] + M1) { t += ch; at.push(i); }
    i = end;
  }
  at.push(raw.length);
  return { t, at };
};
// The phrase table: what a phrase says about round one, and what it says about the last round.
const PHRASES = [
  [/\b(?:pending|not run|not checked yet|n\/a|stopped|owed)\b/gi, "none"],
  [/\b\d+ pass(?:ed|es)?, [1-9]\d* fail(?:ed|s)?\b/gi, "fail"],
  [/\bmh\d[\w.]* pass(?:ed|es)?\s*,(?:[^;]*?,)?\s*mh\d[\w.]* fail(?:ed|s)?\b/gi, "fail"],
  [/\bpass(?:ed|es)? on [^,;.\u0001]+, fail(?:ed|s)?\b/gi, "fail"],
  [/\bpass(?:ed|es)?, \w[^,;.\u0001]* one change\b/gi, "fail"],
  [/\b(?:mostly pass|partial|revise)\b/gi, "fail"],
  [/\bpass(?:ed|es)? on the (?:(?!1st\b)\d+(?:st|nd|rd|th)|second|third|fourth|fifth)(?: and (?:the )?\w+)? checks?\b/gi, "fail", "pass"],
  [/\bpass(?:ed|es)? (?:after|on re-check)\b/gi, "fail", "pass"],
  [/\b(?:do(?:n[’']t| not) ship|not signed off|(?:not|didn[’']t) pass(?:ed)?)\b/gi, "fail"],
  [/(?<!\b0 )\b(?:fail|failed|fails)\b/gi, "fail"],
  [/\bdidn[’']t tie\b|\b[1-9]\d* (?:figures wrong|lines off|misses)\b/gi, "fail"],
  [/\b(\d+) of (\d+)\b/gi, (m) => (m[1] === m[2] ? "pass" : "fail")],
  [/\b(?:pass|passed|passes|ship|sign off)\b/gi, "pass"],
];
// Every phrase in a text, left to right, the longer one where two start together.
const phrasesIn = (t) => {
  const all = PHRASES.flatMap(([re, first, last]) => [...t.matchAll(re)].map((m) => {
    const v = typeof first === "function" ? first(m) : first;
    return { start: m.index, end: m.index + m[0].length, first: v, last: last || v };
  })).sort((a, b) => a.start - b.start || b.end - a.end);
  const out = [];
  for (const p of all) if (!out.length || p.start >= out.at(-1).end) out.push(p);
  return out;
};
const SKIP = new RegExp(`^(?:\\s|${M0}\\d+${M1})*`);
// The verdicts in one Checker cell: { checker, skill, text span, first, last, round, reasons } in cell order.
const verdictsIn = (raw) => {
  const { t, at } = clean(raw);
  const numbers = numberedIn(raw);
  const names = [...t.matchAll(NAME)].map((m) => ({ checker: m[1]?.toLowerCase() || VISUAL, skill: m[2]?.toLowerCase(), start: m.index, end: m.index + m[0].length }));
  // A name heads a verdict when a dot, a colon or a verdict word follows it.
  for (const [i, n] of names.entries()) {
    const rest = t.slice(n.end, names[i + 1]?.start ?? t.length), gap = rest.match(SKIP)[0].length, after = rest.slice(gap);
    const mark = /^[·:]/.test(after) ? gap : n.checker === VISUAL ? (rest.match(/^(?:(?!\.\s)[^·:;]){0,60}(?=[·:])/)?.[0].length ?? -1) : -1;
    if (mark >= 0) n.text = n.end + mark + 1;
    else if (phrasesIn(after)[0]?.start === 0 || /^r\d+ (?:pass|fail)\b/i.test(after)) n.text = n.end + gap;
  }
  // So does a name in a list with one that does, and "`x` failed it on N fixes and `y` on N". A heading
  // with nothing under it but the next name ("rule 40: `design:...` · fail") is the same list.
  for (let i = names.length - 2; i >= 0; i--) {
    const n = names[i], next = names[i + 1];
    const between = t.slice(n.text ?? n.end, next.start).replace(new RegExp(`${M0}\\d+${M1}`, "g"), "").trim();
    if (next.text !== undefined && (n.text === undefined ? /^(?:,|,?\s*and|with)$/i.test(between) : !between)) n.text = next.text;
  }
  for (const [i, n] of names.entries()) {
    const prev = names[i - 1];
    if (n.text === undefined && prev?.text !== undefined && /^\s*(?:fail|pass)\w*(?: it)? on [^;.]* and\s*$/i.test(t.slice(prev.text, n.start)) && /^\s*on \d/.test(t.slice(n.end))) { n.text = prev.text; n.until = n.start; }
  }
  const heads = names.filter((n) => n.text !== undefined);
  return heads.map((n) => {
    let end = n.until ?? Math.min(t.length, ...heads.filter((h) => h.start >= n.text).map((h) => h.start));
    const main = t.slice(n.text, end).match(/(?:^|[;.,·:])\s*(?:the )?main session\b/i);
    if (main) end = n.text + main.index;
    const text = t.slice(n.text, end), out = { checker: n.checker, skill: n.skill, said: raw.slice(at[n.text], at[end]) };
    const rounds = [...text.matchAll(new RegExp(`${M0}(\\d+)${M1}`, "g"))].map((m) => +m[1]);
    const phrases = phrasesIn(text), known = phrases.filter((p) => p.first !== "none");
    const wordsAfter = (e) => raw.slice(at[n.text + e], at[end]);
    if (numbers.length) {
      const all = numbers.filter((v) => v.index >= at[n.text] && v.index < at[end]).map((v) => ({ ...v, after: raw.slice(v.end, at[end]) }));
      if (!all.length) return { ...out, first: phrases.length && !known.length ? "none" : "unknown", last: "unknown", rounds: [] };
      return { ...out, first: all[0].verdict, last: all.at(-1).verdict, round: all[0].round, lastRound: all.at(-1).round, rounds: all.map((a) => a.round), reasons: all[0].reasons, after: all[0].after };
    }
    if (!known.length) return { ...out, first: phrases.length ? "none" : "unknown", last: phrases.length ? "none" : "unknown", rounds };
    const round = text.slice(known[0].end, known[1]?.start).match(new RegExp(`^[^,;.]*?${M0}(\\d+)${M1}`))?.[1];
    return { ...out, first: known[0].first, last: known.at(-1).last, round: round ? +round : undefined, rounds, implied: known[0].first !== known[0].last, reasons: [], after: wordsAfter(known[0].end) };
  });
};
// One checker's part of a row. The visual check is two skills: it fails when either one does.
const partOf = (all, checker) => {
  const mine = all.filter((v) => v.checker === checker && v.first !== "none");
  if (!mine.length) return null;
  const pick = [mine[0], ...["accessibility-review", "design-critique"].map((s) => mine.find((v) => v.skill === s))].filter(Boolean);
  const first = pick.find((v) => v.first === "fail") || pick.find((v) => v.first === "unknown") || pick[0];
  const ends = [mine.at(-1), ...["accessibility-review", "design-critique"].map((s) => mine.findLast((v) => v.skill === s))].filter(Boolean);
  const last = ends.find((v) => v.last === "fail") || ends.find((v) => v.last === "unknown") || ends[0];
  return { ...first, last: last.last, lastRound: Math.max(...ends.map((v) => v.lastRound || 0)) || undefined, rounds: mine.flatMap((v) => v.rounds) };
};

// ---- Lessons
const ID = /\bL-[\w.-]*\w/g;
const idsIn = (text) => fill(text, [...text.matchAll(ID)].map((m) => ({ value: m[0], index: m.index, raw: m[0] })));
const lessonsOf = (cells, at) => {
  const cell = at.lesson >= 0 ? cells[at.lesson] || "" : "";
  if (cell) return { ids: [...new Set(idsIn(bare(cell)))], noId: !/^(?:none|n\/a|-|\?)/i.test(cell) && !idsIn(cell).length, cell };
  const after = cells.flatMap((c) => [...c.matchAll(/\blessons?:?\s+(`?L-[\w.-]*\w`?(?:(?:\s*,\s*|\s+)(?:(?:and|to)\s+)?`?L-[\w.-]*\w`?)*)/gi)].map((m) => m[1]));
  return { ids: [...new Set(after.flatMap(idsIn))], noId: false, cell: "" };
};
const escaped = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// An id's own words: those beside it in the Lesson cell.
const besideId = (cell, id) => {
  const m = cell.match(new RegExp(`${escaped(id)}(?![\\w-]|\\.\\w)\`?\\s*`));
  if (!m) return "";
  const rest = cell.slice(m.index + m[0].length), shut = rest[0] === "(" ? closing(rest, 0) : -1;
  return (shut > 0 ? rest.slice(1, shut) : rest.split(/[;,]?\s*\bL-/)[0]).replace(/^[\s:,;·-]+|[\s,;]+$/g, "").replace(/^(?:to|and)$/i, "");
};
// play id -> one { date, text, from } per meaning, the earliest date of each, and the earliest date of all.
const table = new Map();
for (const f of [join(SH, "lessons.md"), ...lessonFiles]) for (const l of read(f).split("\n").filter((x) => /^\|\s*L-/.test(x))) {
  const [id, date, text] = cellsOf(l), known = table.get(id) || { date, meanings: [] }, same = known.meanings.find((m) => flat(m.text) === flat(text));
  if (!same) known.meanings.push({ date, text, from: basename(f) });
  else if (date < same.date) same.date = date;
  if (date < known.date) known.date = date;
  table.set(id, known);
}

// ---- Read the runs
const runs = new Map(), noLog = [], copies = [];
const section = (text, name) => (text.split(new RegExp(`^## ${name}\\b.*$`, "m"))[1] || "").split(/^## /m)[0];
// The rows of the first table in a text, or null when a column it needs isn't there.
const tableIn = (text, needs) => {
  const rows = text.split("\n").filter((l) => l.startsWith("|")).map(cellsOf);
  const head = (rows.shift() || []).map((h) => h.toLowerCase());
  if (!needs.every((n) => head.some((h) => h.startsWith(n)))) return null;
  return rows.filter((r) => !/^:?-+:?$/.test(r[0])).map((r) => (name) => r[head.findIndex((h) => h.startsWith(name))] || "");
};
for (const path of [...new Set(inputs.flatMap(findRuns).map((p) => resolve(p)))]) {
  const text = read(path), dir = dirname(path), name = `${basename(dirname(dir))}/${basename(dir)}`;
  const heading = text.search(/^## Step log/m), log = heading < 0 ? "" : stepLog(text);
  let line = heading < 0 ? 0 : text.slice(0, heading).split("\n").length;
  const lines = log.split("\n").map((l, i) => ({ l, line: line + i })).filter((x) => x.l.startsWith("|")).map((x) => ({ cells: cellsOf(x.l), line: x.line }));
  const head = (lines.shift()?.cells || []).map((h) => h.toLowerCase()), col = (n) => head.findIndex((h) => h.startsWith(n));
  const at = { date: col("date"), start: col("start"), end: col("end"), step: col("step"), writer: col("writer"), checker: col("check"), lesson: col("lesson"), output: col("output") };
  const missing = ["step", "writer", "checker"].filter((k) => at[k] < 0);
  if (heading < 0 || !head.length) { noLog.push({ run: name, why: "no Step log" }); continue; }
  if (missing.length) { noLog.push({ run: name, why: `no ${missing.map((k) => k[0].toUpperCase() + k.slice(1)).join(" or ")} column` }); continue; }
  const data = lines.filter((r) => !/^:?-+:?$/.test(r.cells[0])), rows = data.filter((r) => r.cells.length === head.length);
  const ragged = data.filter((r) => r.cells.length !== head.length).map((r) => ({ run: name, line: r.line, cells: r.cells.length, columns: head.length }));
  const run = { name, path, dir, text, at, rows, ragged, steps: [] };
  const other = runs.get(name);
  if (other) { const [kept, left] = rows.length > other.rows.length ? [run, other] : [other, run]; copies.push({ run: name, used: kept.path, notUsed: left.path }); runs.set(name, kept); }
  else runs.set(name, run);
}
const counted = [...runs.values()];

// ---- Rows into steps
const events = [], noIdRows = [], noDate = [];
for (const run of counted) {
  const harness = harnessOf(run.path), swaps = swapsFor(run.path);
  for (const row of run.rows) {
    const cell = (k) => (run.at[k] >= 0 ? row.cells[run.at[k]] || "" : "");
    Object.assign(row, { date: cell("date"), start: cell("start"), end: cell("end"), step: cell("step"), writer: cell("writer"), checker: cell("checker"), output: cell("output") });
    row.wait = isWait(row.step, row.writer);
    if (row.wait) continue;
    if (!isDate(row.date)) noDate.push({ run: run.name, line: row.line });
    row.writers = chargedTo(row.writer, swaps);
    const lessons = lessonsOf(row.cells, run.at);
    if (lessons.noId) noIdRows.push(row);
    const who = row.writers.join(" + ") || `?${flat(row.writer)}`;
    // The newest step holding every label, this writer's first; `anyone` when it needn't be the same writer.
    const holding = (labels, anyone) => { const all = run.steps.filter((s) => labels.every((l) => s.labels.includes(l)));
      return all.findLast((s) => s.who === who) || (anyone ? all.at(-1) : undefined); };
    const via = row.step.match(/\(via ([^)]*)\)/i), { labels, has } = labelsOf(row.step, row.date, harness);
    let step;
    if (via) for (let l = stepIds(via[1], harness, row.date, true)[0]?.key || ""; l && !step && !/[.\s]$/.test(l); l = l.slice(0, -1)) step = holding([inPeriod(l, periodOf(row.step).period)], true);
    else if (FIX.test(row.step)) step = has ? holding(labels, true) : undefined;
    else if (!(step = holding(labels))) run.steps.push(step = { run: run.name, line: row.line, date: row.date, labels, writers: row.writers, who, wrote: row.writer, checkers: {}, rows: [], lessons: new Set() });
    if (!step) continue; // minutes only
    step.rows.push(row); row.of = step;
    const said = verdictsIn(row.checker);
    for (const c of CHECKERS) {
      const v = partOf(said, c);
      if (!v) { const none = said.filter((x) => x.checker === c); if (none.length) (step.early ??= {})[c] = Math.min(step.early?.[c] ?? Infinity, ...none.flatMap((x) => x.rounds)); continue; }
      const mine = step.checkers[c];
      if (mine) { mine.last = v.last; mine.lastRound = v.lastRound; continue; }
      // A pass marked round 2 or later with no earlier round in the log: the earlier one was a fail.
      // Unless another writer had the step first: that fail was theirs, and this one is judged on its own first try.
      const taken = run.steps.some((s) => s !== step && s.checkers[c] && s.line < step.line && step.labels.every((l) => s.labels.includes(l)));
      const implied = v.implied || (v.first === "pass" && v.round > 1 && Math.min(step.early?.[c] ?? Infinity, ...v.rounds) >= v.round);
      step.checkers[c] = { round1: implied ? (taken ? "pass" : "fail") : v.first, reasons: v.reasons || [], last: v.last, lastRound: v.lastRound, after: v.after || "", said: v.said, line: row.line };
    }
    for (const id of lessons.ids) if (!step.lessons.has(id)) { step.lessons.add(id); events.push({ id, run, step, date: row.date, line: row.line, cell: lessons.cell }); }
  }
  for (const s of run.steps) {
    const all = Object.values(s.checkers), fails = all.filter((c) => c.round1 === "fail");
    s.result = !all.length ? "not checked" : fails.length ? "failed" : all.some((c) => c.round1 === "unknown") ? "unknown" : "passed";
    s.loggingOnly = fails.length > 0 && fails.every((c) => c.reasons.length && c.reasons.every((r) => r === "logging"));
    const rounds = all.map((c) => (c.last === "pass" ? c.lastRound : undefined));
    s.rounds = all.length && rounds.every(Boolean) ? Math.max(...rounds) : undefined;
  }
}
const allSteps = counted.flatMap((r) => r.steps).filter((s) => inWindow(s.date)); // a step is dated by its first row
const steps = allSteps.filter((s) => s.writers.length);
const isChecked = (s) => s.result === "passed" || s.result === "failed";

// ---- Repeat lessons
const byDate = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
// A lesson dated after the row can't be the one the row means. Two that could be: neither is quoted.
const textOf = (e) => {
  const known = table.get(e.id), could = known?.meanings.filter((m) => m.date <= e.date) || [];
  if (could.length === 1) return could[0].text + (known.meanings.length > 1 ? ` (${could[0].from})` : "");
  const bullet = e.run.text.match(new RegExp(`^\\s*[-*]\\s+[*\`]*${escaped(e.id)}(?![\\w-]|\\.\\w)[*\`]*[\\s:.,-]*(.+(?:\\n[ \\t]+(?![-*] ).+)*)`, "m"));
  return bullet?.[1].replace(/\s*\n\s*/g, " ").trim() || besideId(e.cell, e.id) || UNKNOWN;
};
const repeats = [], unclear = [];
for (const id of new Set(events.map((e) => e.id))) {
  const all = events.filter((e) => e.id === id).sort(byDate), known = table.get(id), seen = new Set(), clash = known?.meanings.length > 1;
  all.forEach((e, i) => {
    const first = !seen.has(e.run); seen.add(e.run);
    if (clash) { if (!first) repeats.push(e); else if (i > 0 || e.date > known.date) unclear.push(e); }
    else if (known ? e.date > known.date || i > 0 : !first) repeats.push(e);
  });
}
const repeatsIn = repeats.filter((e) => inWindow(e.date)), unclearIn = unclear.filter((e) => inWindow(e.date));

// ---- Checker misses
const misses = [], breaksUnknown = [], gaps = [], badFiles = [], withFile = new Set(), late = new Set();
const checkerName = (c) => { const n = c.replace(/`/g, "").trim().toLowerCase(); return /^design:|^rule 40|^visual check/.test(n) ? VISUAL : n; };
const prsIn = (s) => [...s.matchAll(/\bPRs?\s+(#?\d+(?:(?:\s*,\s*|\s+)(?:and\s+)?#?\d+\b)*)|\/pull\/(\d+)/gi)].flatMap((m) => (m[1] || m[2]).match(/\d+/g));
for (const run of counted) {
  const tied = new Set(), post = join(run.dir, "sh1-post.md"), named = run.steps.filter((s) => s.writers.length);
  // The checker's miss when its last verdict is a pass on every step found.
  const charge = (found, checker, b) => (found.length && CHECKERS.includes(checker) && found.every((s) => s.checkers[checker]?.last === "pass") ? misses : breaksUnknown).push({ run: run.name, checker, ...b });
  if (existsSync(post)) {
    const text = section(read(post), "What broke");
    const rows = tableIn(text, ["date", "what", "source", "step", "checker"]);
    if (rows) withFile.add(run); else badFiles.push({ run: run.name, file: "sh1-post.md", why: "no § What broke table with Date, What broke, Source, Step and Checker" });
    for (const r of rows || []) {
      for (const t of r("source").match(/\bT-\d+\b/g) || []) tied.add(t);
      if (!isDate(r("date"))) { badFiles.push({ run: run.name, file: "sh1-post.md", why: `no readable date on "${r("what")}"` }); continue; }
      if (!inWindow(r("date"))) continue;
      late.add(run);
      const b = { date: r("date"), what: r("what"), source: r("source") };
      if (/^none$/i.test(r("step"))) { gaps.push({ run: run.name, ...b }); continue; }
      const { labels, has } = labelsOf(r("step"), r("date"), "sh1");
      const found = has ? named.filter((s) => labels.every((l) => s.labels.includes(l))) : [];
      const said = [...new Set(r("checker").split(/,|\band\b/).map(checkerName).filter(Boolean))];
      for (const c of said.length ? said : ["not named"]) charge(found, c, b);
    }
  }
  const dir = join(run.dir, "trueup");
  for (const d of existsSync(dir) ? readdirSync(dir).filter((x) => /^\d{4}-\d{2}-\d{2}/.test(x)).sort() : []) {
    const [app, again] = ["app.md", "recheck.md"].map((f) => join(dir, d, f));
    if (!existsSync(again)) continue;
    const before = existsSync(app) ? tableIn(read(app), ["row", "verdict", "pr"]) : null, after = tableIn(read(again), ["row", "verdict"]);
    const bad = !after?.length ? "recheck.md" : !before?.length ? "app.md" : "";
    if (bad) { badFiles.push({ run: run.name, file: `trueup/${d}/${bad}`, why: "no table with Row and Verdict, so its recheck isn't read" }); continue; }
    withFile.add(run);
    if (!inWindow(d.slice(0, 10))) continue;
    late.add(run);
    for (const r of after) {
      const id = r("row"), was = before.find((x) => x("row") === id);
      if (was?.("verdict").toLowerCase() !== "live" || !["partial", "not live", "preview"].includes(r("verdict").toLowerCase()) || tied.has(id)) continue;
      tied.add(id);
      const prs = was("pr").match(/\d+/g) || [];
      charge(named.filter((s) => s.rows.some((x) => prsIn(`${x.checker} ; ${x.output}`).some((p) => prs.includes(p)))), "review", { date: d.slice(0, 10), what: `${id}: ${r("seen")}`, source: id });
    }
  }
}
const windowRuns = counted.filter((r) => r.rows.some((x) => inWindow(x.date)) || late.has(r));
const reach = windowRuns.filter((r) => withFile.has(r)).length;

// ---- Minutes, from check-run.mjs --json
const minutes = new Map(), noEnd = [], noTime = [], noClock = [];
for (const run of windowRuns) {
  if (run.at.start < 0 || run.at.end < 0) { noClock.push(run.name); continue; }
  let timed = [];
  try {
    let out;
    try { out = execFileSync(process.execPath, [join(here, "check-run.mjs"), "--json", run.path], { maxBuffer: 1 << 26, stdio: ["ignore", "pipe", "ignore"] }); }
    catch (e) { out = e.stdout; } // it exits 1 on any miss, the totals still print
    timed = JSON.parse(out.toString()).rows;
  } catch { noClock.push(run.name); continue; }
  let next = 0;
  for (const row of run.rows) {
    const found = timed.findIndex((t, i) => i >= next && ["date", "start", "end", "step", "writer"].every((k) => t[k] === row[k])), t = timed[found];
    if (t) {
      next = found + 1;
      row.from = stamp(row.date, row.start, "Z").t; row.to = row.from + t.minutes * 60000; row.estimated = t.estimated;
    } else if (!row.wait && inWindow(row.date)) (row.end ? noTime : noEnd).push(row);
  }
  const waits = run.rows.filter((r) => r.wait && r.from !== undefined).sort((a, b) => a.from - b.from), spells = new Set();
  for (const row of run.rows) {
    if (row.wait || row.from === undefined || !row.writers.length || !inWindow(row.date)) continue;
    const who = row.writers.join(" + "), spell = `${who}|${row.from}|${row.to}`;
    const m = minutes.get(who) || { total: 0, estimated: 0, steps: new Set() };
    minutes.set(who, m);
    if (row.of?.who === who) m.steps.add(row.of);
    if (spells.has(spell)) continue; // several rows logged on one span
    spells.add(spell);
    let ms = row.to - row.from, end = -Infinity;
    for (const w of waits) if (w.from >= row.from && w.to <= row.to && w.to > end) { ms -= w.to - Math.max(w.from, end); end = w.to; }
    m.total += ms / 60000; if (row.estimated) m.estimated += ms / 60000;
  }
}

// ---- Add up
const hasReason = (s) => Object.values(s.checkers).every((c) => c.round1 !== "fail" || c.reasons.length);
const tally = (list) => {
  const checked = list.filter(isChecked), kept = checked.filter((s) => !s.loggingOnly), failed = checked.filter((s) => s.result === "failed"), rounds = checked.map((s) => s.rounds).filter(Boolean);
  return { passed: checked.length - failed.length, checked: checked.length, unknown: list.filter((s) => s.result === "unknown").length, notChecked: list.filter((s) => s.result === "not checked").length,
    failed: failed.length, loggingOnly: failed.filter((s) => s.loggingOnly).length, withReason: failed.filter(hasReason).length,
    kept: kept.length, keptRuns: new Set(kept.map((s) => s.run)).size, roundsToPass: rounds.length ? rounds.reduce((a, b) => a + b, 0) / rounds.length : null, roundsKnown: rounds.length,
    runs: new Set(checked.map((s) => s.run)).size };
};
const groups = [...new Set([...steps.map((s) => s.who), ...minutes.keys()])].map((who) => {
  const mine = steps.filter((s) => s.who === who), t = tally(mine), said = events.filter((e) => e.step.who === who && inWindow(e.date)), m = minutes.get(who);
  const withId = new Set(said.map((e) => e.step)), timed = m?.steps || new Set(), or = (known, v) => (known ? v : null);
  return { who, names: who.split(" + "), ...t, loggingOnly: or(t.withReason || (t.checked && !t.failed), t.loggingOnly),
    repeats: or(withId.size, repeatsIn.filter((e) => e.step.who === who).length), stepsWithId: withId.size, steps: new Set([...mine, ...withId]).size,
    minutes: m ? { total: m.total, estimated: m.estimated, steps: timed.size, of: new Set([...mine, ...timed]).size } : null };
}).sort((a, b) => (a.who === MAIN) - (b.who === MAIN) || b.checked - a.checked || (a.who < b.who ? -1 : 1));
// Enough to call once the fails for logging only are out.
const enough = (w) => w.kept >= MIN_STEPS && w.keptRuns >= MIN_RUNS;
const writers = groups.filter((g) => g.names.length === 1).map((g) => ({ ...g, eligible: g.who !== MAIN && enough(g) }));
const shared = groups.filter((g) => g.names.length > 1);
const checkers = CHECKERS.map((c) => {
  const known = steps.map((s) => s.checkers[c]?.round1).filter((v) => v === "pass" || v === "fail");
  return { checker: c, checked: known.length, unknown: steps.filter((s) => s.checkers[c]?.round1 === "unknown").length, failed: known.filter((v) => v === "fail").length, misses: reach ? misses.filter((m) => m.checker === c).length : null };
}).filter((c) => c.checked || c.unknown || c.misses);
const reasoned = steps.flatMap((s) => Object.values(s.checkers).filter((c) => c.round1 === "fail" && c.reasons.length).map((c) => ({ s, from: c.reasons.filter((r) => r.startsWith("handoff")).map((r) => r.slice(13)) })));
const lines = new Map();
for (const { s, from } of reasoned) if (s.writers.length === 1) for (const f of from) lines.set(`${f} -> ${s.who}`, (lines.get(`${f} -> ${s.who}`) || 0) + 1);
const handoffs = { fails: reasoned.length, handoffs: reasoned.filter((r) => r.from.length).length, lines: [...lines].map(([line, count]) => ({ line, count })).sort((a, b) => b.count - a.count || (a.line < b.line ? -1 : 1)) };

// ---- The pick
const LOG_ROW = /\b(?:no|missing) (?:Step )?log row\b/i;
const ONLY_COUNT = /^(?:(?:then|pass(?:ed|es)?|fail(?:ed|s)?|on|the|and|after|\d+(?:st|nd|rd|th)|second|third|checks?|re-check|twice|r\d+|\(\d+\)|\(rounds? \d+(?: to \d+)?\))[\s,;.]*)*$/i;
const behind = (who) => {
  const failed = steps.filter((s) => s.who === who && s.result === "failed"), kept = failed.filter((s) => !s.loggingOnly);
  const old = kept.filter((s) => Object.values(s.checkers).some((c) => c.round1 === "fail" && !c.reasons.length));
  // An id can mean two things, a run id in two runs or a play id in two tables: one line per meaning.
  const byMeaning = new Map();
  for (const e of events.filter((x) => kept.includes(x.step))) {
    const text = textOf(e), key = `${e.id}|${table.has(e.id) ? text : e.run.name}`, l = byMeaning.get(key) || { id: e.id, steps: 0, repeat: false, text };
    l.steps++; l.repeat ||= repeatsIn.includes(e); byMeaning.set(key, l);
  }
  const ids = [...byMeaning.values()].sort((a, b) => b.repeat - a.repeat || b.steps - a.steps || (a.id < b.id ? -1 : 1));
  const withId = kept.filter((s) => s.lessons.size).length;
  // Words that only count the tries ("pass on the 4th check", "then pass") say nothing about the work.
  const wordsOf = (s) => Object.entries(s.checkers).filter(([, c]) => c.round1 === "fail").map(([checker, c]) => ({ run: s.run, line: c.line, checker, words: c.after.replace(/^[\s,;:.·]+|[\s,;:·]+$/g, "") })).find((q) => !ONLY_COUNT.test(q.words));
  const quotes = withId * 2 >= kept.length ? [] : [...kept].sort((a, b) => byDate(b, a) || (a.run === b.run ? b.line - a.line : a.run < b.run ? -1 : 1)).map(wordsOf).filter(Boolean).slice(0, 5)
    .map((q) => ({ ...q, words: q.words.length > 160 ? `${q.words.slice(0, 157)}...` : q.words }));
  return { who, failed: kept.length, checkers: CHECKERS.map((c) => ({ checker: c, failed: kept.filter((s) => s.checkers[c]?.round1 === "fail").length })).filter((c) => c.failed).sort((a, b) => b.failed - a.failed),
    loggingOnly: failed.length - kept.length, oldFails: old.length, logRow: old.filter((s) => Object.values(s.checkers).some((c) => c.round1 === "fail" && LOG_ROW.test(c.said))).map((s) => ({ run: s.run, line: s.line })),
    withId, lessons: ids.slice(0, 5), quotes };
};
const ranked = writers.filter((w) => w.eligible).map((w) => ({ who: w.who, passed: w.passed, checked: w.kept, failed: w.kept - w.passed }))
  .sort((a, b) => a.passed / a.checked - b.passed / b.checked || b.failed - a.failed || (a.who < b.who ? -1 : 1));
const points = (w) => (100 * w.passed) / w.checked;
let pick = { call: "too few", agents: [], close: [] };
if (ranked.length) {
  const near = ranked.filter((w) => points(w) - points(ranked[0]) <= CLOSE + 1e-9), most = Math.max(...near.map((w) => w.failed));
  const named = near.filter((w) => w.failed === most);
  pick = !most ? { call: "nothing to fix", agents: [], close: [] }
    : { call: near.length === 1 ? "fix next" : "too close", agents: named.map((w) => ({ ...w, ...behind(w.who) })), close: near.length === 1 ? [] : near.filter((w) => !named.includes(w)) };
}

// ---- Print
const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const from = since || counted.flatMap((r) => r.rows.map((x) => x.date)).filter(isDate).sort()[0] || UNKNOWN;
const checkedSteps = steps.filter(isChecked).length;
const unnamed = allSteps.filter((s) => !s.writers.length);
const notCounted = {
  notChecked: steps.filter((s) => s.result === "not checked").map((s) => ({ run: s.run, line: s.line })),
  writerNotNamed: unnamed.map((s) => ({ run: s.run, line: s.line, writer: s.wrote, result: s.result })),
  rowsWithNoEnd: noEnd.length, rowsWithNoTime: noTime.length, runsWithNoTimes: noClock,
  lessonsWithNoId: noIdRows.filter((r) => inWindow(r.date)).length,
  lessonsWithTwoMeanings: unclearIn.map((e) => ({ id: e.id, run: e.run.name, line: e.line })),
  rowsWithNoDate: noDate, raggedRows: counted.flatMap((r) => r.ragged), files: badFiles, runs: noLog, copies,
};
if (json) {
  const event = (e) => ({ id: e.id, labels: e.step.labels, run: e.run.name, line: e.line, date: e.date, writers: e.step.writers, text: textOf(e) });
  console.log(JSON.stringify({
    window: { from, to: today, since: since || null }, runs: windowRuns.map((r) => ({ run: r.name, path: r.path, rows: r.rows.length })),
    steps: allSteps.map((s) => ({ run: s.run, line: s.line, date: s.date, labels: s.labels, writers: s.writers, result: s.result, loggingOnly: s.loggingOnly, rounds: s.rounds ?? null, lessons: [...s.lessons],
      checkers: Object.fromEntries(Object.entries(s.checkers).map(([k, c]) => [k, { round1: c.round1, reasons: c.reasons, last: c.last }])) })),
    writers: writers.map(({ who, names, ...w }) => ({ agent: who, ...w })), shared: shared.map(({ who, names, ...w }) => ({ agents: names, ...w })), handoffs,
    checkers: { reach: { withFile: reach, runs: windowRuns.length }, list: checkers, misses, unknown: breaksUnknown, noStep: gaps },
    repeats: repeatsIn.map(event), pick, notCounted }, null, 2));
  process.exit(checkedSteps ? 0 : 1);
}
const n = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ",");
const pct = (a, b) => `${Math.round((100 * a) / b)}%`;
const rate = (w) => (w.checked ? `${w.passed} of ${w.checked} (${pct(w.passed, w.checked)})` : UNKNOWN);
const some = (k, one, many = `${one}s`) => `${n(k)} ${k === 1 ? one : many}`;
const tick = (who) => (who === MAIN || who === VISUAL ? who : `\`${who}\``);
const mins = (m) => (!m ? UNKNOWN : `${n(m.total)} on ${m.steps} of ${some(m.of, "step")}${m.estimated ? ` (${n(m.estimated)} estimated, ${pct(m.estimated, m.total)})` : ""}`);
const logging = (w) => (w.loggingOnly === null ? UNKNOWN : `${w.loggingOnly}${w.withReason < w.failed ? ` (${w.withReason} of ${some(w.failed, "failed step")} ${w.withReason === 1 ? "gives" : "give"} a reason)` : ""}`);
const again = (w) => (w.repeats === null ? UNKNOWN : `${w.repeats} (${w.stepsWithId} of ${some(w.steps, "step")} ${w.stepsWithId === 1 ? "carries" : "carry"} an id)`);
const refs = (list) => [...new Set(list.map((x) => x.run))].map((run) => `${run} ${list.filter((x) => x.run === run).map((x) => x.line).join(", ")}`).join("; ");
const o = [`# Agent scores, ${today}`, "", `Window: ${from} to ${today}. ${some(windowRuns.length, "run")}, ${some(checkedSteps, "checked step")}. Read the count before the percentage.`, ""];
if (pick.call === "too few") o.push(`**Too few to call.** No agent has ${MIN_STEPS} checked steps across ${MIN_RUNS} runs in the window.`);
else if (pick.call === "nothing to fix") o.push("**Nothing to fix.** The lowest agent has no failed step.");
else {
  const names = pick.agents.map((a) => tick(a.who)).join(" and "), count = `${some(pick.agents[0].failed, "failed step")}${pick.agents.length > 1 ? " each" : ""}`;
  o.push(pick.call === "fix next" ? `**Fix next: ${names}.**` : `**Too close to call on rate. Most rework: ${names}, ${count}.**`);
  for (const a of pick.agents) {
    const lead = pick.agents.length > 1 ? `${tick(a.who)}: ` : "", log = [];
    o.push(`${lead}${a.passed} of ${a.checked} passed round one (${pct(a.passed, a.checked)}).${pick.close.length ? ` Close to it: ${pick.close.map((w) => `${tick(w.who)}, ${rate(w)}`).join("; ")}.` : ""}`);
    if (a.loggingOnly || !a.oldFails) log.push(`Left out: ${some(a.loggingOnly, "step")} that failed only on logging.`);
    if (a.oldFails) log.push(`Failed only on logging: ${UNKNOWN}${a.loggingOnly || a.oldFails < a.failed ? ` for ${a.oldFails}` : ""}, old rows give no reason; ${a.logRow.length ? `at least ${a.logRow.length} mention a missing log row (${refs(a.logRow)})` : "none mentions a missing log row"}.`);
    o.push(`Failed by: ${a.checkers.map((c) => `${tick(c.checker)} ${c.failed}`).join(", ")}. ${log.join(" ")}`, "");
    o.push(`Lessons behind it (${a.withId} of ${some(a.failed, "failed step")} carry an id)${a.lessons.length ? ":" : "."}`, ...a.lessons.map((l) => `- ${l.id}, ${some(l.steps, "step")}${l.repeat ? ", repeat" : ""}: ${l.text}`));
    if (a.quotes.length) o.push("", "Newest, not most common:", ...a.quotes.map((q) => `- ${q.run} line ${q.line}, ${tick(q.checker)}: ${q.words}`));
    if (a !== pick.agents.at(-1)) o.push("");
  }
}
const few = (g) => (g.checked && !enough(g) ? ", too few" : "");
o.push("", "## Writers", "| Agent | First pass | Unknown | Logging only | Rounds to pass | Runs | Repeats | Minutes on its steps |", "|---|---|---|---|---|---|---|---|",
  ...writers.map((w) => `| ${tick(w.who)} | ${rate(w)}${w.who === MAIN ? ", no agent file" : few(w)} | ${w.unknown} | ${logging(w)} | ${w.roundsKnown ? `${w.roundsToPass.toFixed(1)} (${w.roundsKnown} known)` : UNKNOWN} | ${w.runs} | ${again(w)} | ${mins(w.minutes)} |`));
const alone = (name) => { const w = writers.find((x) => x.who === name); return `${tick(name)} ${w ? rate(w) : UNKNOWN}`; };
o.push("", "## Shared steps");
if (shared.length) o.push("| Together | First pass | Each alone | Repeats | Minutes on its steps |", "|---|---|---|---|---|", ...shared.map((g) => `| ${g.names.map(tick).join(" + ")} | ${rate(g)}${few(g)} | ${g.names.map(alone).join("; ")} | ${again(g)} | ${mins(g.minutes)} |`));
else o.push("No step was written by two agents together.");
o.push("", handoffs.fails ? `Handoffs: ${handoffs.handoffs} of ${some(handoffs.fails, "round one fail")} with a reason (${pct(handoffs.handoffs, handoffs.fails)}).${handoffs.lines.length ? ` ${handoffs.lines.map((l) => `${l.line.split(" -> ").map(tick).join(" -> ")} ${l.count}`).join(", ")}.` : ""}`
  : `Handoffs: ${UNKNOWN}, no round one fail carries a reason.`, "Old rows don't say why a shared step failed, which agent caused it, or whether a solo step failed on what it was handed.");
const idSteps = new Set(events.filter((e) => inWindow(e.date)).map((e) => e.step)).size;
o.push("", "## Repeat lessons", ...(repeatsIn.length ? [...repeatsIn].sort(byDate).map((e) => `- ${e.id}, ${e.step.writers.map(tick).join(" + ") || "writer not named"}, ${e.run.name} line ${e.line} (${e.step.labels.join(", ")}), ${e.date}: ${textOf(e)}`)
  : [idSteps ? `None, on the ${some(idSteps, "step")} that carry an id.` : `${UNKNOWN}, no step carries an id.`]));
o.push("", "## Checkers", "| Checker | Steps checked | Failed round one | Unknown | Misses found later |", "|---|---|---|---|---|",
  ...checkers.map((c) => `| ${tick(c.checker)} | ${c.checked} | ${c.failed} | ${c.unknown} | ${c.misses === null ? UNKNOWN : `${c.misses} (${reach} of ${some(windowRuns.length, "run")} ${reach === 1 ? "has" : "have"} a file)`} |`),
  "", reach ? `Tied to no checker: ${breaksUnknown.length}${breaksUnknown.length ? ` ${UNKNOWN}` : ""}. No step covers it: ${gaps.length}.` : `Misses are ${UNKNOWN}: no run has a § What broke table or a true-up recheck.`,
  ...gaps.map((g) => `- no step covers it, ${g.run}, ${g.date}: ${g.what}`));
const out = [
  notCounted.notChecked.length && `${some(notCounted.notChecked.length, "step")} no agent checked.`,
  unnamed.length && `${some(unnamed.length, "step")} with the writer not named (${refs(unnamed)}).`,
  noDate.length && `${some(noDate.length, "row")} with no readable date (${refs(noDate)}).`,
  notCounted.raggedRows.length && `${some(notCounted.raggedRows.length, "row")} whose cells don't match the header, an unescaped pipe or a missing one (${refs(notCounted.raggedRows)}).`,
  noEnd.length && `${some(noEnd.length, "row")} with no End.`,
  noTime.length && `${some(noTime.length, "row")} with no clock time to read.`,
  noClock.length && `Minutes are ${UNKNOWN} for ${some(noClock.length, "run")} with no times.`,
  notCounted.lessonsWithNoId && `${some(notCounted.lessonsWithNoId, "lesson")} with no id.`,
  unclearIn.length && `${some(new Set(unclearIn.map((e) => e.id)).size, "lesson id")} with two meanings (${[...new Set(unclearIn.map((e) => e.id))].join(", ")}): repeats across runs are ${UNKNOWN}.`,
  ...badFiles.map((f) => `${f.run}, ${f.file}: ${f.why}.`),
  ...noLog.map((r) => `${r.run}: ${r.why}.`),
  ...copies.map((c) => `${c.run}: two copies, the one with more rows is used, not ${c.notUsed}.`),
].filter(Boolean);
o.push("", "## Not counted", out.length ? out.join("\n") : "Nothing left out.");
console.log(o.join("\n"));
process.exit(checkedSteps ? 0 : 1);
