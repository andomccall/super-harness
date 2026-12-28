#!/usr/bin/env node
// Checks open mode in a run's log (rule 51): any writer passes in an "(open)" row, the run is printed as an open one, and
// client work never counts as open. check-run.mjs and hooks/lock.ts read "Work is for:" and "Lock: open" the same way.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { markedOpen, workIsFor } from "./check-run.mjs";
const here = dirname(fileURLToPath(import.meta.url)), top = mkdtempSync(join(tmpdir(), "open-")), fails = [];
const LINE = "Lock: open from 2026-12-08", OWN = "Work is for: own business";
let n = 0;
const check = (writer, { mark = LINE, agents = OWN, under = "", clients = false, business = "", at = "run", checker = "`critic` · pass" } = {}) => {
  const dir = join(top, `p${n++}`), run = join(dir, at, "run.md");
  mkdirSync(join(dir, ".git"), { recursive: true }); mkdirSync(dirname(run), { recursive: true });
  writeFileSync(join(dir, "AGENTS.md"), agents);
  if (clients) mkdirSync(join(dir, "docs", "clients"), { recursive: true });
  if (business) writeFileSync(join(dirname(run), "business.md"), business);
  writeFileSync(run, `# Run\n${mark}\n\n## Step log\n${under}\n| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |\n|---|---|---|---|---|---|---|---|---|\n`
    + `| 2026-12-08 | 09:00 | 09:10 | SH1 mh2.2 a screen | ${writer} | none | ${checker}, \`design:accessibility-review\` · pass, \`design:design-critique\` · pass | none | a |\n`);
  const go = (...flags) => spawnSync("node", [join(here, "check-run.mjs"), ...flags, run], { encoding: "utf8" });
  return { ...JSON.parse(go("--json").stdout), text: go().stdout };
};
const expect = (what, got, { miss, lock }) => {
  const all = got.misses.join("; ");
  if (miss ? !miss.test(all) : all) fails.push(`${what}: ${all || "no misses"}`);
  if (got.lock !== lock || /OPEN RUN/.test(got.text) !== (lock === "open") || (lock === "open" && /^ok$/m.test(got.text))) fails.push(`${what}: read as ${got.lock}: ${got.text}`);
};
for (const who of ["main session (open)", "`general-purpose` (open)", "`design` (open)", "main session wrote it (open)", "`her-agent` (open mode)", "`build` (open) after `review` failed it", "not `critic`, `build` (open)", "`general-purpose` (open), fixes from `critic`"]) expect(who, check(who), { lock: "open" });
expect("the named writer, locked", check("`design`", { mark: "" }), { lock: "locked" });
expect("a marked run with no open row", check("`design`"), { lock: "open" });
expect("somebody else, not marked open", check("`general-purpose`"), { miss: /writer should be/, lock: "open" });
expect("an open row in an unmarked run", check("main session (open)", { mark: "" }), { miss: /no line above/, lock: "open" });
expect("nobody named", check("(open)"), { miss: /names who wrote it/, lock: "open" });
for (const who of ["`critic` (open)", "`super-harness:review` (open)", "`critic (open)`", "main session and critic (open)"]) expect(`a checker wrote it: ${who}`, check(who), { miss: /a checker never writes/, lock: "open" });
expect("no checker", check("main session (open)", { checker: "none" }), { miss: /checker `critic` missing/, lock: "open" });
expect("a client in AGENTS.md", check("main session (open)", { agents: "Work is for: Acme" }), { miss: /always locked: AGENTS.md says[^;]*Acme.*writer should be|writer should be.*always locked: AGENTS.md says[^;]*Acme/, lock: "open" });
expect("a client in business.md", check("`design` (open)", { business: "Work is for: Acme" }), { miss: /always locked: business.md says/, lock: "open" });
expect("a project with docs/clients", check("main session (open)", { clients: true }), { miss: /holds docs\/clients/, lock: "open" });
expect("nothing on record", check("`design` (open)", { agents: "x" }), { miss: /nothing says/, lock: "open" });
expect("the mark under § Step log", check("main session (open)", { mark: "", under: LINE }), { miss: /no line above/, lock: "open" });
expect("a run in docs/clients", check("`design`", { at: "docs/clients/acme" }), { miss: /always locked: the project holds docs\/clients/, lock: "open" });

const lock = await import("../../hooks/lock.ts").catch(() => null);
if (lock) for (const text of ["", OWN, `**${OWN}**`, "Work is for: Acme · x", "| Who the work is for | own business |", "Work is for: {{X}}", "who the work is for and why", `${OWN}\nWork is for: Acme`, LINE, `- **Lock:** open`, "Lock: locked", "Lock: opened", "the lock: open", "Lock: **open**", `## Step log\n${LINE}`, "Work is for: own business and Acme", "Work is for: own business · client Acme", "| Work is for: | Acme |", "Work is for Acme Corp", "Work is for own business", "Work is for: own business.", "Client: Acme · Work is for: own business", `${OWN}\nClient: Acme`, `${OWN}\nClient: React + Vite`, "Work is for: own business · Whose yes counts: Sam (client lead)", "Work is for the same reader"]) {
  if (workIsFor(text) !== lock.workIsFor(text) || markedOpen(text) !== lock.markedOpen(text)) fails.push(`check-run and the lock read this differently: ${text}`);
}
rmSync(top, { recursive: true, force: true });
console.log(fails.length ? fails.join("\n") : lock ? "ok" : "ok (this Node can't read lock.ts: the two readers weren't compared)");
process.exit(fails.length ? 1 : 0);
