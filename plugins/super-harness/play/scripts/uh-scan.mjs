#!/usr/bin/env node
// The uhgo scan: is this machine ready to run the play, and where does this client's run stand?
// Read only, except `git fetch`. One PASS, FAIL or INFO row per item, then a `next:` line the uh
// skill acts on. Runs the same on the builder's laptop and on a client's mini.
//   node scripts/uh-scan.mjs [repo dir] [--run <path to run.md>]    (repo dir defaults to the cwd)
//   --claude <dir>    read another ~/.claude (a fixture), for testing the play checks
//   --git-email <e>   the owner's git email (else ~/mini-kit/client.env GIT_EMAIL)
//   --firm <repo>     the firm's repo, to find a run in its docs/clients/ (--slug <slug> to pick one)
//   --today <date>    read the run as on this date (YYYY-MM-DD), for tests
//   --live <url>      something is live at this address with no code repo (a hosted tool, a spreadsheet, a site built elsewhere)
// Exits with the FAIL count.

import { readFileSync, existsSync, readdirSync, realpathSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";
import { cellsOf, harnessOf, isPending, isWait, labelsOf, lastVerdicts, periodOf, stepIds, stepLog, withoutFix } from "./check-run.mjs";

const args = process.argv.slice(2);
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
const runArg = opt("--run");
const live = opt("--live");
const repo = resolve(args.find((a, i) => !a.startsWith("--") && !["--run", "--claude", "--git-email", "--firm", "--slug", "--today", "--live"].includes(args[i - 1])) || process.cwd());
const HOME = homedir();
const C = opt("--claude") ? resolve(opt("--claude")) : join(HOME, ".claude");
const isDay = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || "") && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
const pad = (n) => String(n).padStart(2, "0"), clock = new Date();
const TODAY = isDay(opt("--today")) ? opt("--today") : `${clock.getFullYear()}-${pad(clock.getMonth() + 1)}-${pad(clock.getDate())}`; // the log's dates are local too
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
// The run folder (glossary): run/ in the client's repo after the go, else the firm's
// docs/clients/<slug>/. The firm's repo is --firm, or the repo this script sits in.
const firm = opt("--firm") ? resolve(opt("--firm")) : existsSync(join(here, "..", "docs", "clients")) ? join(here, "..") : null;
const remote = (git("remote", "get-url", "origin") || "").replace(/\.git$/, "").split(/[/:]/).slice(-2).join("/");
const firmRuns = firm ? ls(join(firm, "docs", "clients")).map((d) => join(firm, "docs", "clients", d, "run.md")).filter(existsSync) : [];
const mine = firmRuns.filter((p) => opt("--slug") ? p.includes(`/clients/${opt("--slug")}/`) : base !== firm && ((remote && read(p).includes(remote)) || read(p).includes(`/dev/${base.split("/").pop()}`)));
// Our own machines' run (sh4/README.md § Who gets it) gets its own row, so it never stands in for a product's run.
const OURS = "SH4 Quarter, our machines";
const ownRun = join(base, "docs", "sh", "runs", "own", "run.md");
const samePath = (a, b) => { try { return realpathSync(a) === realpathSync(b); } catch { return false; } };
const found = [runArg, join(base, "run", "run.md"), join(base, "run.md"), ...mine].filter((p) => p && existsSync(p));
const isFirm = existsSync(join(base, "docs", "sh", "step-registry.md")) || existsSync(join(base, "docs", "clients"));
// The SH4 rows of one run, from its Step log and the resume.md beside it (UH0.8 keeps what was met there). The log is
// read with check-run.mjs's own functions, so a label, a verdict or a quarter means the same in both.
// Prints a row per recurring check and returns the names of the ones due, in the order to run them.
function sh4Dates(file, run) {
  const section = (t, name) => (t.split(new RegExp(`^## ${name}.*$`, "m"))[1] || "").split(/^## /m)[0];
  const table = (t) => t.split("\n").map((l) => l.trim()).filter((l) => l.startsWith("|")).map(cellsOf);
  const isLine = (r) => /^:?-+:?$/.test(r[0]);
  const days = (d) => Math.round((Date.parse(TODAY) - Date.parse(d)) / 864e5), harness = harnessOf(file);
  const why = (d) => (!d ? "no date" : !isDay(d) ? "not a date" : d > TODAY ? "a date still to come" : "");
  const own = samePath(file, ownRun) || /^\W*(?:mode\W+)?our own run\W*$/im.test(section(run, "Mode"));

  // Each step's passes, one entry per label in the row. A step is done when every checker it names passed
  // last, counting its earlier rows; a STOP's yes counts when no checker is left on a fail.
  const LEFT = /^sh4 mh2\.4$/;
  // "TU open" searched no source and "TU only mail" just some, so they're kept apart: never the month's true-up, pass or fail.
  const OPEN_ONLY = /\bTU\d*[a-z]?\W{0,2}(?:open|only)\b|\/trueup (?:open|mail|calls|design|record|code)\b|\btrue-?up\W{0,2}(?:only\b|open\b(?=\W*(?:$|month\b|quarter\b|re-?run\b)))/i;
  const seen = [], state = new Map(), undated = new Set();
  let done = [];
  const [head = [], ...rows] = table(stepLog(run)), at = (r, name) => r[head.findIndex((h) => h.toLowerCase().startsWith(name))] || "";
  for (const r of rows.filter((x) => !isLine(x))) {
    const date = at(r, "date"), step = at(r, "step"), checker = at(r, "checker");
    if (why(date)) { row("INFO", "Step log row skipped", `${why(date)}: "${date}", ${step}`.slice(0, 160)); continue; }
    const yes = /\bSTOP\b.*\byes\b/i.test(`${step} ${at(r, "writer")}`), { period } = periodOf(step), verdicts = lastVerdicts(checker);
    if (isWait(step, at(r, "writer")) && !yes) continue;
    for (const read of labelsOf(withoutFix(step), date, harness).labels) {
      // This label was the monthly check-in before 2.33.0, and an old plugin still logs it so: kept apart from closing access.
      const key = OPEN_ONLY.test(step) ? read.replace(/^tu/, "part tu") : /check-?in/i.test(step) && !/closing access/i.test(step) ? read.replace(/^sh4 mh2\.4\b/, "$& check-in") : read;
      const checkers = state.get(key) || new Map();
      state.set(key, checkers);
      for (const [name, v] of verdicts) checkers.set(name, v);
      const entry = { key, label: period ? key.slice(0, -period.length - 2) : key, period, date, step }, last = [...checkers.values()];
      seen.push(entry);
      // A later fail reopens its own quarter or month, and closing access whatever its tag: a way in is back.
      // Any other untagged step stays closed once it passed.
      if (last.includes("fail")) done = done.filter((e) => (LEFT.test(entry.label) ? !LEFT.test(e.label) : !period || e.key !== key));
      if (isPending(checker) || last.includes("fail")) continue;
      if (verdicts.size ? last.every((v) => v === "pass") : yes || (/^the agents\b/.test(key) && at(r, "end"))) done.push({ ...entry, yes: !verdicts.size && yes });
    }
  }
  // resume.md § Steps, by its State column: "met" (or "done") counts and needs a date that has been. A "past" row
  // isn't done, but nothing of it is owed.
  let col = 1;
  const past = new Set();
  table(section(read(join(dirname(file), "resume.md")), "Steps")).forEach((r, i, all) => {
    if (isLine(r)) return;
    if (all[i + 1] && isLine(all[i + 1])) { const c = r.findIndex((h) => /^\W*(?:state|status)\b/i.test(h)); col = c < 0 ? 1 : c; return; }
    if (/^\W*past\b/i.test(r[col] || "")) {
      if (r.some((c, k) => k && k !== col && !/^[-\s]*$/.test(c))) for (const label of labelsOf(r[0], TODAY, harness).labels) past.add(label);
      else row("INFO", "resume.md row, no reason", `"${r[0]}" is past with no evidence: add why, or it's still owed`);
    }
    if (!/^\W*(?:met|done)\b/i.test(r[col] || "")) return;
    const date = (r.slice(1).join(" ").match(/\d{4}-\d{2}-\d{2}/g) || []).find((d) => !why(d));
    if (!date) row("INFO", "resume.md row, no date", `"${r[0]}" is met with no date that has been: add it`);
    for (const label of labelsOf(r[0], date || TODAY, harness).labels) {
      const entry = { key: label, label, period: "", date, met: true };
      seen.push(entry);
      if (date) done.push(entry); else undated.add(label);
    }
  });

  const dates = (list, re, ok = () => true) => list.filter((e) => e.date && re.test(e.label) && ok(e)).map((e) => e.date).sort();
  const isPast = (re) => [...past].some((l) => re.test(l));
  const quarter = (e) => e.period.startsWith("quarter"), passed = (e) => !e.yes, noDate = (re) => [...undated].some((l) => re.test(l));
  const MERGE = /^sh1 mh3\.[34]/, CODE = /^sh1 mh4\.1$/, SWEEP = /^sh1 mh4\.2$/, CLOSE = /^sh1 mh4\.4$/, TRUEUP = /^tu9?$/, CHECKIN = /^sh4 mh1\.5$/;
  // Delivery starts at the first SH1 mh3, SH2 mh2.3 or SH3 mh1.1 row, or with what UH0.8 found live.
  const DELIVERY = /^sh1 mh3\b|^sh2 mh(?:2\.[34]|[34]\.\d)|^sh3 mh(?:1\.[1-4]|[2-4]\.\d)/;
  const waiting = noDate(DELIVERY) ? "being delivered from a date resume.md doesn't give" : "nothing being delivered yet";
  const started = dates(seen, DELIVERY)[0], software = seen.some((e) => /^(?:old )?sh1 mh[1-3]\b/.test(e.label));
  // Live before this run: UH0.8 marked the merge or the deploy met. A fix shipped since changes nothing.
  const liveBefore = seen.some((e) => e.met && MERGE.test(e.label));
  const merged = dates(done, MERGE)[0], swept = dates(done, SWEEP, passed);
  // Read only while no quarter has passed, so every SH1 mh4.4 here is a build's own close.
  const closed = [...dates(done, CLOSE), ...(liveBefore ? swept : [])].sort()[0];
  // Access closed ends everything recurring, until work is delivered again after it.
  // The name must match too: only a row named Closing access closes it.
  const closing = dates(done, LEFT, (e) => passed(e) && /closing access/i.test(e.step)).pop(), left = closing && !dates(seen, DELIVERY, (e) => e.date > closing).length ? closing : undefined;
  // Software that was live before this run owes its first sweeps and true-up now (UH0.8h).
  const owed = liveBefore && !left, due = [];
  // A quarter is done on its last step: SH1 mh4.4, or for our own run the agent scores (a script, so no verdict).
  const quarters = dates(done, own ? /^the agents\b/ : CLOSE, quarter);
  // The SH1 sweeps run at a build's close and in the quarter pass, so only their last date is shown.
  if (!own) for (const [label, re] of [["SH1 mh4.1 Speed sweep", CODE], ["SH1 mh4.2 Security sweep", SWEEP]]) {
    const d = dates(done, re, passed).pop();
    if (d) row("INFO", label, `last ${d} (${days(d)} days)`);
    else if (noDate(re)) row("INFO", label, "met in resume.md with no date");
    else if (isPast(re)) row("INFO", label, "past in resume.md: not owed");
    else if (owed) { row("DUE", label, "never run, and owed now (UH0.8h)"); due.push(label.split(" ").slice(0, 2).join(" ")); }
    else row("INFO", label, "no passed row in this run");
  }
  // Each with its name in the next: line, its last pass, how often, the day its first one counts from, whether it's owed now, and a pass with no date.
  for (const [label, name, d, every, from, wait, now, lost] of [
    ...(own ? [] : [["TU True-up", "TU", dates(done, TRUEUP, passed).pop(), 31, merged, "no merged PR in this run", owed, noDate(TRUEUP)],
      ["SH4 mh1.5 Check-in", "SH4 mh1.5", dates(done, CHECKIN, passed).pop(), 31, started, waiting, false, noDate(CHECKIN)]]),
    [own ? OURS : "SH4 Quarter pass", own ? "the quarter pass on our own machines" : "the SH4 quarter pass", quarters.pop(), 92, software ? closed : started, !software ? waiting : liveBefore ? "counts from the first SH1 mh4.2" : "waits on SH1 mh4.4 closing", own],
  ]) {
    const word = every === 31 ? "month" : "quarter";
    if (left) row("INFO", label, `access closed ${left} (SH4 mh2.4): nothing recurring`);
    else if (d && days(d) > every) { row("DUE", label, `last ${d} (${days(d)} days), runs every ${word}`); due.push(name); }
    else if (d) row("INFO", label, `last ${d} (${days(d)} days)`);
    else if (lost) row("INFO", label, "met in resume.md with no date");
    else if (now && !(name === "TU" && isPast(TRUEUP))) { row("DUE", label, "never run, and owed now"); due.push(name); }
    else if (from && days(from) > every) { row("DUE", label, `never run, and one is due every ${word} from ${from} (${days(from)} days)`); due.push(name); }
    else row("INFO", label, from ? `none yet, first due ${every} days after ${from}` : wait);
  }
  return due;
}
// A run folder with resume.md and no run.md: UH0.8 started, often for a live product with no code repo.
const resumed = found.length ? null : [join(base, "run", "resume.md"), join(base, "resume.md")].find((p) => existsSync(p));
let next;
if (found.length) {
  const run = read(found[0]);
  row("PASS", "run.md", found[0].replace(HOME, "~"));
  if (live) row("INFO", "live, per --live", `${live}${top ? "" : " (no code repo)"}`);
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
  // A run can still point at a step taken out in 2.35.0 (each README's § Old labels). Its first label says so: name what follows,
  // and keep a removed step that's only mentioned later out of the next: line.
  const step = (text, h) => {
    const t = /^(?:mh|d)\d/i.test(text) ? `${h.toUpperCase()} ${text}` : text, ids = stepIds(t, h, TODAY, true), k = ids.findIndex((x) => x.gone);
    if (k === 0) { row("INFO", "current step", `taken out in 2.35.0: go to ${ids[0].gone}`); return ids[0].gone; }
    return k < 0 ? text : t.slice(0, ids[k].index).replace(/[\s,;:(.]*(?:\b(?:next|then|after|before|and|to|from|the|at|with|for)\b[\s,;:(.]*)*$/i, "");
  };
  const h1 = harnessOf(found[0]), hOf = (h) => (clean(h).match(/\bSH[1-4]\b/i) || [h1])[0].toLowerCase();
  const curText = one ? step(clean(one), h1).slice(0, 80) : per.length ? per.map(([h, c]) => `${clean(h)}: ${step(clean(c), hOf(h)).slice(0, 40)}`).join("; ") : "read run.md § Mode";
  next = `the run's current step (${curText})${due.length ? `, with ${due.join(", then ")} due beside it` : ""}`;
} else if (resumed) {
  row("INFO", "run.md", "none yet, but resume.md is here: a run UH0.8 started");
  row("PASS", "resume.md", resumed.replace(HOME, "~"));
  if (live) row("INFO", "live, per --live", live);
  const due = sh4Dates(join(dirname(resumed), "run.md"), "");
  next = `UH0.8 Resume: finish it and write run.md (steps resume.md marks met or past aren't owed)${due.length ? `, with ${due.join(", then ")} due beside it` : ""}`;
} else if (live) {
  row("INFO", "run.md", "none at run/run.md or run.md");
  row("INFO", "live, per --live", `${live}${top ? "" : " (no code repo)"}`);
  next = `UH0.8 Resume (live at ${live}): steps it marks met or past aren't owed`;
} else if (isFirm) {
  row("INFO", "run.md", "this is the firm's own repo: its runs sit in docs/clients/<slug>/ and docs/sh/runs/");
  next = "pass --run <path to run.md> for a client's run";
} else {
  // No run.md anywhere. Work that's live, in use or already agreed goes to UH0.8 Resume; nothing yet goes to UH0.0. Files
  // can't settle which, so any sign asks once.
  const commits = top ? Number(git("rev-list", "--count", "HEAD") || 0) : 0;
  const hosts = [".vercel", "vercel.json", "netlify.toml", "fly.toml", "wrangler.toml", "CNAME"].filter((f) => existsSync(join(base, f)));
  const signs = [...(commits >= 50 ? [`${commits} commits`] : []), ...hosts];
  row("INFO", "run.md", `none at run/run.md or run.md${firm ? ", nor in the firm's docs/clients/" : " (the firm's docs/clients/ not checked: pass --firm <repo>)"}`);
  row("INFO", "signs of work", signs.join(", ") || `none (${commits} commits)`);
  next = signs.length ? `ask: is anything here live, in use or already agreed${firm ? "" : " (check the firm's docs/clients/ from the builder's machine)"}? yes: UH0.8 Resume; no: UH0.0 The profile`
    : "UH0.0 The profile (nothing found; if something is live, say so and start at UH0.8 Resume)";
}

// Our own machines, beside whatever run was found, unless --run already named that run.
if (!runArg || !samePath(runArg, ownRun)) {
  if (existsSync(ownRun)) { if (sh4Dates(ownRun, read(ownRun)).length) next += "; the quarter pass on our own machines is due too: /sh4 quarter"; }
  else if (isFirm) { row("DUE", OURS, "never run: no docs/sh/runs/own/run.md"); next += "; for our own machines, /sh4 quarter makes that run and starts it"; }
  else row("INFO", OURS, "no docs/sh/runs/own/run.md here: in our private repo, /sh4 quarter makes that run and starts it");
}

console.log(`\nnext: ${fails ? `fix the ${fails} FAIL row(s) above, then ${next}` : next}`);
process.exit(fails);
