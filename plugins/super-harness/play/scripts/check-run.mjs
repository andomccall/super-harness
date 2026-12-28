#!/usr/bin/env node
// Checks a run's Step log (rule 38) against the step files, so a skipped writer, skill,
// checker or visual check shows up without anyone remembering to look.
//   node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs docs/clients/<slug>/run.md
// For each step in the log, judged by its latest row (a re-run adds a row): the Writer cell
// names the step's writer (or says "rule 38 flex"); every required skill on the step's Skills
// line is in the Skills cell in backticks; every required checker is in the Checker cell and
// no named checker's own last verdict is fail and the cell's last verdict is pass; a step `design` writes has both rule 40 skills. A sub-step
// (mh1.3b3, UH0.5d) is checked against its step file (mh1.3, UH0.5). A step taken out in 2.35.0 (§ Old labels) is history.
// "n/a: own business" (or another of WAYS_OUT) stands in for a skill or checker only where the step file offers it;
// an SH2 row dated before 2.22.0 is read through sh2/README.md § Old labels. A skill logged "not called", a
// writer logged as "not `x`", a logged rule 38 miss and "main session wrote" all count as misses. Ids only mentioned in the
// Step cell (in parentheses, or after "from", "feeds", "at the") aren't the step being logged. A row tagged
// "quarter YYYY-QN" or "month YYYY-MM" (sh4/README.md) is that period's own pass, apart from the step's other rows. Prints one line per miss
// and exits 1, or prints "ok". Every row also carries Start and End clock times (rule 38e); the
// last lines total agent time, time waiting on a person (STOP rows) and wall clock. --json prints
// the totals and timed rows for analytics instead. A row dated from 2027-01-01 also gives each verdict
// its round, each fail its reason and a Lesson that isn't blank (rule 38f). Read only.
// It also reads § Open questions and § Decisions (questions.md § Tables): a missing column, a row that doesn't fit its
// header, a number used twice, a blank cell, an unknown State, a Default of none with no reason, a topic that isn't on the
// business map, "this build" or "other: <name>", and an If or Replaces that points at no row are misses. It counts the
// rows late, set aside and weekly. --questions runs only this part, on a STATUS.md too. A run without the tables prints "old list" and passes.
// A run with a `Lock: open` line or a Writer cell ending "(open)" is an open run (rule 51): it prints "ok, open run", never plain "ok".
// agent-scores.mjs imports the functions marked export, so a Step log is read one way; the check runs only as a command.
import { readFileSync, readdirSync, existsSync, realpathSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The play sits at ../docs/sh in the firm's own repo, or one level up in the plugin (play/scripts).
const here = dirname(fileURLToPath(import.meta.url));
export const SH = existsSync(join(here, "..", "docs", "sh")) ? join(here, "..", "docs", "sh") : join(here, "..");

export const ticks = (s) => [...s.matchAll(/`([^`]+)`/g)].map((x) => x[1]);
export const isName = (s) => /^\/?[a-z][a-z0-9:-]*$/.test(s); // a /skill counts too
// The ways out of a skill or checker, each only where the step file offers it: no outside client (UH0.1, SH1 mh1.3), nobody to
// show a deck to (SH1 mh1.4), one scope yes for the whole mix (SH3 mh1.0). play-registry.mjs fails a step file that offers another.
// It's a claim the row makes, not a fact this script can see: `critic` checks "own business" against `business.md`.
export const WAYS_OUT = ["own business", "no deck", "SH1 mh1.3 covers SH3"];
const OUT = `\\bn/a: (${WAYS_OUT.join("|").replace(/\./g, "\\.")})\\b`, WAIVED = new RegExp(OUT, "i"), WAIVER = new RegExp(`(?:\`([\\w:-]+)\`[\\s·:(]*)?\`?${OUT}\`?\\)?`, "gi");
const waiversIn = (cell) => [...cell.matchAll(WAIVER)].map((m) => ({ name: m[1] || "", why: m[2].toLowerCase() })); // name: what it's written beside, "" when it stands alone
// A segment like "`schedule` or `loop`" needs one of them; "(when ...)" or "also" makes it optional.
const groups = (text) =>
  text.split(/ · |;|,\s*(?=`)/).reduce((out, seg) => { // a waiver after a ";" belongs to the name before it
    if (out.length && WAIVED.test(seg) && !ticks(seg).filter(isName).length) out[out.length - 1] += seg; else out.push(seg);
    return out;
  }, []).map((seg) => ({
    any: ticks(seg).filter(isName),
    waiver: (seg.match(WAIVED) || [])[1]?.toLowerCase() || "",
    optional: !WAIVED.test(seg) && /\bwhen\b|\balso\b|\bfor any\b|\bon mh\d|\(anything\b|\(code\)/i.test(seg),
  })).filter((g) => g.any.length);

// Index every step file by id: "uh0.2", "uh0", "sh1 mh1.3", "sh2 mh1.3".
// Two SH2 devices are opened at a sub-step of mh2.4, so a row logging that sub-step is checked
// against the device's own file.
const UH_DEVICES = { "trueup.md": [null, "tu"], "business-terms.md": [null, "uh0.1a0"] }; // the true-up logs as TU, TU4, TU5a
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
// SH4's labels meant other steps before 2.33.0 (sh4/README.md § Old labels), and those files are gone. A row dated
// before it keys as "old sh4 mh1.4": never a check-in or a closing, never a missing step file. uh-scan.mjs reads the same keys.
const SH4_OLD_BEFORE = "2026-12-26";
// Steps taken out in 2.35.0 (each README's § Old labels), with what follows each. Their labels are never reused, so a row that
// logs one is history on any date: a machine on an older plugin may still write one. uh-scan.mjs reads the same list.
const REMOVED = [
  ["sh1", /^mh1\.3(?:b[1245678]|d1$|e1)/, "SH1 mh1.3, now the scope and running costs"], ["sh1", /^mh1\.4[ad]/, "SH1 mh3.1 once SH1 mh1.3 and mh2.4 have their yes"],
  ["sh2", /^d[1-4]/, "SH2 mh2.3 once SH2 mh2.2 has its yes"], ["sh3", /^mh1\.0(?:b[45]|c2)/, "SH3 mh1.0c1"],
];
// SH1 mh1.4 kept its label for the Build Hub (mh1.4b) and decks (mh1.4c), which are live on any date. A plain mh1.4 is the old
// contract step when its words name the paper, or its STOP, before they name a hub or a deck.
const OLD_MH14 = /^(?:(?!\b(?:hub|decks?)\b).)*?(?:\bcontract\b|\bsignatures?\b|\bsign(?:s|ed|ing)?\b(?![\s-]*(?:in|off|out|up)\b)|\bSTOP\b)/i;
const MH14_BEFORE = "2026-12-27"; // the day 2.35.0 merges: an earlier hub row was written by another agent, with other skills
// What follows a step that's gone, or "". `after` is the text from the label to the next one.
export const goneTo = (hk, id, after = "") => REMOVED.find(([h, re]) => h === hk && re.test(id))?.[2] || (hk === "sh1" && id === "mh1.4" && OLD_MH14.test(after) ? REMOVED[1][2] : "");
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
  let last; // "SH3 mh1.1 to mh1.4": an id in a list or a range keeps the harness named before it
  const found = [...text.matchAll(noNumber ? /\b(?:(SH[1-4])\s+)?(UH\d+(?:\.\d+)?[a-z]?\d*|TU\d*[a-z]?|mh\d\.\d+[a-z]*\d*|mh\d|d\d[a-z]*\d*)\b/gi
    : /\b(?:(SH[1-4])\s+)?(UH\d+(?:\.\d+)?[a-z]?\d*|TU\d*[a-z]?|mh\d\.\d+[a-z]*\d*|d\d[a-z]*\d*)\b/gi)];
  for (const [n, { 0: whole, 1: named, 2: raw, index }] of found.entries()) {
    const h = named || (last && /^\s*(?:to|and|&|,(?:\s*and)?)\s*$/i.test(text.slice(last.end, index)) ? last.h : "");
    last = { h, end: index + whole.length };
    if (/^d/i.test(raw) && (h || "").toUpperCase() !== "SH2") continue; // a deal label always carries SH2
    let id = raw.toLowerCase();
    const hk = /^(uh|tu)/.test(id) ? "" : (h || harness).toLowerCase();
    if (hk === "sh2" && date < SH2_OLD_BEFORE) id = oldSh2(id);
    const gone = goneTo(hk, id, text.slice(index + whole.length, found[n + 1]?.index));
    const old = (hk === "sh4" && date < SH4_OLD_BEFORE) || !!gone;
    out.push({ raw, id, key: hk ? `${old ? "old " : ""}${hk} ${id}` : id, index, whole, old, gone });
  }
  return out;
};
// SH4's tag, read from anywhere in the whole Step cell: the cell without it, and "quarter 2027-Q1" or "month 2027-02".
const PERIOD = "\\b(quarter|month) (\\d{4}-Q[1-4]|\\d{4}-(?:0[1-9]|1[0-2]))\\b(?!-)";
const TAGGED = new RegExp(`\\s*\\(\\s*${PERIOD}\\s*\\)|(?<=^\\s*|\\(\\s*)${PERIOD}[\\s,;:]*|[\\s,;:]*${PERIOD}`, "i");
export const periodOf = (step) => { const m = step.match(TAGGED), [word, when] = m ? m.slice(1).filter(Boolean) : [];
  return m ? { rest: step.replace(m[0], ""), period: `${word.toLowerCase()} ${when.toUpperCase()}` } : { rest: step, period: "" }; };
// A step's key in its period. Both scripts build it here, so two quarters of one step never read as a retry.
export const inPeriod = (key, period) => (period ? `${key}, ${period}` : key);
export const harnessOf = (path) => (/\/sh([234])\//.test(path) ? `sh${RegExp.$1}` : "sh1");
export const stepLog = (text) => (text.split(/^## Step log.*$/m)[1] || "").split(/^## /m)[0];
export const cellsOf = (line) => line.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim().replace(/\\\|/g, "|")); // "\|" is a pipe inside a cell
// A time is HH:MM on the row's Date (the day of Start), or "YYYY-MM-DD HH:MM" for an End on a later day.
export const stamp = (date, v, tz = "") => { const m = (v || "").match(/^~?(?:(\d{4}-\d{2}-\d{2})\s+)?(\d{1,2}):(\d{2})$/);
  return m && +m[2] < 24 && +m[3] < 60 ? { dated: !!m[1], t: new Date(`${m[1] || date}T${m[2].padStart(2, "0")}:${m[3]}:00${tz}`).getTime() } : null; };
export const isWait = (step, writer) => /^waiting:/i.test(step) || (/\bSTOP\b/i.test(step) && /\b(yes|no)\b/i.test(step + " " + writer));
const RULE_38F = "2027-01-01"; // rows dated before it need no round numbers, fail reasons or Lesson
export const bare = (s) => { let p; do { p = s; s = s.replace(/\([^()]*\)/g, ""); } while (p !== s); return s; };
// The verdicts in a piece of a Checker cell: only the numbered ones (r1 fail) once it has any.
const words = (s) => { const r = [...bare(s).matchAll(/\br\d+ (pass|fail)\b/gi)];
  return (r.length ? r : [...s.matchAll(/\b(pass|fail)\b/gi)]).map((m) => m[1].toLowerCase()); };
// Every id from a to b when only the last number or letter differs (mh2.1 to mh2.3, L-x1a to L-x1d), else just the two.
export const range = (a, b) => {
  const [x, y] = [a, b].map((s) => s.match(/^(.*?)(\d+|[a-z])$/i));
  if (!x || !y || x[1] !== y[1] || /\d/.test(x[2]) !== /\d/.test(y[2])) return [a, b];
  const num = /\d/.test(x[2]), from = num ? +x[2] : x[2].charCodeAt(0), to = num ? +y[2] : y[2].charCodeAt(0);
  if (to < from || to - from > 60) return [a, b];
  return Array.from({ length: to - from + 1 }, (_, i) => x[1] + (num ? String(from + i).padStart(x[2].length, "0") : String.fromCharCode(from + i)));
};
// A list of ids in a text, each range filled in.
export const fill = (text, ids) => ids.flatMap(({ value, index, raw }, i) => {
  const prev = ids[i - 1];
  return prev && /^`?\s+to\s+`?$/i.test(text.slice(prev.index + prev.raw.length, index)) ? range(prev.value, value).slice(1) : [value];
});
export const flat = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
export const labelsOf = (cell, date, harness) => {
  const { rest: step, period } = periodOf(cell), { labels, has } = labelsIn(step, date, harness);
  return { labels: labels.map((l) => inPeriod(l, period)), has };
};
const labelsIn = (step, date, harness) => {
  const { text, withIds } = ownStep(step);
  const at = (t) => stepIds(t, harness, date, true).map((x) => ({ value: x.key, index: x.index, raw: x.whole }));
  const ids = [...new Set([...fill(text, at(text)), ...fill(withIds, at(withIds))])];
  if (!ids.length) return { labels: [flat(bare(step))], has: false };
  const items = itemsOf(text);
  return { has: true, labels: ids.flatMap((id) => (!/^sh1 mh3\b/.test(id) ? [id] : items.length ? items.map((it) => `${id} ${it}`) : [`${id} ${flat(bare(step))}`])) };
};
// A build row's items: "E1", or "Epic 1 batch B B5" in full.
const itemsOf = (text) => {
  const epic = (text.match(/\bEpic \d+(?: batch [A-Z]\b)?/i) || [""])[0];
  const list = (text.match(/\b[A-Z]\d+\b(?:(?:\s*,\s*|\s+)(?:(?:and|to)\s+)?[A-Z]\d+\b)*/) || [""])[0];
  const ids = fill(list, [...list.matchAll(/[A-Z]\d+/g)].map((m) => ({ value: m[0], index: m.index, raw: m[0] })));
  return (ids.length ? ids.map((x) => `${epic} ${x}`) : [epic]).map(flat).filter(Boolean);
};
// The end of the parenthesis that opens at i, or -1.
export const closing = (s, i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === "(") d++; else if (s[j] === ")" && !--d) return j; } return -1; };
// A checker's name. The visual check is either design skill, "rule 40" or "visual check".
export const NAME = /(?<![\w:/-])`?(critic|review|ledger|compliance)\b`?(?![-\w])|`?design:(accessibility-review|design-critique)`?|\brule 40(?: visual check)?\b|\bvisual check\b/gi;
// The reasons a fail opens with, read from the text right after the verdict: "(work, handoff from design: ...)".
export const reasonsAfter = (text) => {
  const open = text.match(/^\s*/)[0].length, end = text[open] === "(" ? closing(text, open) : -1;
  return end < 0 ? [] : text.slice(open + 1, end).split(":")[0].split(",").map((r) => r.replace(/`/g, "").trim().toLowerCase().replace(/^handoff from the main session$/, "handoff from main session")).filter((r) => /^(?:work|logging|handoff from (?:main session|[a-z][a-z-]*))$/.test(r));
};
// Every numbered verdict in a raw Checker cell, outside parentheses, with its reasons.
export const numberedIn = (raw) => {
  const inside = (i) => { for (let j = 0; j < i; j++) if (raw[j] === "(") { const end = closing(raw, j); if (end > i) return true; if (end > 0) j = end; } return false; };
  return [...raw.matchAll(/\br(\d+) (pass|fail)\b/gi)].filter((m) => !inside(m.index)).map((m) => {
    const end = m.index + m[0].length, verdict = m[2].toLowerCase();
    return { index: m.index, end, text: m[0], round: +m[1], verdict, reasons: verdict === "fail" ? reasonsAfter(raw.slice(end)) : [] };
  });
};
// The words that mark a row as more work on an earlier step. One list, for both scripts.
export const FIX_WORDS = "(?:fix round\\b|fix pass\\b|last fixes\\b|continued\\b|re-check\\b|same,)";
// A Step cell without them, at either end only: "Tidy the re-check list" is its own step.
const AGAIN = `(?:${FIX_WORDS}|re-?run\\b)`;
const FIX_FIRST = new RegExp(`^\\s*${AGAIN}\\s*\\d*(?:\\s*[:,;]\\s*|\\s+(?:of|on|to|for)\\s+|(?<=,)\\s*)(?=\\S)`, "i");
const FIX_LAST = new RegExp(`(?<=\\S)(?:\\s*[,;:(]\\s*${AGAIN}.*|\\s+${AGAIN}\\s*\\d*\\s*)$`, "i");
// The tag is lifted off first: it can sit after the words that get cut.
export const withoutFix = (step) => { const { rest, period } = periodOf(step); return inPeriod(rest.replace(FIX_FIRST, "").replace(FIX_LAST, ""), period); };
export const isPending = (checker) => /\bpending\b/i.test(bare(checker));
// What each checker a cell names says for itself: { name, text }. A bare name counts only when a verdict
// follows it; names in a list share what follows. The text runs to the next name or to "main session".
const partsOf = (whole) => {
  const checker = whole.replace(WAIVER, ""), t = bare(checker), names = [...t.matchAll(NAME)].map((m) => ({ name: (m[1] || (m[2] ? `design:${m[2]}` : "visual check")).toLowerCase(), ticked: m[0].startsWith("`"), start: m.index, end: m.index + m[0].length }))
    .filter((n) => !/^['’]s\b/.test(t.slice(n.end)));
  const out = [];
  for (let i = names.length - 1; i >= 0; i--) {
    const n = names[i], next = names[i + 1], own = t.slice(n.end, next?.start), listed = next && /^\s*(?:,|,?\s*and|with|[^;]*:)\s*$/i.test(own) && !/\b(?:pass|fail)\b/i.test(own);
    if (!n.ticked && !listed && !/^\s*(?:[·:]|(?:r\d+ )?(?:pass|fail)\b)/i.test(own) && !(n.name === "visual check" && /[·:]/.test(own))) { names.splice(i, 1); continue; }
    if (n.name === "visual check" && listed) { names.splice(i, 1); continue; } // "rule 40: `design:...`": the skills speak for it
    n.text = listed ? next.text : own.split(/(?:^|[;.,·]\s*)(?:the )?main session\b/i)[0];
    n.said = listed ? `${t.slice(n.start, next.start)}${next.said}` : t.slice(n.start, n.end) + n.text.split(";")[0];
    out.unshift(n);
  }
  return out;
};
// Each named checker's own last verdict in a cell: "pass", "fail", or "" when it has none. A cell that names no
// checker gives its last verdict under "".
export const lastVerdicts = (checker) => {
  const out = new Map(), t = bare(checker.replace(WAIVER, "")), set = (name, text) => out.set(name, words(text).at(-1) || out.get(name) || "");
  for (const p of partsOf(checker)) set(p.name, p.text);
  const split = t.split(/`([^`]+)`/); // any other name in backticks counts once it has a verdict
  for (let i = 1; i < split.length; i += 2) if (isName(split[i]) && !out.has(split[i]) && words(split[i + 1]).length) set(split[i], split[i + 1]);
  if (!out.size && words(t).length) set("", t);
  return out;
};
// A question table's columns, and the ones that mark a table as one of these and not an old list. State marks one only
// beside # or Question: a table of places has a State column too.
const COLS = { "Open questions": ["#", "raised", "who", "topic", "if", "question", "today", "default", "state"], Decisions: ["#", "date", "topic", "decided", "from", "changed", "replaces"] };
const MARKS = { "Open questions": ["raised", "topic", "today", "state"], Decisions: ["decided", "replaces"] };
// The rows under a heading, by column name, or null when the section has no such table. A header is a line with
// |---| under it; a blank line inside a table doesn't end it. `cells` is a row's count when it isn't the header's.
const tableIn = (text, name, misses) => {
  const lines = (text.split(new RegExp(`^## ${name}\\b.*$`, "m"))[1] || "").split(/^## /m)[0].split("\n").map((l) => l.trim());
  const isRule = (l) => /^\|(?:\s*:?-{2,}:?\s*\|)+$/.test(l || "");
  let head = null, rows = null;
  lines.forEach((line, n) => {
    if (!line || isRule(line)) return;
    if (!line.startsWith("|")) { head = null; return; }
    const cells = cellsOf(line);
    if (isRule(lines[n + 1])) {
      head = cells.map((c) => c.toLowerCase().replace(/\(.*\)|[`*]/g, "").trim());
      if (!MARKS[name].some((c) => head.includes(c) && (c !== "state" || head.includes("#") || head.includes("question")))) { head = null; return; }
      rows ||= [];
      for (const c of COLS[name]) if (!head.includes(c)) misses.push(`§ ${name}: no ${c[0].toUpperCase() + c.slice(1)} column (questions.md § Tables)`);
    } else if (head && cells.some(Boolean)) rows.push({ ...Object.fromEntries(head.map((h, i) => [h, cells[i] || ""])), ...(cells.length !== head.length && { cells: `${cells.length} cells under ${head.length} columns` }) });
  });
  return rows;
};
const STATE = /^(open|late|set aside|weekly|lo)(?:[\s,:(]+\d{4}-\d{2}-\d{2}\)?)?$/i, LATE = /[\s:(-]*\blate\)?$/;
// § Open questions and § Decisions, checked: { misses, counts }, or counts null when neither table is there.
export const questionsIn = (text, map) => {
  const misses = [], open = tableIn(text, "Open questions", misses), decided = tableIn(text, "Decisions", misses);
  if (!open && !decided) return { misses, counts: null };
  const plain = (c) => (c || "").replace(/[`*]/g, "").trim(), blank = (c) => !/[\p{L}\p{N}]/u.test(plain(c)); // a lone dash is blank
  const id = (c) => plain(c).toLowerCase().replace(/^[qd](?=\d)/, ""), state = (r) => (plain(r.state).match(STATE) || [])[1]?.toLowerCase();
  const nodes = [...map.matchAll(/^\| \d+ \| ([^|]+) \|/gm)].map((m) => m[1].trim().toLowerCase());
  // What both tables share: a row that fits its header, its own number, no blank cell, a real topic. False when the cells don't line up.
  const fits = (at, r, twin, cols) => {
    if (twin) misses.push(`${at}: its number is used twice`);
    if (r.cells) { misses.push(`${at}: ${r.cells}; a "|" inside a cell is written "\\|"`); return false; }
    for (const c of cols) if (r[c] !== undefined && blank(r[c])) misses.push(`${at}: ${c[0].toUpperCase() + c.slice(1)} is blank (questions.md § Tables)`);
    if (!blank(r.topic) && !["this build", ...nodes].includes(plain(r.topic).toLowerCase()) && !/^other:\s*\S/i.test(plain(r.topic))) misses.push(`${at}: topic "${plain(r.topic)}" isn't on the business map, "this build" or "other: <name>" (rule 14)`);
    return true;
  };
  const ids = (rows) => (rows || []).map((r) => id(r["#"])), asked = ids(open), made = ids(decided);
  // From names the question a decision answered: "Q7", or "Q7, late" ("Q7 late" and "Q7 (late)" read the same).
  const from = (decided || []).map((r) => plain(r.from).toLowerCase().split(/[,;]/).map((x) => x.trim()));
  const isLate = (x) => LATE.test(x) && (!x.replace(LATE, "") || /^q?\d+[a-z]*\d*$/.test(x.replace(LATE, "")));
  const known = new Set([...asked, ...from.flat().map((x) => id(isLate(x) ? x.replace(LATE, "") : x))].filter(Boolean));
  (open || []).forEach((r, n) => {
    const me = asked[n], at = `question ${plain(r["#"]) || "with no #"}`;
    if (!fits(at, r, me && asked.indexOf(me) < n, ["raised", "who", "topic", "question", "state", ...(state(r) === "weekly" ? [] : ["today", "default"])])) return;
    if (!blank(r.state) && !state(r)) misses.push(`${at}: State "${plain(r.state)}" isn't open, late, set aside, weekly or LO (questions.md § Tables)`);
    if (state(r) !== "weekly" && /^none\W*$/i.test(plain(r.default))) misses.push(`${at}: Default is none with no reason (questions.md § Tables)`);
    if (!blank(r.if) && !/^none\b/i.test(plain(r.if))) { const parent = id(plain(r.if).split("=")[0]); if (!known.has(parent) || parent === me) misses.push(`${at}: If "${plain(r.if)}" points at no question in either table`); }
  });
  (decided || []).forEach((r, n) => {
    const me = made[n], at = `decision ${plain(r["#"]) || "with no #"}`;
    if (!fits(at, r, me && made.indexOf(me) < n, ["topic", "decided", "from"])) return;
    if (!blank(r.replaces) && !/^none\b/i.test(plain(r.replaces))) for (const old of plain(r.replaces).split(/[,;]|\band\b/)) if (old.trim() && (!made.includes(id(old)) || id(old) === me)) misses.push(`${at}: Replaces "${old.trim()}" points at no decision`);
  });
  const count = (word) => (open || []).filter((r) => !r.cells && state(r) === word).length;
  return { misses, counts: { late: count("late") + from.filter((f, n) => !decided[n].cells && f.some(isLate)).length, setAside: count("set aside"), weekly: count("weekly") } };
};
const formOf = (checker, lesson, at) => {
  const out = [], parts = partsOf(checker), told = new Set(), numbers = numberedIn(checker);
  for (const p of parts) {
    const own = p.text.split(";")[0], none = !parts.some((x) => x.name === p.name && /\br\d+ (?:pass|fail)\b/i.test(x.text));
    if ((none || /(?<!\br\d+ )\b(?:pass|fail)(?:ed|es|s)?\b/i.test(own)) && !told.has(p.text)) { told.add(p.text); out.push(`${at}: a verdict with no round number: "${p.said.trim().replace(/[\s,]+$/, "")}" (rule 38f)`); }
  }
  for (const v of numbers) if (v.verdict === "fail" && !v.reasons.length) out.push(`${at}: ${v.text} has no reason: work, logging or handoff from <agent> (rule 38f)`);
  if (!lesson) out.push(`${at}: Lesson cell is blank, write an id or "none" (rule 38f)`);
  else if (numbers.some((v) => v.reasons.some((r) => r !== "logging")) && !/\bL-[\w.-]*\w/.test(lesson)) out.push(`${at}: a fail for work or a handoff has no lesson id (rule 38f)`);
  return out;
};

// ---- The project's own agents (rule 51)
// The roles a project may give away, and names that can't take one. hooks/lock.ts keeps the same rules; test-swaps.mjs compares them.
export const SWAPPABLE = ["scout", "design", "marketer", "operator", "goals", "build", "db", "observer", "sweep"];
const AGENT = "[\\w.-]+(?::[\\w.-]+)*"; // a plugin's agent may sit in a folder: `other:ui:maker`
const CHECKER_NAMES = ["review", "critic", "ledger", "compliance"];
const BUILT_IN = ["claude", "claude-code-guide", "explore", "fork", "general-purpose", "output-style-setup", "plan", "statusline-setup", "teammate", "web-fetch", "worker"];
// Whether this agent may take this role: no checker's name, no other play agent's, none of Claude's own.
const mayTake = (role, name) => {
  const parts = name.toLowerCase().split(":"), last = parts.at(-1), own = parts.length === 1 || parts[0] === "super-harness";
  return SWAPPABLE.includes(role) && new RegExp(`^${AGENT}$`).test(name) && !CHECKER_NAMES.includes(last)
    && !(own && SWAPPABLE.includes(last) && name !== role) && !BUILT_IN.includes(name.toLowerCase());
};
// Role to agent, from the text of .claude/super-harness.json. The lock says what's wrong with the file; here a bad entry is no swap.
export const swapsIn = (text) => {
  let agents;
  try { agents = JSON.parse(text)?.agents; } catch { return {}; }
  if (typeof agents !== "object" || !agents || Array.isArray(agents)) return {};
  const swaps = {};
  for (const [key, value] of Object.entries(agents)) {
    const role = key.trim().toLowerCase(), name = typeof value === "string" ? value.trim() : "";
    if (!swaps[role] && mayTake(role, name)) swaps[role] = name;
  }
  return swaps;
};
// ---- Open mode (rule 51)
// Who a file says the work is for: "own", what it says instead, or undefined. hooks/lock.ts reads it the same way; test-open.mjs compares them.
export const workIsFor = (text) => {
  let own;
  for (const raw of text.split("\n")) {
    const line = raw.replace(/[*_`]/g, "");
    const named = line.match(/^[\s|>#-]*client\s*:[\s|]*([^·|]+)/i)?.[1].trim() ?? "";
    if (named && !named.includes("{{") && !/^(?:none|no one|nobody|n\/a|own business)\b/i.test(named)) return named;
    const m = line.match(/\bwork is for\s*[:|][\s:|]*([^·|]*)(.*)/i) || line.match(/^[\s|>#-]*work is for\s+([^·|]*)(.*)/i), who = m ? m[1].trim() : "";
    if (!who || who.includes("{{")) continue;
    if (!/\bwork is for\s*[:|]/i.test(line) && !/^(?:[A-Z0-9]|(?:my |our |your )?own business)/.test(who)) continue; // prose: a name opens with a capital
    if (!/^(?:(?:my|our|your) )?own business[.!]?$/i.test(who)) return who;
    if (line.split(/[·|]/).some((x) => /^\s*(?:the )?client\b/i.test(x))) return line.trim();
    own = "own";
  }
  return own;
};
export const markedOpen = (text) => /^\s*(?:[-*]\s+)?lock:\s*open\b/im.test(text.split(/^## Step log/m)[0].replace(/[*_`]/g, ""));
// Why this run can't be an open one, or "": a sign of a client from its folder up to the repo's top, or nothing that says own business.
const notOpen = (runPath) => {
  let own = false;
  for (let dir = dirname(resolve(runPath)); ; dir = dirname(dir)) {
    if (existsSync(join(dir, "docs", "clients"))) return "client work is always locked: the project holds docs/clients/";
    for (const f of ["AGENTS.md", "business.md", "run/business.md"]) {
      const who = existsSync(join(dir, f)) && workIsFor(readFileSync(join(dir, f), "utf8"));
      if (who && who !== "own") return `client work is always locked: ${f} says the work is for "${who}"`;
      own ||= who === "own";
    }
    if (existsSync(join(dir, ".git")) || dirname(dir) === dir) return own ? "" : "nothing says `Work is for: own business` in AGENTS.md or business.md";
  }
};
// "`build` (open)", "main session (open)": a step run in open mode. Gives who wrote it, the part of the cell that ends in "(open)", or "".
const openWriter = (writer) => (withoutDenied(writer).match(/([^,;]*?)`?\s*\(open(?: mode)?\)/i) || [])[1]?.trim() || "";
const isOpenRow = (writer) => /\(open(?: mode)?\)/i.test(writer);
const CHECKER_WROTE = new RegExp(`(?<![\\w.-])(?:${CHECKER_NAMES.join("|")})(?![\\w-]|['’]s\\b)`, "i");

// The nearest settings file above a run, no higher than its repo.
export const swapsFor = (runPath) => {
  for (let dir = dirname(resolve(runPath)); ; dir = dirname(dir)) {
    const at = join(dir, ".claude", "super-harness.json");
    if (existsSync(at)) return swapsIn(readFileSync(at, "utf8"));
    if (existsSync(join(dir, ".git")) || dirname(dir) === dir) return {};
  }
};
// "`her-agent` as `design`": the project's agent, and the role it took. Any case, "as the", "(as" and `super-harness:design`
// read the same. Any other "as" or "for" before a role is LOOSE: dropped, so it can't leave a bare `design` to pass as the writer.
export const AS_ROLE = new RegExp(`(?<![\\w:.-])\`?(${AGENT})\`?(?:\\s+\\(?|\\s*\\()as\\s+(?:the\\s+)?\`?(?:super-harness:)?(${SWAPPABLE.join("|")})\\b(?![\\w:-])\`?`, "gi");
export const LOOSE = new RegExp(`\\b(?:as|for)[\\s,:(\\[]+(?:(?:an?|the|our|your|its|this|role)\\s+)*\`?(?:super-harness:)?(?:${SWAPPABLE.join("|")})\\b(?![\\w:-])\`?`, "gi");
const NOT_AS = new RegExp(`\\b(?:not|never)\\s+(?:the\\s+)?${AS_ROLE.source}`, "gi");
const NOT_PLAIN = new RegExp(`\\b(?:not|never)\\s+(?:(?:by|the)\\s+)*(?:\`[^\`]+\`|(?:super-harness:)?(?:${SWAPPABLE.join("|")})\\b(?![\\w:-]))`, "gi");
// A Writer cell without the agents it says did not write: "not `scout`", "not `her-agent` as `design`".
export const withoutDenied = (cell) => cell.replace(/\*/g, "").replace(NOT_AS, "").replace(NOT_PLAIN, "");
// The swaps a § Decisions row logs. Its cell opens with "Swap:" (rule 51), each agent in backticks, and the names pass the same test as the settings file's.
const swapsLogged = (line) => {
  const cell = cellsOf(line).find((c) => /^swap:/i.test(c)), date = (line.match(/\d{4}-\d{2}-\d{2}/) || [])[0];
  if (!cell || !date) return [];
  return [...withoutDenied(cell).matchAll(AS_ROLE)].filter((m) => m[0].startsWith("`")).map((m) => ({ who: m[1], role: m[2].toLowerCase(), from: date })).filter((d) => mayTake(d.role, d.who));
};

function main() { // the check itself, down to the end of the file
const json = process.argv.includes("--json");
const runPath = process.argv.filter((a) => !a.startsWith("--"))[2];
if (!runPath) { console.error("usage: node scripts/check-run.mjs [--questions] [--json] <run.md>"); process.exit(2); }
const run = readFileSync(runPath, "utf8");
const mapPath = join(SH, "business-map.md"), asked = questionsIn(run, existsSync(mapPath) ? readFileSync(mapPath, "utf8") : "");
const tally = asked.counts ? `late: ${asked.counts.late}, set aside: ${asked.counts.setAside}, weekly: ${asked.counts.weekly}` : "old list";
if (process.argv.includes("--questions")) {
  console.log(json ? JSON.stringify({ run: runPath, ok: !asked.misses.length, misses: asked.misses, questions: asked.counts }, null, 2) : `${asked.misses.join("\n") || "ok"}\nquestions: ${tally}`);
  process.exit(asked.misses.length ? 1 : 0);
}
const steps = new Map();
for (const dir of ["uh", "sh1", "sh2", "sh3", "sh4"]) {
  let files = [];
  try { files = readdirSync(join(SH, dir)); } catch { continue; }
  for (const f of files) {
    const m = f.match(/^(uh\d+(?:\.\d+)?|mh\d\.\d+[a-z]?)-/i) || (dir === "sh2" && DEVICE_STEPS[f]) || (dir === "uh" && UH_DEVICES[f]);
    if (!m) continue;
    const text = readFileSync(join(SH, dir, f), "utf8");
    const line = (k) => (text.match(new RegExp(`^${k}:([^\\n]*(?:\\n(?![A-Z][A-Za-z]+:|\\n|#)[^\\n]*)*)`, "m")) || [])[1] || "";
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

// The whole name, plain or as the plugin's own: a project's extra writer `my-build` or `other:build` isn't `build` (rule 51).
const namesWriter = (text, writer) => new RegExp(`(?<![\\w:-])(?:super-harness:)?${writer}(?![\\w-]|:\\w)`).test(text);
// A swap counts while the settings file has it, or from the date of the § Decisions row that logged it, so a swap
// taken out later doesn't turn finished rows into misses.
const swaps = swapsFor(runPath);
const decidedSwaps = (run.split(/^## Decisions\b.*$/m)[1] || "").split(/^## /m)[0].split("\n").filter((l) => l.startsWith("|"))
  .flatMap(swapsLogged);
const onRecord = new Set(); // swaps a row passed on with only the run's own word for it, printed for the checker
const tookRole = (who, role, date) => {
  if (swaps[role] === who) return true;
  const logged = decidedSwaps.some((d) => d.who === who && d.role === role && d.from <= date);
  if (logged) onRecord.add(`\`${who}\` as \`${role}\``);
  return logged;
};
// The Writer cell with each swapped agent read as the role it took. One nobody swapped in is dropped, never read as the role.
// "`design` as `design`" is that role's own agent, the project's or the play's.
const asRoles = (cell, date) => {
  const taken = [];
  const rest = cell.replace(AS_ROLE, (_, who, said) => {
    const role = said.toLowerCase();
    if (who.replace(/^super-harness:/, "") === role || tookRole(who, role, date)) taken.push(`\`${role}\``);
    return "";
  });
  return [...taken, rest.replace(LOOSE, "")].join(" ");
};
const isWriter = (whole, writer, date, cell = withoutDenied(whole)) => namesWriter(asRoles(cell, date), writer) || (!!swaps[writer] && ticks(cell.replace(AS_ROLE, "")).includes(swaps[writer]));
const log = stepLog(run);
if (!log.trim()) { console.log(`${runPath}: no § Step log (rule 38)`); process.exit(1); }
const rows = log.split("\n").filter((l) => l.startsWith("|")).map(cellsOf);
const head = rows.shift().map((h) => h.toLowerCase());
const col = (name) => head.findIndex((h) => h.startsWith(name));
const C = { date: col("date"), start: col("start"), end: col("end"), step: col("step"), writer: col("writer"), skills: col("skills"), checker: col("checker"), lesson: col("lesson") };
const offset = (head[C.start] || "").match(/\(([^)]*)\)/)?.[1] || "";
const harness = harnessOf(runPath);

const marked = markedOpen(run), closed = notOpen(runPath);
let openSteps = 0, loggedSteps = 0;
const latest = new Map(); // step key -> misses on its latest row
const timeMiss = [];
const formMiss = [];
const modeMiss = [];
const openFails = new Map(); // step label and checker -> its last numbered verdict (rule 38f)
const latestRow = new Map(); // step key -> the row its misses come from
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
  const open = !cell("end") && (n === dataRows.length - 1 || (/\br\d+ (?:pass|fail)\b/i.test(bare(cell("checker"))) ? isPending(cell("checker")) : /\bpending\b/i.test(cell("checker"))));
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
  loggedSteps++;
  const inOpen = isOpenRow(cell("writer")); // any agent may write it, on the person's own business only (rule 51)
  if (inOpen) {
    openSteps++;
    const at = `${r[0]} ${cell("step")}`, by = openWriter(cell("writer"));
    if (closed) modeMiss.push(`${at}: the row says open, but ${closed} (rule 51)`);
    if (!/[a-z]/i.test(by)) modeMiss.push(`${at}: an open row still names who wrote it (rule 51)`);
    if (CHECKER_WROTE.test(by)) modeMiss.push(`${at}: a checker never writes the step, in open mode too (rule 38)`);
  }
  const own = stepIds(ownStep(periodOf(cell("step")).rest).text, harness, cell("date")), past = own.length && own.every((x) => x.old); // history isn't held to its form
  const isNew = cell("date") >= RULE_38F && !isPending(cell("checker")) && !past;
  if (isNew) formMiss.push(...formOf(cell("checker"), cell("lesson"), `${r[0]} ${cell("step")}`));
  const called = new Set(ticks(cell("skills").replace(/`[^`]+`\s+not called/gi, ""))); // "`x` not called" isn't a call
  const checkedBy = new Set(ticks(cell("checker"))), waived = { skills: waiversIn(cell("skills")), checker: waiversIn(cell("checker")) };
  for (const { name } of waived.skills) called.delete(name);
  for (const { name } of waived.checker) checkedBy.delete(name);
  const letOff = (g, col) => waived[col].some((w) => w.why === g.waiver && (!w.name || g.any.includes(w.name)));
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
  const { rest, period } = periodOf(cell("step")), { text, withIds } = ownStep(rest);
  // A checker's last numbered verdict on each step, so a fail with no pass after it shows on a row with
  // no step number too. "A step, fix round 2" and "Fix round 2: A step" carry on "A step".
  const { labels } = labelsOf(withoutFix(cell("step")), cell("date"), harness);
  if (isNew) for (const p of partsOf(cell("checker"))) {
    const last = [...p.text.matchAll(/\br\d+ (pass|fail)\b/gi)].at(-1)?.[1].toLowerCase();
    if (last) for (const l of labels.filter((x) => !/^old /.test(x))) openFails.set(`${l}|${p.name}`, { last, name: p.name, row: r, at: `${r[0]} ${cell("step")}` });
  }
  for (const { raw, id, key: step, old } of stepIds(text + " " + withIds, harness, cell("date"))) {
    if (old) continue; // no file to check it against
    const key = inPeriod(step, period);
    latestRow.set(key, r);
    const s = find(step);
    const at = `${r[0]} ${inPeriod(raw, period)}`;
    const miss = [];
    latest.set(key, miss);
    if (!s) { if (withIds.includes(raw)) latest.delete(key); else miss.push(`${at}: no step file for ${step}`); continue; }
    const writer = s.subWriters[id] || s.writer;
    // "not `scout`" doesn't name the writer, and a logged miss is a miss whoever else the cell names.
    const early = /^sh1 mh1\.4/.test(step) && cell("date") < MH14_BEFORE;
    if (!early && writer && !(inOpen && !closed) && (!isWriter(cell("writer"), writer, cell("date")) || /rule 38c? miss|main session (?:wrote|ran|fixed|took)/i.test(cell("writer"))) && !/rule 38 flex/.test(cell("writer")))
      miss.push(`${at}: writer should be \`${writer}\`${swaps[writer] ? ` or \`${swaps[writer]}\` as \`${writer}\`` : ""} (${s.file}), row says "${cell("writer")}"`);
    for (const g of s.skills) if (!early && !g.optional && !letOff(g, "skills") && !g.any.some((k) => called.has(k)))
      miss.push(`${at}: skill \`${g.any.join("` or `")}\` not called`);
    for (const g of s.checkers) if (!g.optional && !letOff(g, "checker") && !g.any.some((k) => checkedBy.has(k)))
      miss.push(`${at}: checker \`${g.any.join("` or `")}\` missing`);
    for (const k of checkedBy) if (verdictOf(k) === "fail") miss.push(`${at}: \`${k}\` verdict is fail`);
    if (!verdicts.length) miss.push(`${at}: no checker verdict`);
    else if (verdicts.at(-1) !== "pass") miss.push(`${at}: last verdict is fail (a fix with no re-check is not a pass)`);
    if (s.visual && !["design:accessibility-review", "design:design-critique"].every((k) => cell("checker").includes(k)))
      miss.push(`${at}: visual check missing (rule 40: accessibility-review and design-critique)`);
  }
}
const flagged = (o) => [...latest].some(([key, list]) => latestRow.get(key) === o.row && list.some((m) => m.endsWith(`\`${o.name}\` verdict is fail`)));
formMiss.push(...new Set([...openFails.values()].filter((o) => o.last === "fail" && !flagged(o)).map((o) => `${o.at}: \`${o.name}\` ends on a fail with no pass after it (rule 38f)`)));
if (openSteps && !marked) modeMiss.push("rows say open, but no line above § Step log reads `Lock: open from YYYY-MM-DD` (rule 51)");
if (marked && closed) modeMiss.push(`run.md says "Lock: open", but ${closed} (rule 51)`);
const openRun = marked || openSteps > 0;
const miss = [...latest.values()].flat().concat(timeMiss, formMiss, modeMiss, asked.misses);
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
    wallMinutes: wall, busyMinutes: busy, agentMinutes: agentHours, waitingMinutes: wait, unloggedMinutes: gap, questions: asked.counts,
    swapsOnRecordOnly: [...onRecord], lock: openRun ? "open" : "locked", openSteps, rows: timed.map(({ startMs, ...t }) => t) }, null, 2));
} else {
  console.log(miss.length ? miss.join("\n") : openRun ? "ok, open run" : "ok");
  if (openRun) console.log(`lock: OPEN RUN, not a locked one: ${openSteps} of ${loggedSteps} rows ran in open mode, where any agent may write (rule 51)`);
  if (timed.length) console.log(`time: ${hm(wall)} wall clock; agents busy ${hm(busy)} and did ${hm(agentHours)} of work (parallel rows add up); ${hm(wait)} waiting on a person; ${hm(gap)} with no row; ${timed.length} timed rows${est ? `, ${est} estimated (~)` : ""}${openRows ? `, ${openRows} still open` : ""}`);
  if (onRecord.size) console.log(`swaps: ${[...onRecord].join(", ")} not in .claude/super-harness.json now, only in § Decisions: ask the person if it was theirs`);
  console.log(`questions: ${tally}`);
}
process.exit(miss.length ? 1 : 0);
}
if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main();
