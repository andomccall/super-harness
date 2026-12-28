#!/usr/bin/env node
// Checks the project's own agents in a role (rule 51): check-run.mjs takes a swapped agent in the Writer cell and nobody else,
// agent-scores.mjs charges the step to it, and check-run.mjs reads .claude/super-harness.json the way hooks/lock.ts does.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { swapsIn } from "./check-run.mjs";
const here = dirname(fileURLToPath(import.meta.url)), top = mkdtempSync(join(tmpdir(), "swaps-")), fails = [];
const node = (...args) => { const r = spawnSync("node", args, { encoding: "utf8" }); return r.stdout + r.stderr; };
let n = 0;
const file = (settings, writer, { decisions = "", date = "2026-12-08" } = {}) => {
  const dir = join(top, `p${n++}`), run = join(dir, "run");
  mkdirSync(join(dir, ".claude"), { recursive: true }); mkdirSync(join(dir, ".git")); mkdirSync(run);
  if (settings) writeFileSync(join(dir, ".claude", "super-harness.json"), typeof settings === "string" ? settings : JSON.stringify(settings));
  writeFileSync(join(run, "run.md"), `# Run\n\n${decisions}\n## Step log\n\n| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |\n|---|---|---|---|---|---|---|---|---|\n`
    + `| ${date} | 09:00 | 09:10 | SH1 mh2.2 a screen | ${writer} | none | \`critic\` · pass, \`design:accessibility-review\` · pass, \`design:design-critique\` · pass | none | a |\n`);
  return join(run, "run.md");
};
const passes = (what, want, ...args) => {
  const { misses } = JSON.parse(node(join(here, "check-run.mjs"), "--json", file(...args))), got = !misses.some((m) => /writer should be/.test(m));
  if (got !== want) fails.push(`${what}: ${got ? "passed" : "flagged"}: ${misses.join("; ")}`);
};
const hers = { agents: { design: "her-design" } }, asDesign = "`her-design` as `design`";
passes("swapped, in full", true, hers, asDesign);
passes("swapped, the bare name", true, hers, "`her-design`");
passes("the play's own, from before the swap", true, hers, "`design`");
passes("from another plugin", true, { agents: { design: "other:maker" } }, "`other:maker` as `design`");
passes("nobody swapped it", false, null, asDesign);
passes("another agent claims the role", false, hers, "`sneaky` as `design`");
passes("the same with no backticks", false, hers, "sneaky as design");
passes("the main session claims the role", false, hers, "main session as `design`");
passes("swapped for another role", false, { agents: { build: "her-design" } }, asDesign);
passes("only an extra writer", false, { extraWriters: ["her-design"] }, asDesign);
passes("a name that only holds hers", false, hers, "`not-her-design`");
passes("a broken file", false, "{", asDesign);
const row = (date) => `## Decisions\n\n| # | Date | Topic | Decided | From | Changed | Replaces |\n|---|---|---|---|---|---|---|\n| D1 | ${date} | this build | Swap: ${asDesign} | settings | nothing | none |\n`;
passes("taken out later, logged as a decision", true, null, asDesign, { decisions: row("2026-12-08") });
passes("a decision dated after the row", false, null, asDesign, { decisions: row("2026-12-09") });
passes("main session wrote it, swap or not", false, hers, `${asDesign}, main session wrote the fixes`);

const scored = JSON.parse(node(join(here, "agent-scores.mjs"), file(hers, asDesign, { date: "2027-01-05" }), "--json")), who = scored.steps.map((s) => s.writers.join(" + ")).join();
if (who !== "her-design") fails.push(`agent-scores charged ${who || "nobody"}, not her-design`);

// The lock is TypeScript, which this Node may not read: then the comparison is skipped, and said so.
const lock = await import("../../hooks/lock.ts").catch(() => null);
if (lock) for (const agents of [{ design: "x" }, { " Design ": " x " }, { critic: "x" }, { design: "critic" }, { design: "other:review" }, { design: "build" }, { design: "design" },
  { design: "super-harness:design" }, { design: "general-purpose" }, { design: "a b" }, { design: 3 }, { nope: "x" }, { design: "x", build: "x" }, { design: "x", Design: "y" }, [], "x", null]) {
  const text = JSON.stringify({ agents }), a = JSON.stringify(swapsIn(text)), b = JSON.stringify(lock.ownAgents(text).swaps);
  if (a !== b) fails.push(`${text}: check-run reads ${a}, the lock ${b}`);
}
rmSync(top, { recursive: true, force: true });
console.log(fails.length ? fails.join("\n") : lock ? "ok" : "ok (this Node can't read lock.ts: the two readers weren't compared)");
process.exit(fails.length ? 1 : 0);
