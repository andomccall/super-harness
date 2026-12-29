#!/usr/bin/env node
// Builds the play's step registry (step-registry.md) from the step files' own headers, and lints
// the play. The registry is the agent's router: one row per step, read first; the step file is
// read only when the registry points at it. Every cell comes from a step file's header, copied
// whole (never cut), so the table can't drift from the play or drop a gate.
//   node scripts/play-registry.mjs              write step-registry.md, print the lint, exit 1 on any error
//   node scripts/play-registry.mjs --check      write nothing; also exit 1 when step-registry.md is stale
//   node scripts/play-registry.mjs --row <label or words>   print the header and the matching rows only;
//                                               --after <label> prints the step that follows it
//                                               (devices and UH0.8 skipped)
//                                               (a label like "SH1 mh2.3", else every row holding the words), so
//                                               a step is found without reading the whole registry (rule 52)
//   --no-home                                   skip the checks that read this machine's installed
//                                               agents, skills and plugins (CI, another machine)

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";
import { blocks, gatesIn, paperIn } from "./gates-lint.mjs";
import { WAYS_OUT } from "./check-run.mjs";

// The play sits at ../docs/sh in the firm's own repo, or one level up in the plugin (play/scripts).
const here = dirname(fileURLToPath(import.meta.url));
const inRepo = existsSync(join(here, "..", "docs", "sh"));
const SH = inRepo ? join(here, "..", "docs", "sh") : join(here, "..");
const ROOT = inRepo ? join(here, "..") : join(here, "..", "..");
const CHECK = process.argv.includes("--check");
const HOME = !process.argv.includes("--no-home");

