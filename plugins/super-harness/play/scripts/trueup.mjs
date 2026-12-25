#!/usr/bin/env node
// Checks a true-up (play/uh/trueup.md, TU7): every ask a sweep found lands in exactly one master
// row, every master row carries what its status needs, and "done" has a live check behind it.
// Every open PR and unmerged branch is tied to an ask or flagged orphaned (TU3b).
//   node trueup.mjs <run folder>/trueup.md     prints the counts, then "ok" or each miss (exit 1)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const file = process.argv[2];
if (!file || !existsSync(file)) { console.log("usage: node trueup.mjs <run folder>/trueup.md"); process.exit(2); }
const OPEN = ["partial", "not live", "outstanding", "unverified", "question"];
const STATUSES = ["done", ...OPEN, "superseded", "declined"];
const LANES = { mail: "M", calls: "C", design: "D", record: "R" };
const VERDICTS = ["live", "partial", "not live", "preview", "not checked"];
const misses = [], notRead = new Map(); // what each lane's newest sweep couldn't read
const miss = (m) => misses.push(m);
const blank = (s) => !s || /^(none|n\/a|tbd|-|\?)$/i.test(s);
const cells = (line) => line.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/^`|`$/g, ""));
const section = (text, name) => (text.split(new RegExp(`^## ${name}\\b.*$`, "m"))[1] || "").split(/^## /m)[0];
// Every data row of the tables in a text. A row with a bad id or cell count is a miss, never skipped.
const table = (text, letter, width, at) => {
  const lines = text.split("\n").map((l) => l.trim()).filter((l) => l.startsWith("|"));
  const out = [];
  lines.forEach((l, i) => {
    const r = cells(l), divider = (x) => x && cells(x).every((c) => /^:?-+:?$/.test(c));
    if (divider(l) || divider(lines[i + 1])) return; // the divider, and the header above it
    if (!new RegExp(`^${letter}-\\d+$`).test(r[0])) return miss(`${at}: "${r[0]}" isn't a ${letter}-number id`);
    if (r.length !== width) return miss(`${at}: ${r[0]} has ${r.length} cells, needs ${width} (escape a pipe as \\|)`);
    out.push(r);
  });
  return out;
};

// Every run's sweeps and live checks.
const found = new Map(), complete = new Set(), live = new Set();
const last = new Map(); // each row's verdicts in the newest run that checked it
let code = new Map(), codeGap = ""; // the newest complete list of open PRs and unmerged branches, and a newer read that failed
const root = join(dirname(file), "trueup");
const runs = existsSync(root) ? readdirSync(root).filter((d) => /^\d{4}-\d{2}-\d{2}(-\d+)?$/.test(d)).sort() : [];
if (!runs.length) miss("no trueup/<date>/ folder beside the master table");
for (const run of runs) for (const f of readdirSync(join(root, run)).filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(join(root, run, f), "utf8"), at = `${run}/${f}`, lane = f.slice(0, -3);
  if (lane === "app" || lane === "recheck") {
    for (const r of table(text, "T", 6, at)) {
      if (!VERDICTS.includes(r[1])) miss(`${at}: ${r[0]} verdict "${r[1]}" isn't one of ${VERDICTS.join(", ")}`);
      if (blank(r[4])) miss(`${at}: ${r[0]} says nothing about what was seen`);
      if (last.get(r[0])?.run !== run) last.set(r[0], { run, verdicts: [] });
      last.get(r[0]).verdicts.push(r[1]);
      if (lane === "app" && r[1] === "live") live.add(`${r[0]} ${r[3]} ${r[2].toLowerCase()}`);
    }
    continue;
  }
  if (!LANES[lane] && lane !== "code") { miss(`${at}: not a lane (${Object.keys(LANES).join(", ")}, code, app, recheck)`); continue; }
  const status = text.match(/^Status:\s*(complete$|incomplete:\s*\S.*)/m)?.[1];
  if (!status) miss(`${at}: Status needs "complete" or "incomplete: <why>"`);
  if (lane !== "code" && !/^Window:.*\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}/m.test(text)) miss(`${at}: no "Window:" line with two dates`);
  if (lane !== "code" && !/^Read:.*\d/m.test(text)) miss(`${at}: no "Read:" line with a count`);
  if (!/^Changed at source:\s*none\s*$/m.test(text)) miss(`${at}: no "Changed at source: none" line`);
  const gap = text.match(/^Not read:\s*(\S.*)$/m)?.[1];
  if (!gap) miss(`${at}: no "Not read:" line`);
  else if (!blank(gap)) notRead.set(lane, `${at}: ${gap}`);
  else notRead.delete(lane);
  if (status === "complete") complete.add(lane);
  if (lane === "code") { // the newest complete list is the whole list: a PR closed since drops off
    if (status !== "complete") { codeGap = `${at}: ${status || "no status"}`; continue; } // keep the last whole list
    codeGap = "";
    const rows = table(text, "P", 5, at), n = text.match(/^Listed:\s*(\d+) open PRs?, (\d+) unmerged branch(?:es)?\s*$/m);
    if (!n) miss(`${at}: no "Listed: <n> open PRs, <n> unmerged branches" line`);
    else if (+n[1] + +n[2] !== rows.length) miss(`${at}: Listed says ${+n[1] + +n[2]}, the table has ${rows.length}`);
    code = new Map();
    for (const r of rows) {
      if (code.has(r[0])) miss(`${at}: ${r[0]} is used twice`);
      code.set(r[0], r[1]);
      if (r.slice(1).some(blank)) miss(`${at}: ${r[0]} has a blank cell`);
    }
    continue;
  }
  for (const r of table(text, LANES[lane], 6, at)) {
    if (found.has(r[0])) miss(`${r[0]} is used twice (${found.get(r[0])} and ${at})`);
    found.set(r[0], at);
    if (blank(r[1]) || blank(r[2]) || blank(r[3]) || blank(r[4])) miss(`${r[0]}: date, who, ask or source is blank`);
  }
}
if (runs.length) for (const l of [...Object.keys(LANES), "code"]) if (!complete.has(l)) miss(`never read: ${l} has no complete read in any run`);
if (codeGap) miss(`code not read whole, so § Open code may be out of date (${codeGap})`);

