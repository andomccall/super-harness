#!/usr/bin/env node
// The uhgo scan: is this machine ready to run the play, and where does this client's run stand?
// Read only, except `git fetch`. One PASS, FAIL or INFO row per item, then a `next:` line the uh
// skill acts on. Runs the same on the builder's laptop and on a client's mini.
//   node scripts/uh-scan.mjs [repo dir] [--run <path to run.md>]    (repo dir defaults to the cwd)
//   --claude <dir>    read another ~/.claude (a fixture), for testing the play checks
//   --git-email <e>   the owner's git email (else ~/mini-kit/client.env GIT_EMAIL)
//   --firm <repo>     the firm's repo, to find a run in its docs/clients/ (--slug <slug> to pick one)
// Exits with the FAIL count.

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
const runArg = opt("--run");
const repo = resolve(args.find((a, i) => !a.startsWith("--") && !["--run", "--claude", "--git-email", "--firm", "--slug"].includes(args[i - 1])) || process.cwd());
const HOME = homedir();
const C = opt("--claude") ? resolve(opt("--claude")) : join(HOME, ".claude");
let fails = 0;
const row = (s, item, note) => { if (s === "FAIL") fails++; console.log(`${s.padEnd(5)} ${item.padEnd(28)} ${note}`); };
const read = (p) => { try { return readFileSync(p, "utf8"); } catch { return ""; } };
const json = (p) => { try { return JSON.parse(read(p)); } catch { return null; } };
const ls = (p) => { try { return readdirSync(p); } catch { return []; } };
const git = (...a) => { try { return execFileSync("git", ["-C", repo, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return null; } };
const vnum = (v) => (v || "0").split(".").map((n) => n.padStart(4, "0")).join(".");

// ---- The play: the plugin installed and current, and no copy that points at another machine ----
console.log("== play");
const inst = json(join(C, "plugins", "installed_plugins.json"));
const entry = inst && (inst.plugins || inst)["super-harness@super-harness"];
const have = Array.isArray(entry) ? entry[0] : null;
const market = json(join(C, "plugins", "marketplaces", "super-harness", "plugins", "super-harness", ".claude-plugin", "plugin.json"));
let pluginRoot = null;
if (!have) row("FAIL", "super-harness plugin", "not installed: claude plugin marketplace add andomccall/super-harness, then claude plugin install super-harness@super-harness");
else {
  pluginRoot = have.installPath;
  const latest = market && market.version;
  if (latest && vnum(latest) > vnum(have.version)) row("FAIL", "super-harness plugin", `${have.version}, marketplace has ${latest}: claude plugin update super-harness@super-harness`);
  else row("PASS", "super-harness plugin", `${have.version} (marketplace copy as of its last update: claude plugin marketplace update super-harness)`);
}
// The play beside this script: ../docs/sh in the firm's own repo, or .. in the plugin (play/scripts).
const here = dirname(fileURLToPath(import.meta.url));
const local = existsSync(join(here, "..", "docs", "sh")) ? join(here, "..", "docs", "sh") : join(here, "..");
const reg = [pluginRoot && join(pluginRoot, "play", "step-registry.md"), join(local, "step-registry.md")].filter((p) => p && existsSync(p));
reg.length ? row("PASS", "play readable", reg[0].replace(HOME, "~")) : row("FAIL", "play readable", "no step-registry.md in the plugin or beside this script");

// A skill or agent in ~/.claude with a plugin name wins over the plugin's. It's fine where its
// paths resolve (the builder's laptop, reading the firm's own play); a copy whose paths don't
// exist here is a laptop copy on another machine, and every step it runs fails.
const names = (dir, agents) => ls(dir).filter((n) => (agents ? n.endsWith(".md") : statSync(join(dir, n)).isDirectory())).map((n) => n.replace(/\.md$/, ""));
const pSkills = pluginRoot ? names(join(pluginRoot, "skills"), false) : [];
const pAgents = pluginRoot ? names(join(pluginRoot, "agents"), true) : [];
// Home paths a file names: a code span that is a path is taken whole (spaces and all); in a
// command or prose a path runs to the first unescaped space ("State\\ Mint" is one path).
const START = /(?:~|\/Users\/[A-Za-z0-9._-]+)\//;
const homePaths = (t) => {
  const out = [];
  for (const [, span] of t.matchAll(/`([^`\n]+)`/g)) if (new RegExp(`^${START.source}`).test(span.trim()) && !/\s-|\s</.test(span)) out.push(span.trim());
  for (const m of t.matchAll(new RegExp(`${START.source}(?:\\\\ |[^\\s\`'")\\]])*`, "g"))) out.push(m[0].replace(/\\ /g, " "));
  return out;
};
let shadows = 0, broken = 0;
for (const [kind, list, path] of [["skill", pSkills, (n) => join(C, "skills", n, "SKILL.md")], ["agent", pAgents, (n) => join(C, "agents", `${n}.md`)]]) {
  for (const n of list) {
    const p = path(n);
    if (!existsSync(p)) continue;
    shadows++;
    const dead = [...new Set(homePaths(read(p)))].map((x) => x.replace(/^~/, HOME).replace(/\/+$/, "")).filter((x) => !/[<>*$]/.test(x) && !existsSync(x) && !existsSync(x.replace(/\/[^/]*$/, "")));
    if (dead.length) broken++;
    if (dead.length) row("FAIL", `${kind} ${n}`, `user copy beats the plugin's and points at ${dead[0].replace(HOME, "~")}, missing here: move ${p.replace(HOME, "~").replace(/\/SKILL\.md$/, "")} to ~/.claude/spares/`);
  }
}
if (pluginRoot) row("INFO", "user copies of plugin parts", shadows ? `${shadows}, ${broken ? `${broken} FAIL above, the rest resolve here` : "every path resolves here"}` : "none: the plugin's skills and agents run");
for (const old of ["mh1", "mh2", "mh3", "mh4", "shgo"]) if (existsSync(join(C, "skills", old))) row("FAIL", `skill ${old}`, "the v1 harness, archived: move it to ~/.claude/spares/");

// ---- The repo: current with origin, and committing as the right person ----
console.log("== repo");
const top = git("rev-parse", "--show-toplevel");
if (!top) row("INFO", "repo", `${repo} is not a git repo: nothing to check`);
else {
  git("fetch", "-q");
  const head = git("symbolic-ref", "--short", "refs/remotes/origin/HEAD") || "origin/main";
  const counts = git("rev-list", "--left-right", "--count", `HEAD...${head}`);
  if (counts) {
    const [ahead, behind] = counts.split(/\s+/).map(Number);
    const unique = ahead ? (git("cherry", head, "HEAD") || "").split("\n").filter((l) => l.startsWith("+")).length : 0;
    behind > 0 ? row("FAIL", "current with origin", `${behind} behind ${head}${ahead ? `, ${ahead} ahead (${unique} not on origin)` : ""}: pull before reading any doc`)
      : row("PASS", "current with origin", `${head}${ahead ? `, ${ahead} ahead (${unique} not on origin)` : ""}`);
  }
  // The author to match is the owner's, never whoever last merged (a web merge, a contractor or a bot
  // can be last). From --git-email, else the kit's client.env; with neither it's only reported.
  const me = git("config", "user.email");
  const kit = read(join(HOME, "mini-kit", "client.env")).match(/^GIT_EMAIL="?([^"\n]+)"?/m);
  const want = opt("--git-email") || (kit && kit[1]);
  if (!want) row("INFO", "git author", `<${me || "unset"}>; pass --git-email <owner's email> to check it`);
  else if (me && me.toLowerCase() === want.toLowerCase()) row("PASS", "git author", `<${me}>, the owner's`);
  else row("FAIL", "git author", `<${me || "unset"}>, the owner's is <${want}>: a deploy that builds only the owner's commits builds nothing. Set it only to the owner's own email, never another person's to clear this row`);
}

