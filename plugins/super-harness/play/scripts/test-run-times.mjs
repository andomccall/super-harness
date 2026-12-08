#!/usr/bin/env node
// Checks check-run.mjs's time math (rule 38e) against the fixture's expected totals.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
let out;
try { out = execFileSync("node", [join(here, "check-run.mjs"), "--json", join(here, "fixtures", "run-times.md")]).toString(); }
catch (e) { out = e.stdout.toString(); } // the fixture has misses by design, so check-run exits 1
const got = JSON.parse(out), want = JSON.parse(readFileSync(join(here, "fixtures", "run-times.expected.json"), "utf8"));
got.timeMisses = got.misses.filter((m) => m.includes("rule 38e"));
const bad = Object.keys(want).filter((k) => JSON.stringify(got[k]) !== JSON.stringify(want[k]));
console.log(bad.length ? bad.map((k) => `${k}: got ${JSON.stringify(got[k])}, want ${JSON.stringify(want[k])}`).join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
