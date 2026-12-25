#!/usr/bin/env node
// Checks that check-run.mjs flags the misses a Step log admits to ("`x` not called", "not `scout`",
// "main session wrote", a `/skill` left out) and passes the clean and rule 38 flex rows.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
let out;
try { out = execFileSync("node", [join(here, "check-run.mjs"), "--json", join(here, "fixtures", "run-misses.md")]).toString(); }
catch (e) { out = e.stdout.toString(); } // the fixture has misses by design, so check-run exits 1
const got = JSON.parse(out).misses, want = JSON.parse(readFileSync(join(here, "fixtures", "run-misses.expected.json"), "utf8"));
const bad = [...want.filter((m) => !got.includes(m)).map((m) => `not flagged: ${m}`), ...got.filter((m) => !want.includes(m)).map((m) => `flagged, shouldn't be: ${m}`)];
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
