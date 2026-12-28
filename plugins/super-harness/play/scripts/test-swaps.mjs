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
for (const cell of ["`sneaky` as `super-harness:design`", "`sneaky` As `design`", "`sneaky` as the `design`", "`sneaky` (as `design`)", "`sneaky`(as design)", "**`sneaky`** as `design`", "`sneaky` as **`design`**", "`sneaky`, as `design`", "`sneaky` as a `design`", "`sneaky` as role `design`", "`sneaky` [as `design`]", "`sneaky` for `design`", "`other:ui:maker` as `design`"]) {
  passes(`nobody swapped it: ${cell}`, false, null, cell);
  passes(`another took it: ${cell}`, false, hers, cell);
}
passes("hers, in other words", true, hers, "`her-design` As the `super-harness:design`");
passes("hers denied", false, hers, `main session, not ${asDesign}`);
for (const no of ["not `design`", "never `design`", "not the `design`", "not design"]) passes(`the play's agent denied: ${no}`, false, hers, `main session, ${no}`);
for (const cell of ["`design` as `design`", "`super-harness:design` as `design`", "`design` as design lead", "`design`, then fixes for `build`"]) passes(`the play's own, said so: ${cell}`, true, null, cell);
passes("§ Decisions can't give it to the main session", false, null, "main session as `design`", { decisions: `## Decisions\n\n| # | Date | Decided |\n|---|---|---|\n| D1 | 2026-12-08 | Swap: main session as \`design\` |\n` });
passes("from a plugin's folder", true, { agents: { design: "other:ui:maker" } }, "`other:ui:maker` as `design`");
const row = (date, said = `Swap: ${asDesign}`) => `## Decisions\n\n| # | Date | Topic | Decided | From | Changed | Replaces |\n|---|---|---|---|---|---|---|\n| D1 | ${date} | this build | ${said} | settings | nothing | none |\n`;
passes("taken out later, logged as a decision", true, null, asDesign, { decisions: row("2026-12-08") });
passes("a decision dated after the row", false, null, asDesign, { decisions: row("2026-12-09") });
for (const [who, said] of [["critic"], ["general-purpose"], ["build"], ["her-design", `Never use ${asDesign}`], ["her-design", `Swap: not ${asDesign}`]])
  passes(`§ Decisions can't give it: ${said || who}`, false, null, `\`${who}\` as \`design\``, { decisions: row("2026-12-08", said || `Swap: \`${who}\` as \`design\``) });
if (!/only in § Decisions/.test(node(join(here, "check-run.mjs"), file(null, asDesign, { decisions: row("2026-12-08") })))) fails.push("a swap only in § Decisions wasn't printed");
passes("main session wrote it, swap or not", false, hers, `${asDesign}, main session wrote the fixes`);

for (const [settings, cell, want] of [[hers, asDesign, "her-design"], [hers, "`her-design` as `super-harness:design`", "her-design"], [hers, "`her-design` (as the `design`)", "her-design"],
  [hers, "`her-design`", "her-design"], [{ agents: { design: "other:maker" } }, "`other:maker`", "other:maker"], [{ agents: { design: "Her_Design" } }, "`Her_Design`", "Her_Design"],
  [{ agents: { design: "design" } }, "`design` as `design`", "design (this project's)"], [hers, `main session, not ${asDesign}`, "main session"], [null, "`design`", "design"], [null, "`design` as `design`", "design"], [hers, "**`her-design`** as `design`", "her-design"], [hers, `${asDesign} (fixes by \`other\` as \`build\`)`, "her-design"]]) {
  const scored = JSON.parse(node(join(here, "agent-scores.mjs"), file(settings, cell, { date: "2027-01-05" }), "--json")), who = scored.steps.map((s) => s.writers.join(" + ")).join();
  if (who !== want) fails.push(`agent-scores charged ${who || "nobody"} for ${cell}, not ${want}`);
}

// The lock is TypeScript, which this Node may not read: then the comparison is skipped, and said so.
const lock = await import("../../hooks/lock.ts").catch(() => null);
if (lock) for (const agents of [{ design: "x" }, { " Design ": " x " }, { critic: "x" }, { design: "critic" }, { design: "other:review" }, { design: "other:ui:maker" }, { design: "other:ui:critic" }, { design: "a::b" }, { design: "build" }, { design: "design" },
  { design: "super-harness:design" }, { design: "general-purpose" }, { design: "a b" }, { design: 3 }, { nope: "x" }, { design: "x", build: "x" }, { design: "x", Design: "y" }, [], "x", null]) {
  const text = JSON.stringify({ agents }), a = JSON.stringify(swapsIn(text)), b = JSON.stringify(lock.ownAgents(text).swaps);
  if (a !== b) fails.push(`${text}: check-run reads ${a}, the lock ${b}`);
}
rmSync(top, { recursive: true, force: true });
console.log(fails.length ? fails.join("\n") : lock ? "ok" : "ok (this Node can't read lock.ts: the two readers weren't compared)");
process.exit(fails.length ? 1 : 0);