const ROW = Math.max(process.argv.indexOf("--row"), process.argv.indexOf("--after"));
if (ROW > -1) {
  const after = process.argv[ROW] === "--after";
  const want = process.argv.slice(ROW + 1).filter((a) => !a.startsWith("--")).join(" ").trim().toLowerCase();
  const lines = readFileSync(join(SH, "step-registry.md"), "utf8").split("\n");
  const head = lines.find((l) => /^\| Step \|/.test(l)) ?? "";
  const rows = lines.filter((l) => l.startsWith("|") && !/^\|[\s|:-]+\|\s*$/.test(l) && !/^\| Step \|/.test(l));
  const label = (l) => l.split("|")[1]?.trim().toLowerCase() ?? "";
  // A sub-step (SH1 mh1.3b3, UH0.4h) runs from its parent's row.
  const parent = want.replace(/^((?:sh\d|uh|p|tu|su)?\s*(?:mh)?\d+(?:\.\d+)?)[a-z]\w*$/i, "$1").replace(/^(sh\d\s+mh\d+\.\d+)[a-z]\w*$/i, "$1");
  const at = rows.findIndex((l) => label(l) === want);
  const exact = at > -1 ? at : rows.findIndex((l) => label(l) === parent);
  if (after) {
    // The next step to run: a device (a "device" or "board" label) is read when its step points at it,
    // and UH0.8 runs only when a run resumes, so neither is ever the step after another.
    const skip = (l) => /(^|\s)(device|board)$/.test(label(l)) || label(l) === "uh0.8";
    const next = exact < 0 ? -1 : rows.findIndex((l, i) => i > exact && !skip(l));
    if (next < 0) {
      console.log(exact < 0 ? `no row for "${want}"` : `"${want}" is the last step`);
      process.exit(1);
    }
    console.log([head, rows[next]].join("\n"));
    process.exit(0);
  }
  const words = new RegExp(`\\b${want.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
  const hits = exact > -1 ? [rows[exact]] : rows.filter((l) => want && words.test(l));
  if (!want || !hits.length) {
    console.log(`no row for "${want}"`);
    process.exit(1);
  }
  console.log([head, ...hits.slice(0, 12)].join("\n"));
  if (hits.length > 12) console.log(`(${hits.length - 12} more: add words to narrow it)`);
  process.exit(0);
}

const DIRS = ["uh", "price", "sh1", "sh2", "sh3", "sh4"];
const HARNESS_ORDER = { UH: 0, P: 1, SH1: 2, SH2: 3, SH3: 4, SH4: 5 };
// Files in the step folders that are not steps, each with why. Every other .md there must parse as a step.
const NOT_STEPS = {
  "README.md": "a folder index",
  "price/terms-compliance.md": "the rule list P4 and P5 check against", "sh1/plan-template.md": "a template mh1.2 fills",
  "uh/overrides.md": "the override log (rule 35)", "uh/uh0-discovery.md": "the index of UH0.4 to UH0.6",
};
// Steps whose writer is a session, not an agent, each with the rule that allows it.
const SESSION_WRITERS = {
  "uh/uh0.1-crm.md": "rule 38: needs the signed-in browser on the firm's CRM",
  "uh/play-mh4.md": "rule 38: the play's own mh4, checked by a critic that wrote none of it",
  "uh/setup-code.md": "the person's own Claude Code session runs it; the main session reads its checklist",
  "uh/client-mini.md": "rule 38: runs over ssh on the client's machine; check.sh is the checker",
  "uh/stop-recap.md": "the step's own writer writes its recap",
};

const ticks = (s) => [...(s || "").matchAll(/`([^`]+)`/g)].map((x) => x[1]);
const isName = (s) => /^\/?[a-z][a-z0-9:-]*$/.test(s) && !/\.(md|mjs|js)$/.test(s);
const errors = [];
const warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warnings.push(`${f}: ${m}`);
const listDir = (d) => { try { return readdirSync(d); } catch { return []; } };
const isDir = (d) => { try { return statSync(d).isDirectory(); } catch { return false; } };

// Agents and skills that exist: the repo or plugin's own, plus (with HOME) this machine's.
const agentDirs = [join(ROOT, ".claude", "agents"), join(ROOT, "agents")];
const skillDirs = [join(ROOT, ".claude", "skills"), join(ROOT, "skills")];
if (HOME) { agentDirs.push(join(homedir(), ".claude", "agents")); skillDirs.push(join(homedir(), ".claude", "skills")); }
const agents = new Set(agentDirs.flatMap(listDir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)));
const skills = new Set(skillDirs.flatMap(listDir));
// Other plugins' skills by namespace, read from every plugin installed on this machine.
const pluginSkills = new Map([["super-harness", skills]]);
if (HOME) {
  const roots = [];
  const mk = join(homedir(), ".claude", "plugins", "marketplaces");
  for (const m of listDir(mk)) for (const sub of ["plugins", "external_plugins"]) for (const p of listDir(join(mk, m, sub))) roots.push(join(mk, m, sub, p));
  const cache = join(homedir(), ".claude", "plugins", "cache");
  for (const m of listDir(cache)) for (const p of listDir(join(cache, m))) for (const v of listDir(join(cache, m, p))) roots.push(join(cache, m, p, v));
  const desk = join(homedir(), "Library", "Application Support", "Claude", "local-agent-mode-sessions");
  for (const a of listDir(desk)) for (const b of listDir(join(desk, a))) for (const p of listDir(join(desk, a, b, "rpm"))) roots.push(join(desk, a, b, "rpm", p));
  for (const r of roots) {
    let name;
    try { name = JSON.parse(readFileSync(join(r, ".claude-plugin", "plugin.json"), "utf8")).name; } catch { continue; }
    if (!name || !isDir(join(r, "skills"))) continue;
    const set = pluginSkills.get(name) || new Set();
    for (const s of listDir(join(r, "skills"))) set.add(s);
    pluginSkills.set(name, set);
  }
}
const BUILTIN = new Set(["schedule", "loop", "code-review", "simplify", "security-review", "init", "run"]);
const skillCheck = (path, s, optional = false) => {
  const miss = (m) => (optional ? warn(path, `${m} (optional here, so a warning)`) : err(path, m));
  const n = s.replace(/^\//, "");
  if (BUILTIN.has(n)) return;
  if (!n.includes(":")) { if (HOME && !skills.has(n)) miss(`skill \`${s}\` not found`); return; }
  const [ns, name] = n.split(":");
  const set = pluginSkills.get(ns);
  if (!set) { if (HOME) warn(path, `skill \`${s}\`: plugin \`${ns}\` isn't installed on this machine, so it's unverified`); return; }
  if (!set.has(name) && (HOME || ns === "super-harness")) miss(`skill \`${s}\` not found in plugin \`${ns}\``);
};

const section = (text, name) => (text.split(new RegExp(`^## ${name}\\b.*$`, "m"))[1] || "").split(/^## /m)[0];
// The work: everything between ## Input and ## Output (## Do, or named work sections).
const work = (text) => {
  const mid = (text.split(/^## Input\b.*$/m)[1] || "").split(/^## Output\b/m)[0];
  const i = mid.search(/^## /m);
  return i < 0 ? "" : mid.slice(i);
};
const header = (text, k) => ((text.match(new RegExp(`^${k}:([^\\n]*(?:\\n(?![A-Z][A-Za-z]+( [a-z]+)?:|\\n|#)[^\\n]*)*)`, "m")) || [])[1] || "").replace(/\s+/g, " ").trim();
// A header line holding two fields ("Tools: x · Templates: y") splits at the second.
const field = (text, k) => {
  const own = header(text, k);
  if (own) return own.split(/ · (?=[A-Z][A-Za-z]+:)/)[0];
  const m = text.match(new RegExp(`· ${k}:([^\\n]*)`));
  return m ? m[1].split(/ · (?=[A-Z][A-Za-z]+:)/)[0].trim() : "";
};
const plain = (s) => (s || "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\|/g, "/").trim();
const base = (p) => p.replace(/^.*\//, "");

// ---- Read every step file ------------------------------------------------------------------------
const steps = [];
for (const dir of DIRS) {
  for (const f of listDir(join(SH, dir)).filter((f) => f.endsWith(".md")).sort()) {
    const path = `${dir}/${f}`;
    if (NOT_STEPS[f] || NOT_STEPS[path]) continue;
    const board = f === "scoreboard.md"; // a board: writer, checker and Exit, rows instead of Do
    const text = readFileSync(join(SH, path), "utf8");
    if (!/^Agent:/m.test(text)) { err(path, "no Agent: line, so it isn't in the registry (a non-step goes on NOT_STEPS with why)"); continue; }
    const h1 = (text.match(/^# (.*)$/m) || [])[1] || f;
    const lab = h1.match(/^((?:SH[1-4]\s+)?(?:UH\d+(?:\.\d+)?[a-z]?|mh\d\.\d+[a-z]?|P\d))\b\s*(.*)$/);
    const harness = dir === "uh" ? "UH" : dir === "price" ? "P" : dir.toUpperCase();
    const agent = header(text, "Agent");
    const cut = agent.search(/·\s*checkers?\b|\bcheckers?:?\s+`/i);
    const writerPart = cut < 0 ? agent : agent.slice(0, cut);
    const checkerPart = (cut < 0 ? "" : agent.slice(cut).replace(/^·?\s*checkers?:?\s*/i, "")).replace(/on the `[^`]+` part/g, "");
    const runsIn = header(text, "Runs in");
    const writer = [...new Set(ticks(writerPart.replace(/\([^)]*\)/g, "")).filter(isName))];
    const subAgents = ticks((writerPart.match(/\([^)]*\)/g) || []).join(" ")).filter(isName).filter((a) => !writer.includes(a));
    steps.push({
      path, text, harness, h1,
      label: lab ? lab[1].replace(/^SH\d\s+/, "") : null,
      name: lab ? lab[2] : h1.replace(/^SH\d\s+/, ""),
      runsIn: plain(runsIn.split(/Entry:/)[0]),
      entry: plain(runsIn.split(/Entry:/)[1] || header(text, "Entry")),
      board, subAgents,
      writer,
      writerText: writer.length ? "" : plain(writerPart.replace(/^\s*writers?:?\s*/i, "")),
      subWriters: subAgents.length ? [`also ${subAgents.map((a) => "`" + a + "`").join(", ")}`] : [],
      checkers: [...new Set(ticks(checkerPart).filter(isName))],
      checkerText: plain(checkerPart),
      skills: ticks(field(text, "Skills")).filter(isName),
      skillsText: plain(field(text, "Skills")),
      stop: plain(header(text, "STOP")),
      outputs: [...new Set(ticks(section(text, "Output")).filter((t) => /\.(md|csv|html|json|m4a)$/.test(t)).map(base))],
      outputText: section(text, "Output"),
      inputs: [...new Set(ticks(section(text, "Input")).filter((t) => /\.(md|csv|html|json)$/.test(t)).map(base))],
      inputText: section(text, "Input"),
      tools: ticks(field(text, "Tools")),
      templates: [...new Set(ticks(field(text, "Templates")).concat(
        [...text.matchAll(/\(([^)]*templates\/[a-z0-9-]+\.md)\)/g)].map((x) => x[1].replace(/^.*templates\//, "templates/"))))],
    });
  }
}
for (const s of steps) s.design = [[...s.writer, ...s.subAgents].includes("design") && "rule 40 (visual check)", ...ticks(field(s.text, "Design"))].filter(Boolean);

// Order: UH, price, SH1 to SH4; inside each, by label (mh1.2 before mh1.2c before mh1.3), devices last.
const labelKey = (l) => (l || "~").toLowerCase().replace(/\d+/g, (d) => d.padStart(3, "0"));
const ord = (s) => `${HARNESS_ORDER[s.harness]}!${labelKey(s.label)}!${s.path}`;
steps.sort((a, b) => (ord(a) < ord(b) ? -1 : 1));

// ---- Lint each step ----------------------------------------------------------------------------
const seenLabels = new Map();
const defined = new Set(); // every label any step defines, lower case, without the SH prefix
for (const s of steps) {
  const { path, text } = s;
  for (const k of ["Serves", "Runs in", "Agent", "STOP"]) if (!header(text, k)) err(path, `no ${k}: line (step-template.md)`);
  if (!field(text, "Skills")) err(path, "no Skills: line (step-template.md)");
  if (!s.entry) err(path, "no Entry (on the Runs in line or its own line): what must exist before this step");
  for (const k of s.board ? ["Exit"] : ["Input", "Output", "Exit"]) if (!new RegExp(`^## ${k}\\b`, "m").test(text)) err(path, `no ## ${k} section`);
  if (!s.board && !work(text).trim()) err(path, "no work between ## Input and ## Output (## Do, or named sections)");
  if (SESSION_WRITERS[path]) { if (s.writer.length) warn(path, "on SESSION_WRITERS but names an agent writer: take it off the list"); }
  else if (!s.writer.length) err(path, "Agent line names no writer agent (rule 38; a session writer needs a SESSION_WRITERS entry with its rule)");
  if (!s.checkers.length && !(SESSION_WRITERS[path] && /main session/i.test(s.checkerText))) err(path, "Agent line names no checker (the writer is never the checker)");
  if (/main session/i.test(s.writerText) && /main session/i.test(s.checkerText)) err(path, "the main session is both writer and checker");
  const agentOk = (a) => agents.has(a) || (a.startsWith("super-harness:") && (agents.has(a.slice(14)) || !HOME));
  for (const a of [...s.writer, ...s.subAgents]) if (HOME && !agentOk(a)) err(path, `writer \`${a}\` has no agent file`);
  for (const a of s.checkers) {
    if (a.includes(":") || a.startsWith("/")) skillCheck(path, a);
    else if (HOME && !agents.has(a)) err(path, `checker \`${a}\` has no agent file`);
  }
  for (const a of s.writer) if (s.checkers.includes(a)) err(path, `\`${a}\` is both writer and checker`);
  // A skill whose own segment says it's conditional ("when", "skips", "firms with") only warns when missing.
  for (const seg of field(text, "Skills").split(/ · |;/)) {
    const optional = /\bwhen\b|\bskips?\b|firms with|\bonly\b/i.test(seg);
    for (const k of ticks(seg).filter(isName)) skillCheck(path, k, optional);
  }
  if ([...s.writer, ...s.subAgents].includes("design") && !["design:accessibility-review", "design:design-critique"].every((k) => s.checkers.includes(k)))
    err(path, "`design` writes here, so the checkers need `design:accessibility-review` and `design:design-critique` (rule 40)");
  const copySteps = ["sh2/mh1.2-offer-message.md", "sh2/mh2.4-follow-up.md", "sh2/referral.md", "sh1/mh1.3-scope.md", "sh3/mh1.0-entry.md", "sh3/mh3.2-people.md", "sh3/mh3.4-client-pipeline.md", "sh3/talent-funnel.md", "sh3/buyer-support.md", "sh4/mh1.5-check-in.md"];
  if ((copySteps.includes(path) || (path.startsWith("sh2/") && [...s.writer, ...s.subAgents].includes("design"))) && !s.checkers.includes("compliance"))
    err(path, "writes copy people outside the firm see, so the checkers need `compliance` (rule 47)");
  if (path.startsWith("sh2/") && [...s.writer, ...s.subAgents].includes("design")) {
    if (![...s.writer, ...s.subAgents].includes("marketer")) err(path, "`design` writes here, so `marketer` must be on the Agent line for the words (rule 46)");
    if (!["marketing:draft-content", "design:ux-copy"].every((k) => ticks(field(text, "Skills")).includes(k))) err(path, "`design` writes here, so Skills needs `marketing:draft-content` and `design:ux-copy` (rule 46)");
  }
  const outNoLinks = s.outputText.replace(/\[[^\]]*\]\([^)]*\)/g, "");
  if (!/^(none(\s+here)?\s*($|[.;,(])|the gates\b)/i.test(s.stop)) {
    if (!/stop-(?!recap\.md)[^`]*\.md|STOP packet/.test(outNoLinks)) err(path, "has a STOP but its Output names no STOP packet (`stop-<step>.md`, step-template.md)");
    if (!/recap/i.test(outNoLinks)) err(path, "has a STOP but its Output names no recap (rule 19)");
  }
  if (s.label) {
    const key = `${s.harness} ${s.label.toLowerCase()}`;
    if (seenLabels.has(key)) err(path, `label ${s.label} also in ${seenLabels.get(key)}`);
    seenLabels.set(key, path);
    defined.add(s.label.toLowerCase());
  }
  // Sub-step labels: each defined once in its harness, in order inside the file.
  const defs = [...work(text).matchAll(/^\s*- (?:\*\*)?(?:SH[1-4] )?((?:UH\d+\.\d+|mh\d\.\d+)[a-z][a-z0-9]*|[a-z]{2,4}\d+[a-z]?)\b/gm)].map((x) => x[1]);
  const inFile = new Set();
  let prev = null;
  for (const d of defs) {
    const low = d.toLowerCase();
    const key = `${s.harness} ${low}`;
    if (inFile.has(low)) err(path, `sub-step ${d} defined twice in this file`);
    else if (seenLabels.has(key) && seenLabels.get(key) !== path) err(path, `sub-step ${d} also defined in ${seenLabels.get(key)}`);
    inFile.add(low); seenLabels.set(key, path); defined.add(low);
    const k = labelKey(d);
    const nested = prev && (low.startsWith(prev.low) || prev.low.startsWith(low));
    const sameRoot = prev && low.replace(/\d.*$/, "") === prev.low.replace(/\d.*$/, "");
    if (prev && sameRoot && !nested && k < prev.k) err(path, `sub-step ${d} comes after ${prev.d} (labels in order)`);
    prev = { d, k, low };
  }
}
// Inputs: a file a step reads is written by an earlier step, by another harness, or by a step the Input names.
const producers = new Map();
for (const s of steps) for (const o of s.outputs) (producers.get(o) || producers.set(o, []).get(o)).push(s);
for (const s of steps) {
  if (!s.label) continue;
  for (const i of s.inputs) {
    const p = producers.get(i);
    if (!p || p.includes(s)) continue;
    const named = p.some((q) => q.label && new RegExp(`\\b${q.label.replace(".", "\\.")}`, "i").test(s.inputText));
    if (named || p.some((q) => !q.label || q.harness !== s.harness || ord(q) < ord(s))) continue;
    err(s.path, `reads \`${i}\`, which only a later step writes (${p.map((q) => q.label).join(", ")}); name that step in the Input if it's meant`);
  }
}

// ---- Lint every play file: dashes, links, label references ---------------------------------------
const allFiles = [];
const walk = (d) => {
  for (const f of listDir(d ? join(SH, d) : SH)) {
    const rel = d ? `${d}/${f}` : f;
    if (!d && ["archive", "runs"].includes(f)) continue;
    if (isDir(join(SH, rel))) walk(rel);
    else if (f.endsWith(".md") && rel !== "step-registry.md") allFiles.push(rel);
  }
};
walk("");
const isRecord = (p) => /^(audit|decisions)-|^overrides\//.test(p); // dated records: kept as written
const refMiss = new Map();
for (const p of allFiles) {
  const text = readFileSync(join(SH, p), "utf8");
  if (!isRecord(p) && /[–—]/.test(text)) err(p, "em or en dash");
  for (const [, href] of text.matchAll(/\]\(([^)#\s]+\.md)(?:#[^)]*)?\)/g)) {
    if (/^https?:/.test(href) || href.includes("<")) continue;
    if (!existsSync(resolve(join(SH, dirname(p)), href))) err(p, `link ${href} does not resolve`);
  }
  if (isRecord(p) || p === "glossary.md" || p.startsWith("scripts/fixtures/")) continue; // the glossary maps old labels to new ones
  for (const [, r] of text.split(/^## Old labels/m)[0].matchAll(/\b(?:SH[1-4] )?((?:UH\d+\.\d+|mh\d\.\d+)[a-z][a-z0-9]*)\b/g)) {
    const low = r.toLowerCase();
    if (!defined.has(low) && ![...defined].some((d) => d.startsWith(low))) (refMiss.get(r) || refMiss.set(r, new Set()).get(r)).add(p);
  }
}
for (const [r, ps] of refMiss) warn([...ps].join(", "), `cites ${r}, which no step defines`);

// ---- Lint: nothing waits on a contract, a price or a payment (2.35.0) ------------------------------
// Every line of every play, agent and skill file, read by gates-lint.mjs; an Entry and a STOP can't name a paper at all. The
// exceptions are exact sentences, each with why, so a new gate in the same file still fails.
const OK_LINES = new Map([
  ["glossary.md", "Papers a client signed before this count as their scope yes (SH1 mh1.3), and as the yes to data handling (SH3 mh1.0c1) when they name it: nothing is asked again.", "reads a paper from before 2.35.0 as a yes already given"],
  ["rules.md", "A build with users isn't scoped until its people, onboarding, payment, access and fine print are ([sh1/mh1.1e-people-access.md]).", "how the app's own users pay, a part of the scope"],
  ["sh3/legal-risk.md", "Short term: no lapsed entity filing, expired contract or unowned trademark stops the work the 90 day line needs.", "the business's own papers kept current, the reason SH3 has this step"],
  ["templates/customer-terms.md", "- Deposit: [%] before work starts, not refundable once work starts unless 7 says so.", "a business's own terms with its customer"],
].map(([f, line, why]) => [`${f}: ${line}`, why]));
const RULE = "nothing waits on a contract, a price or a payment";
const noOldLabels = (t) => t.replace(/^## (?:Old labels|A record from before)[\s\S]*?(?=^## |(?![\s\S]))/gm, (m) => m.replace(/[^\n]/g, ""));
const noTable = (t) => t.replace(/^\| .*\b(?:payroll|payments?|offers|filing)\b.*$/gim, ""); // SH3's gates table: a business's own money and people
for (const s of steps) for (const [k, v] of [["Entry", s.entry], ["STOP", /^none\b/i.test(s.stop) ? "" : s.stop]]) {
  const hit = paperIn(v); if (hit) err(s.path, `${k} names "${hit}": ${RULE}`);
}
for (const p of ["gates.md", "sh1/README.md", "sh2/README.md", "sh3/README.md"]) {
  const t = readFileSync(join(SH, p), "utf8").split(/^## STOPs\b.*$/m)[1], own = (t || "").split(/^## /m)[0];
  for (const l of (p === "sh3/README.md" ? noTable(own) : own).split("\n")) if (l.startsWith("|") && paperIn(l)) err(p, `§ STOPs names "${paperIn(l)}": ${RULE}`);
}
const readers = allFiles.filter((p) => !isRecord(p) && !p.startsWith("scripts/")).map((p) => [p, join(SH, p)]);
for (const d of ["agents", "skills"]) { const dig = (rel) => { for (const f of listDir(join(ROOT, rel))) { const r = `${rel}/${f}`; isDir(join(ROOT, r)) ? dig(r) : f.endsWith(".md") && readers.push([r, join(ROOT, r)]); } }; if (!inRepo) dig(d); }
for (const [p, file] of readers) for (const { line, text } of blocks(noOldLabels(readFileSync(file, "utf8")))) for (const c of gatesIn(text))
  if (!OK_LINES.has(`${p}: ${c}`)) err(`${p}:${line}`, `"${c.length > 160 ? `${c.slice(0, 160)}...` : c}" reads as a gate: ${RULE}`);

// A way out the step file offers has to be one check-run.mjs accepts, or the run that uses it fails.
for (const s of steps) for (const [, why] of readFileSync(join(SH, s.path), "utf8").matchAll(/`n\/a: ([^`]+)`/g))
  if (!WAYS_OUT.includes(why)) err(s.path, `offers "n/a: ${why}", which check-run.mjs doesn't accept: add it to WAYS_OUT there`);

// ---- Registry ----------------------------------------------------------------------------------
const names = (a) => (a.length ? a.map((x) => `\`${x}\``).join(", ") : "none");
const TITLES = { UH: "UH: the front door and the loops under every run", P: "The business's own price (P1 to P5)", SH1: "SH1 Build", SH2: "SH2 Sales and marketing", SH3: "SH3 Team and scale", SH4: "SH4 Assurance" };
const out = [];
for (const h of Object.keys(HARNESS_ORDER)) {
  const rows = steps.filter((s) => s.harness === h);
  if (!rows.length) continue;
  out.push(`## ${TITLES[h]}\n`);
  out.push("| Step | Name | File | Runs in | Entry | Writer | Checkers | Skills | Tools | Templates | Design | STOP and gates | Output |");
  out.push("|---|---|---|---|---|---|---|---|---|---|---|---|---|");
  for (const s of rows) {
    const pre = h === "UH" || h === "P" ? "" : `${h} `;
    const step = s.label ? `${pre}${s.label}` : `${pre}${s.board ? "board" : "device"}`;
    const writer = (s.writer.length ? names(s.writer) : s.writerText) + (s.subWriters.length ? ` (${s.subWriters.join("; ")})` : "");
    const checkers = s.checkers.length ? names(s.checkers) : s.checkerText;
    out.push(`| ${step} | ${plain(s.name)} | [${s.path}](${s.path}) | ${s.runsIn || "none"} | ${s.entry || "none"} | ${writer} | ${checkers} | ${s.skills.length ? s.skillsText : "none"} | ${names(s.tools)} | ${names(s.templates)} | ${s.design.join(", ") || "none"} | ${s.stop || "none"} | ${names(s.outputs)} |`);
  }
  out.push("");
}
const registry = `# Step registry

Generated by \`scripts/play-registry.mjs\` from each step file's header. Never edit this file by
hand: change the step file and run the script. Cells are copied whole from the headers; where a
cell and its step file differ, the step file governs.

How an agent uses it: find the next step in the run's \`run.md\`, print its row (\`scripts/play-registry.mjs --row <label>\`, rule 52; never read this whole file), then load
only that step file, its writer and checker agents, its skills (one marked "when" only when that
holds), its templates, its tools (a step lists Tools only when it needs a connector) and, when
Design isn't none, [design-rules.md](design-rules.md). Run it under [rule 38](rules.md), log it
in the Step log, then run \`scripts/check-run.mjs\` on \`run.md\`. A device (a step file with no
mh number) runs where its Runs in line says.

${steps.length} steps.

${out.join("\n")}`;

const regPath = join(SH, "step-registry.md");
const old = existsSync(regPath) ? readFileSync(regPath, "utf8") : "";
if (CHECK) { if (old !== registry) err("step-registry.md", "stale: run node scripts/play-registry.mjs"); }
else if (old !== registry) writeFileSync(regPath, registry);

for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`error ${e}`);
console.log(errors.length ? `${errors.length} errors, ${warnings.length} warnings, ${steps.length} steps` : `ok: ${steps.length} steps, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
