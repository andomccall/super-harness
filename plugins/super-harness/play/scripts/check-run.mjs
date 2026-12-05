#!/usr/bin/env node
// Checks a run's Step log (rule 38) against the step files, so a skipped writer, skill,
// checker or visual check shows up without anyone remembering to look.
//   node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs docs/clients/<slug>/run.md
// For each step in the log, judged by its latest row (a re-run adds a row): the Writer cell
// names the step's writer (or says "rule 38 flex"); every required skill on the step's Skills
// line is in the Skills cell in backticks; every required checker is in the Checker cell and
// no named checker's own last verdict is fail and the cell's last verdict is pass; a step `design` writes has both rule 40 skills. A sub-step
// (mh1.3b5, UH0.5d) is checked against its step file (mh1.3, UH0.5). Ids only mentioned in the
// Step cell (in parentheses, or after "from", "feeds", "at the") aren't the step being logged. Prints one line per miss
// and exits 1, or prints "ok". Read only.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The play sits at ../docs/sh in the firm's own repo, or one level up in the plugin (play/scripts).
const here = dirname(fileURLToPath(import.meta.url));
const SH = existsSync(join(here, "..", "docs", "sh")) ? join(here, "..", "docs", "sh") : join(here, "..");
const runPath = process.argv[2];
if (!runPath) { console.error("usage: node scripts/check-run.mjs <run.md>"); process.exit(2); }

const ticks = (s) => [...s.matchAll(/`([^`]+)`/g)].map((x) => x[1]);
const isName = (s) => /^[a-z][a-z0-9:-]*$/.test(s);
// A segment like "`schedule` or `loop`" needs one of them; "(when ...)" or "also" makes it optional.
const groups = (text) =>
  text.split(/ · |;|,\s*(?=`)/).map((seg) => ({
    any: ticks(seg).filter(isName),
    optional: /\bwhen\b|\balso\b|\bfor any\b|\bon mh\d|\(anything\b|\(code\)/i.test(seg),
  })).filter((g) => g.any.length);

// Index every step file by id: "uh0.2", "uh0", "sh1 mh1.3", "sh2 mh1.3".
const steps = new Map();
for (const dir of ["uh", "sh1", "sh2", "sh3", "sh4"]) {
  let files = [];
  try { files = readdirSync(join(SH, dir)); } catch { continue; }
  for (const f of files) {
    const m = f.match(/^(uh\d+(?:\.\d+)?|mh\d\.\d+[a-z]?)-/i);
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
const log = (run.split(/^## Step log.*$/m)[1] || "").split(/^## /m)[0];
if (!log.trim()) { console.log(`${runPath}: no § Step log (rule 38)`); process.exit(1); }
const rows = log.split("\n").filter((l) => l.startsWith("|")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
const head = rows.shift().map((h) => h.toLowerCase());
const col = (name) => head.findIndex((h) => h.startsWith(name));
const C = { step: col("step"), writer: col("writer"), skills: col("skills"), checker: col("checker") };
const harness = /\/sh([234])\//.test(runPath) ? `sh${RegExp.$1}` : "sh1";

const latest = new Map(); // step key -> misses on its latest row
for (const r of rows.filter((r) => !/^:?-+:?$/.test(r[0]))) {
  const cell = (k) => (C[k] >= 0 ? r[C[k]] || "" : "");
  if (/\byes\b/i.test(cell("step") + " " + cell("writer")) && !/\bre-?run\b/i.test(cell("step"))) continue; // records a STOP's yes
  const called = new Set(ticks(cell("skills")));
  const checkedBy = new Set(ticks(cell("checker")));
  const verdicts = cell("checker").match(/\b(pass|fail)\b/gi) || [];
  // A name's own verdict: the last pass or fail between it and the next backticked name.
  const verdictOf = (name) => {
    const parts = cell("checker").split(/(`[^`]+`)/);
    const i = parts.lastIndexOf(`\`${name}\``);
    return i < 0 ? null : ((parts[i + 1] || "").match(/\b(pass|fail)\b/gi) || []).at(-1)?.toLowerCase() || null;
  };
  // Only the steps this row logs: drop anything in parentheses, and stop at a colon or at words
  // that point at another step ("at the mh1.3 STOP", "from mh1.2", "feeds SH1 mh2.1").
  // "(with mh1.2c verbs)" does log mh1.2c alongside, so it's kept; an old id there with no step
  // file is skipped rather than flagged.
  const withIds = [...cell("step").matchAll(/\(with ([^)]*)\)/gi)].map((x) => x[1]).join(" ");
  const logged = cell("step").replace(/\([^)]*\)/g, "").split(/:|\b(?:at the|from|feeds|for|after|before|with)\b/i)[0] + " " + withIds;
  for (const [, h, raw] of logged.matchAll(/\b(?:(SH[1-4])\s+)?(UH\d+(?:\.\d+)?[a-z]?\d*|mh\d\.\d+[a-z]*\d*)\b/gi)) {
    const id = raw.toLowerCase();
    const key = id.startsWith("uh") ? id : `${(h || harness).toLowerCase()} ${id}`;
    const s = find(key);
    const at = `${r[0]} ${raw}`;
    const miss = [];
    latest.set(key, miss);
    if (!s) { if (withIds.includes(raw)) latest.delete(key); else miss.push(`${at}: no step file for ${key}`); continue; }
    const writer = s.subWriters[id] || s.writer;
    if (writer && !cell("writer").includes(writer) && !/rule 38 flex/.test(cell("writer")))
      miss.push(`${at}: writer should be \`${writer}\` (${s.file}), row says "${cell("writer")}"`);
    for (const g of s.skills) if (!g.optional && !g.any.some((k) => called.has(k)))
      miss.push(`${at}: skill \`${g.any.join("` or `")}\` not called`);
    for (const g of s.checkers) if (!g.optional && !g.any.some((k) => checkedBy.has(k)))
      miss.push(`${at}: checker \`${g.any.join("` or `")}\` missing`);
    for (const k of checkedBy) if (verdictOf(k) === "fail") miss.push(`${at}: \`${k}\` verdict is fail`);
    if (!verdicts.length) miss.push(`${at}: no checker verdict`);
    else if (verdicts.at(-1).toLowerCase() !== "pass") miss.push(`${at}: last verdict is fail (a fix with no re-check is not a pass)`);
    if (s.visual && !["design:accessibility-review", "design:design-critique"].every((k) => cell("checker").includes(k)))
      miss.push(`${at}: visual check missing (rule 40: accessibility-review and design-critique)`);
  }
}
const miss = [...latest.values()].flat();
console.log(miss.length ? miss.join("\n") : "ok");
process.exit(miss.length ? 1 : 0);