// The master table.
const text = readFileSync(file, "utf8");
const master = table(section(text, "Master"), "T", 10, "§ Master");
if (!master.length) miss("no T rows under ## Master");
const ids = new Set(master.map((r) => r[0])), seen = new Set(), openIds = new Set();
const used = new Map(), wonBy = new Map(), count = Object.fromEntries(STATUSES.map((s) => [s, 0]));
let missed = 0;
for (const [id, ask, who, asked, from, status, evidence, fix, owner, tracked] of master) {
  if (seen.has(id)) miss(`${id} is used twice in the master table`);
  seen.add(id);
  if (blank(ask) || blank(who) || blank(asked)) miss(`${id}: ask, who or asked is blank`);
  const src = new Set(from.match(/\b[MCDR]-\d+\b/g) || []);
  if (!src.size) miss(`${id}: From names no sweep row`);
  for (const s of src) {
    if (!found.has(s)) miss(`${id}: ${s} is in no sweep file`);
    if (used.has(s)) miss(`${s} is in two master rows (${used.get(s)}, ${id})`);
    used.set(s, id);
  }
  if (!STATUSES.includes(status)) { miss(`${id}: status "${status}" isn't one of ${STATUSES.join(", ")}`); continue; }
  count[status]++;
  if (status === "done") {
    const m = evidence.match(/^live (\d{4}-\d{2}-\d{2}) as ([^:]+):\s*\S/i);
    if (!m) miss(`${id}: done, but Evidence isn't "live <date> as <role>: ..."`);
    else if (!live.has(`${id} ${m[1]} ${m[2].trim().toLowerCase()}`)) miss(`${id}: done, but no app.md has it live on ${m[1]} as ${m[2].trim()}`);
  }
  const bad = status === "done" && last.get(id)?.verdicts.find((v) => v !== "live");
  if (bad) miss(`${id}: done, but its newest check (${last.get(id).run}) says ${bad}`);
  if (!["done", "outstanding", "question"].includes(status) && blank(evidence)) miss(`${id}: ${status} with no evidence`);
  if (status === "superseded") {
    const by = evidence.match(/\bT-\d+\b/)?.[0];
    if (!by || by === id || !ids.has(by)) miss(`${id}: superseded, but Evidence names no other master row`);
    else wonBy.set(id, by);
  }
  if (OPEN.includes(status)) {
    openIds.add(id);
    if (blank(fix)) miss(`${id}: ${status} with no fix`);
    if (blank(owner)) miss(`${id}: ${status} with no owner`);
    if (!/^(yes|no:\s*\S.*)$/i.test(tracked)) miss(`${id}: Tracked needs "yes" or "no: <the leak>"`);
    if (/^no:/i.test(tracked)) missed++;
  }
}
for (const id of wonBy.keys()) {
  const path = new Set();
  let at = id;
  while (wonBy.has(at) && !path.has(at)) { path.add(at); at = wonBy.get(at); }
  if (at === id) miss(`${id}: superseded in a loop (${[...path, id].join(" > ")})`);
}
for (const [s, at] of found) if (!used.has(s)) miss(`${s} (${at}) is in no master row: an ask was dropped`);
const shown = new Set(table(section(text, "Outstanding"), "T", 8, "§ Outstanding").map((r) => r[0]));
for (const id of openIds) if (!shown.has(id)) miss(`${id} is open but not in § Outstanding`);
for (const id of shown) if (!openIds.has(id)) miss(`${id} is in § Outstanding but isn't open in § Master`);

// Every open PR and unmerged branch: tied to an ask or orphaned, with a recommendation.
const open = new Map();
for (const [id, name, ask, rec, why] of table(section(text, "Open code"), "P", 5, "§ Open code")) {
  if (open.has(id)) miss(`${id} is used twice in § Open code`);
  open.set(id, ask);
  if (!code.has(id)) miss(`${id} is in § Open code but not in the newest code.md`);
  else if (code.get(id) !== name) miss(`${id}: § Open code says "${name}", code.md says "${code.get(id)}"`);
  const asks = ask.match(/\bT-\d+\b/g) || [];
  if (!asks.length && ask !== "orphaned") miss(`${id}: Ask needs a T id or "orphaned"`);
  for (const t of asks) if (!ids.has(t)) miss(`${id}: ${t} is no master row`);
  if (!["finish", "close", "ask"].includes(rec)) miss(`${id}: Recommend needs finish, close or ask`);
  if (blank(why)) miss(`${id}: no reason for "${rec}"`);
}
for (const [id, name] of code) if (!open.has(id)) miss(`${id} (${name}) is open but not in § Open code`);

console.log(`${found.size} found, ${master.length} asks: ${STATUSES.filter((s) => count[s]).map((s) => `${count[s]} ${s}`).join(", ")}. ${openIds.size} open, ${missed} of them missed (never tracked).`);
console.log(`${code.size} open PRs and branches, ${[...open.values()].filter((a) => a === "orphaned").length} orphaned.`);
for (const n of notRead.values()) console.log(`not read, ${n}`);
console.log(misses.length ? misses.join("\n") : "ok");
process.exit(misses.length ? 1 : 0);
