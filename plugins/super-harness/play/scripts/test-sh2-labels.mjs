#!/usr/bin/env node
// Checks that check-run.mjs reads SH2's labels before 2.22.0 through the old labels map and the
// new ones (the deal's d1 to d4, the mh2.4h and mh2.4i devices) straight: the fixture is "ok".
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
let out, code = 0;
try { out = execFileSync("node", [join(here, "check-run.mjs"), join(here, "fixtures", "run-sh2-labels.md")]).toString(); }
catch (e) { out = e.stdout.toString(); code = e.status; }
const first = out.split("\n")[0];
console.log(code === 0 && first === "ok" ? "ok" : out);
process.exit(code === 0 && first === "ok" ? 0 : 1);
