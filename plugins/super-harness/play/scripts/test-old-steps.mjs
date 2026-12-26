#!/usr/bin/env node
// Checks the steps taken out in 2.35.0: an old row is history in check-run.mjs, uh-scan.mjs and agent-scores.mjs (never a miss, never
// owed, never a missing file); a live step's row is still checked; a repo with no run.md is asked about what's live, never about a
// contract; and play-registry.mjs fails when a contract, price or payment gate comes back.
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), plugin = join(here, "..", ".."), tmp = mkdtempSync(join(tmpdir(), "old-steps-")), bad = [];
const run = (script, ...args) => { const r = spawnSync("node", [script, ...args], { encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr }; };
const ok = (name, yes, out) => { if (!yes) bad.push(`${name}\n${out}`); };
try {
  // 1. Old rows are history.
  const fixture = join(here, "fixtures", "run-old-steps.md"), text = readFileSync(fixture, "utf8");
  let r = run(join(here, "check-run.mjs"), fixture);
  ok("old rows are history", r.code === 0 && r.out.startsWith("ok"), r.out);
  // 2. A new mh1.4 row is still checked.
  const wrong = join(tmp, "run.md"); writeFileSync(wrong, text.replace("Build Hub and decks | `design`", "Build Hub and decks | `scout`"));
  r = run(join(here, "check-run.mjs"), wrong);
  ok("a live mh1.4 row is still checked", r.code === 1 && r.out.includes("writer should be `design`"), r.out);
  // 3. uh-scan owes nothing for them, and agent-scores reads the run.
  r = run(join(here, "uh-scan.mjs"), tmp, "--run", fixture);
  ok("uh-scan: nothing owed", !/^DUE/m.test(r.out) && !/no step file/.test(r.out), r.out);
  mkdirSync(join(tmp, "runs", "client-x"), { recursive: true }); cpSync(fixture, join(tmp, "runs", "client-x", "run.md"));
  r = run(join(here, "agent-scores.mjs"), join(tmp, "runs"));
  ok("agent-scores reads them", !/Error|no step file/.test(r.out), r.out);
  // A run parked on a removed step is told what follows it.
  for (const [cur, then] of [["SH2 d2 Proposal", "SH2 mh2.3"], ["SH1 mh1.4 Contract", "SH1 mh3.1"], ["SH3 mh1.0b5", "SH3 mh1.0c1"]]) {
    const p = join(tmp, "parked.md"); writeFileSync(p, `# Run\n\n## Mode\n\n| Current step | ${cur} |\n|---|---|\n\n${text.slice(text.indexOf("## Step log"))}`);
    r = run(join(here, "uh-scan.mjs"), tmp, "--run", p); ok(`parked on ${cur}`, r.out.includes(`go to ${then}`), r.out);
  }
  // 4. No run.md: a sign of work asks about what's live, an empty repo starts at UH0.0, and neither names a contract.
  const live = join(tmp, "live"), empty = join(tmp, "empty"), paper = join(tmp, "paper");
  for (const d of [live, empty, paper]) { mkdirSync(d); spawnSync("git", ["init", "-q", d]); }
  writeFileSync(join(live, "vercel.json"), "{}"); writeFileSync(join(paper, "contract.pdf"), "x");
  const next = (d) => run(join(here, "uh-scan.mjs"), d).out;
  ok("a live repo is asked", /ask: is anything here live, in use or already agreed.*UH0\.8 Resume; no: UH0\.0/.test(next(live)), next(live));
  for (const d of [empty, paper]) ok("nothing found starts at UH0.0", /UH0\.0 The profile \(nothing found/.test(next(d)) && !/signed|contract/i.test(next(d)), next(d));
  // 5. Each gate put back fails the lint; the clean copy passes.
  const copy = join(tmp, "plugin"); cpSync(plugin, copy, { recursive: true });
  const lint = () => run(join(copy, "play", "scripts", "play-registry.mjs"), "--check", "--no-home");
  r = lint(); ok("the clean play passes", r.code === 0, r.out);
  const back = [
    ["play/sh1/mh3.1-branch.md", "Entry: [the go]", "Entry: the contract signed, [the go]"],
    ["play/sh1/mh1.3-scope.md", "STOP: the client agrees the scope", "STOP: the builder confirms the size tier; the client agrees the scope"],
    ["play/sh2/mh2.3-launch.md", "Entry: the campaign yes", "Entry: the first payment, the campaign yes"],
    ["play/sh3/mh1.0-entry.md", "the client owner agrees the scope", "the client owner signs the scope"],
    ["play/gates.md", "| SH1 | mh4.4 new rules", "| SH1 | mh1.4 contract signed | the client |\n| SH1 | mh4.4 new rules"],
    ["play/sh2/mh2.1-campaign.md", "sent before the campaign yes", "sent before the signature"],
    ["play/sh1/README.md", "No code before the go", "No code before the contract"],
    ["skills/4go/SKILL.md", "write no code.", "write no code. First check for a signed contract."],
    ["agents/scout.md", "client says yes to.", "client says yes to, after signing."],
  ];
  for (const [f, a, b] of back) {
    const p = join(copy, f), was = readFileSync(p, "utf8"); ok(`the test's own line in ${f}`, was.includes(a), a);
    writeFileSync(p, was.replace(a, b)); r = lint();
    ok(`a gate back in ${f} fails`, r.code === 1 && r.out.includes("nothing waits on a contract"), r.out); writeFileSync(p, was);
  }
} finally { rmSync(tmp, { recursive: true, force: true }); }
console.log(bad.length ? bad.join("\n\n") : "ok"); process.exit(bad.length ? 1 : 0);