// ---- The run: its run.md, its current steps, and the recurring steps' last dates ----
console.log("== run");
const base = top || repo;
// The run folder (glossary): run/ in the client's repo after signing, else the firm's
// docs/clients/<slug>/. The firm's repo is --firm, or the repo this script sits in.
const firm = opt("--firm") ? resolve(opt("--firm")) : existsSync(join(here, "..", "docs", "clients")) ? join(here, "..") : null;
const remote = (git("remote", "get-url", "origin") || "").replace(/\.git$/, "").split(/[/:]/).slice(-2).join("/");
const firmRuns = firm ? ls(join(firm, "docs", "clients")).map((d) => join(firm, "docs", "clients", d, "run.md")).filter(existsSync) : [];
const mine = firmRuns.filter((p) => opt("--slug") ? p.includes(`/clients/${opt("--slug")}/`) : base !== firm && ((remote && read(p).includes(remote)) || read(p).includes(`/dev/${base.split("/").pop()}`)));
// Our own machines' run (sh4/README.md § Who gets it) gets its own row, so it never stands in for a product's run.
const OURS = "SH4 Quarter, our machines";
const ownRun = join(base, "docs", "sh", "runs", "own", "run.md");
const found = [runArg, join(base, "run", "run.md"), join(base, "run.md"), ...mine].filter((p) => p && existsSync(p));
const isFirm = existsSync(join(base, "docs", "sh", "step-registry.md")) || existsSync(join(base, "docs", "clients"));
// The SH4 rows of one run: its Step log, and resume.md beside it (UH0.8 keeps what was met there).
// Prints a row per recurring check and returns the names of the ones due.
function sh4Dates(file, run) {
  const section = (t, name) => (t.split(new RegExp(`^## ${name}.*$`, "m"))[1] || "").split(/^## /m)[0];
  const resume = read(join(dirname(file), "resume.md")), mode = section(run, "Mode");
  const days = (d) => Math.round((Date.now() - Date.parse(d)) / 864e5);
  const due = [];
  // SH4's dates (sh4/README.md § When each runs), read from each row's own Step cell, and only rows
  // whose last verdict is a pass. `resume.md` § Steps rows marked met count as passed.
  const cells = (l) => l.split("|").slice(1, -1).map((c) => c.trim());
  const logRows = section(run, "Step log").split("\n").filter((l) => l.startsWith("|")).map(cells);
  const head = (logRows.shift() || []).map((h) => h.toLowerCase());
  const at = (r, name) => r[head.findIndex((h) => h.startsWith(name))] || "";
  const logged = logRows.filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(at(r, "date"))).map((r) => {
    const verdict = (at(r, "checker").replace(/\([^()]*\)/g, "").match(/\b(?:pass|fail|pending)\b/gi) || []).pop()?.toLowerCase();
    return { date: at(r, "date"), step: at(r, "step"), pass: verdict === "pass", open: verdict === "fail" || verdict === "pending" || !at(r, "end"), yes: /\bSTOP\b.*\byes\b/i.test(`${at(r, "step")} ${at(r, "writer")}`) };
  });
  const met = section(resume, "Steps").split("\n").filter((l) => l.startsWith("|") && /\|\s*met\b/i.test(l)).map((l) => ({ date: (l.match(/\d{4}-\d{2}-\d{2}/) || [])[0], step: cells(l)[0], pass: true, yes: true })).filter((r) => r.date);
  const steps = logged.concat(met);
  const on = (re, ok) => steps.filter((r) => re.test(r.step) && ok(r)).map((r) => r.date).sort();
  // An SH1 label as a row's own step: "SH1 mh4.4", a bare "mh4.4", or the end of a range.
  const sh1 = (id) => new RegExp(`(?:^|\\bSH1 )(?:SH1 )?(?:mh\\d\\.\\d\\w* to )?(?:SH1 )?${id}`, "i");
  const QUARTER = /\bquarter \d{4}-Q[1-4]\b/i;
  const done = (r) => r.pass || r.yes, closing = (r) => done(r) && !QUARTER.test(r.step);
  // Delivery starts at the first SH1 mh3, SH2 mh2.3 or SH3 mh1.1 row, or with what UH0.8 found live.
  const started = [...on(sh1("mh3\\.\\d"), () => true), ...on(/SH2 mh(?:2\.[34]|[34]\.\d)|SH3 mh(?:1\.[1-4]|[2-4]\.\d)/i, () => true)].sort()[0];
  const own = resolve(file) === ownRun || /our own run/i.test(mode);
  const software = on(sh1("mh[1-3]\\.\\d"), () => true).length > 0;
  // Live before this run: UH0.8 marked the merge or the deploy met. A fix shipped since changes nothing.
  const liveBefore = met.some((r) => sh1("mh3\\.[34]").test(r.step));
  const merged = on(sh1("mh3\\.[34]"), done)[0];
  const swept = on(sh1("mh4\\.2\\b"), (r) => r.pass);
  const closed = [...on(sh1("mh4\\.4\\b"), closing), ...(liveBefore ? swept : [])].sort()[0];
  const left = on(/SH4 mh1\.4\b/i, (r) => r.pass).pop();
  // Software that was live before this run owes its first sweeps and true-up now (UH0.8h).
  const owed = liveBefore && !left;
  // A quarter is done on its last step: SH1 mh4.4, or for our own run the agent scores (a script, so no verdict).
  const quarters = own ? on(/^The agents\b/i, (r) => QUARTER.test(r.step) && !r.open) : on(sh1("mh4\\.4\\b"), (r) => QUARTER.test(r.step) && done(r));
  // Each with the step, its last pass, how often, the day its first one counts from, and whether it's owed now.
  for (const [label, d, every, from, wait, now] of [
    ...(own ? [] : [["SH4 mh4.3 Check-in", on(/SH4 mh4\.3\b/i, (r) => r.pass).pop(), 31, started, "nothing being delivered yet"],
      ["TU True-up", on(/^TU\b/i, (r) => r.pass).pop(), 31, merged, "no merged PR in this run", owed]]),
    [own ? OURS : "SH4 Quarter pass", quarters.pop(), 92, software ? closed : started, !software ? "nothing being delivered yet" : liveBefore ? "counts from the first SH1 mh4.2" : "waits on SH1 mh4.4 closing", own],
  ]) {
    const word = every === 31 ? "month" : "quarter", name = label.startsWith("TU") ? "TU" : label === OURS ? "the quarter pass on our own machines" : label.startsWith("SH4 Q") ? "the SH4 quarter pass" : "SH4 mh4.3";
    if (left) row("INFO", label, `access closed ${left} (SH4 mh1.4): nothing recurring`);
    else if (d && days(d) > every) { row("DUE", label, `last ${d} (${days(d)} days), runs every ${word}`); due.push(name); }
    else if (d) row("INFO", label, `last ${d} (${days(d)} days)`);
    else if (now) { row("DUE", label, "never run, and owed now"); due.push(name); }
    else if (from && days(from) > every) { row("DUE", label, `never run, and one is due every ${word} from ${from} (${days(from)} days)`); due.push(name); }
    else row("INFO", label, from ? `none yet, first due ${every} days after ${from}` : wait);
  }
  // The SH1 sweeps run at a build's close and in the quarter pass, so only their last date is shown.
  if (!own) for (const [label, d] of [["SH1 mh4.1 Speed sweep", on(sh1("mh4\\.1\\b"), (r) => r.pass).pop()], ["SH1 mh4.2 Security sweep", swept.at(-1)]]) {
    if (!d && owed) { row("DUE", label, "never run, and owed now (UH0.8h)"); due.unshift(label.split(" ").slice(0, 2).join(" ")); }
    else row("INFO", label, d ? `last ${d} (${days(d)} days)` : "no passed row in this run");
  }
  return due;
}
let next;
if (found.length) {
  const run = read(found[0]);
  row("PASS", "run.md", found[0].replace(HOME, "~"));
  // Current step: one `| Current step |` row, or the rows of a "Current step of each harness" table.
  const one = (run.match(/^\|\s*Current step\s*\|([^\n]*)\|\s*$/mi) || [])[1];
  // The first table after a "Current step" heading or bold line (UH0.3c writes one row per harness).
  const after = (run.split(/^(?:#+ |\*\*)[^\n]*Current step[^\n]*$/mi)[1] || "").split("\n");
  const from = after.findIndex((l) => l.startsWith("|"));
  const table = from < 0 ? "" : after.slice(from, from + after.slice(from).findIndex((l, i) => !l.startsWith("|") || i > 40)).join("\n");
  const per = [...table.matchAll(/^\|\s*([^|\n]+?)\s*\|\s*([^|\n]+?)\s*\|/gm)].map((m) => [m[1], m[2]]).filter(([h, c]) => !/^-+$|^:?-/.test(h) && !/^harness$/i.test(h));
  const clean = (t) => t.replace(/\*\*/g, "").trim();
  if (one) row("INFO", "current step", clean(one).slice(0, 160));
  for (const [h, c] of per) row("INFO", `current step ${clean(h)}`.slice(0, 28), clean(c).slice(0, 140));
  if (!one && !per.length) row("INFO", "current step", "no Current step row or table: read run.md § Mode (UH0.3c)");
  const due = sh4Dates(found[0], run);
  const curText = one ? clean(one).slice(0, 80) : per.length ? per.map(([h, c]) => `${clean(h)}: ${clean(c).slice(0, 40)}`).join("; ") : "read run.md § Mode";
  next = `the run's current step (${curText})${due.length ? `, with ${due.join(" and ")} due beside it` : ""}`;
} else if (isFirm) {
  row("INFO", "run.md", "this is the firm's own repo: its runs sit in docs/clients/<slug>/ and docs/sh/runs/");
  next = "pass --run <path to run.md> for a client's run";
} else {
  // No run.md anywhere for this client. A signed contract means UH0.8 Resume; a repo with history
  // but no contract is a question (a legacy codebase can belong to a new prospect).
  const commits = top ? Number(git("rev-list", "--count", "HEAD") || 0) : 0;
  const files = ls(base).concat(ls(join(base, "docs")).map((f) => `docs/${f}`));
  const signed = files.filter((f) => /(\bcontract\b|contrato|\bsow\b|firmad)[^/]*\.(pdf|docx?|md|txt)$/i.test(f));
  row("INFO", "run.md", `none at run/run.md or run.md${firm ? ", nor in the firm's docs/clients/" : " (the firm's docs/clients/ not checked: pass --firm <repo>)"}`);
  row("INFO", "signed contract", signed.length ? signed.slice(0, 4).join(", ") : "no contract file found");
  row("INFO", "history", `${commits} commits`);
  next = signed.length ? `UH0.8 Resume if ${signed[0]} is the signed contract and no run exists${firm ? "" : " (check the firm's docs/clients/ from the builder's machine)"} (else ask: is this a signed client?)`
    : commits >= 50 ? `ask: is this a signed client with no run file${firm ? "" : " (check the firm's docs/clients/ from the builder's machine)"}? yes: UH0.8 Resume with the contract; no: UH0.0 The profile`
    : "UH0.0 The profile (a new client)";
}

// Our own machines, beside whatever run was found, unless --run already named that run.
if (!runArg || resolve(runArg) !== ownRun) {
  if (existsSync(ownRun)) { if (sh4Dates(ownRun, read(ownRun)).length) next += "; the quarter pass on our own machines is due too: /sh4 quarter"; }
  else if (isFirm) { row("DUE", OURS, "never run: no docs/sh/runs/own/run.md"); next += "; for our own machines, /sh4 quarter makes that run and starts it"; }
  else row("INFO", OURS, "no docs/sh/runs/own/run.md here: in our private repo, /sh4 quarter makes that run and starts it");
}

console.log(`\nnext: ${fails ? `fix the ${fails} FAIL row(s) above, then ${next}` : next}`);
process.exit(fails);
