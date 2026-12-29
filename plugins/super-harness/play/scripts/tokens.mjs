#!/usr/bin/env node
// What a project's chats cost in tokens, so a change to models or reading can be measured before
// and after (rule 52). Reads this machine's Claude Code transcripts for one project folder.
//   node ${CLAUDE_PLUGIN_ROOT}/play/scripts/tokens.mjs [project dir] [--days 14] [--all]
// The project dir defaults to the cwd; --all reads every project on this machine. Each reply is
// counted once (a transcript repeats a reply's usage on every line it writes for it). Dollars are
// list API prices, an estimate to compare models by: a subscription is billed by its plan, not by
// these numbers. Prices from platform.claude.com/docs/en/about-claude/pricing, read 2026-12-29.
// Read only.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { homedir } from "node:os";

const args = process.argv.slice(2);
const at = args.indexOf("--days");
const days = at > -1 ? Number(args[at + 1]) : 14;
const all = args.includes("--all");
const dir = resolve(args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--days") ?? process.cwd());
// Input, 5 minute cache write, 1 hour cache write, cache read, output: dollars per million tokens.
// A model of another family is listed as "unpriced" with its tokens, so a total that misses some says so.
const PRICE = { opus: [4, 5, 8, 0.2, 20], sonnet: [2, 2.5, 4, 0.1, 10], haiku: [0.1, 0.125, 0.2, 0.01, 0.5], fable: [8, 10, 16, 0.2, 40] };
const base = join(homedir(), ".claude", "projects");
const slug = dir.replace(/[^a-zA-Z0-9]/g, "-");
const folders = all ? readdirSync(base) : readdirSync(base).filter((f) => f === slug || f.startsWith(`${slug}-`));
if (!existsSync(base) || !folders.length) {
  console.log(`no transcripts for ${dir}`);
  process.exit(0);
}
const since = Date.now() - days * 86400e3;
const files = [];
const walk = (d) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".jsonl") && statSync(p).mtimeMs >= since) files.push(p);
  }
};
folders.forEach((f) => walk(join(base, f)));
const seen = new Set();
const by = new Map();
const add = (k, c, t) => {
  const v = by.get(k) ?? { cost: 0, tokens: 0 };
  v.cost += c;
  v.tokens += t;
  by.set(k, v);
};
for (const f of files) {
  let who = "main chat";
  if (f.includes("/subagents/")) {
    try {
      who = `agent: ${JSON.parse(readFileSync(f.replace(/\.jsonl$/, ".meta.json"), "utf8")).agentType ?? "?"}`.replace("super-harness:", "");
    } catch {
      who = "agent: ?";
    }
  }
  for (const line of readFileSync(f, "utf8").split("\n")) {
    if (!line.includes('"usage"')) continue;
    let d;
    try {
      d = JSON.parse(line);
    } catch {
      continue;
    }
    const m = d.message;
    if (!m?.usage || Date.parse(d.timestamp ?? 0) < since) continue;
    const key = `${m.id}|${d.requestId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const fam = Object.keys(PRICE).find((k) => (m.model ?? "").includes(k));
    if (!fam) {
      add(`unpriced: ${m.model ?? "?"}`, 0, (m.usage.input_tokens ?? 0) + (m.usage.output_tokens ?? 0));
      continue;
    }
    const [i, w5, w1, r, o] = PRICE[fam];
    const u = m.usage;
    const h1 = u.cache_creation?.ephemeral_1h_input_tokens ?? 0;
    const m5 = (u.cache_creation_input_tokens ?? 0) - h1;
    const t = (u.input_tokens ?? 0) + m5 + h1 + (u.cache_read_input_tokens ?? 0) + (u.output_tokens ?? 0);
    add(`${who} (${fam})`, ((u.input_tokens ?? 0) * i + m5 * w5 + h1 * w1 + (u.cache_read_input_tokens ?? 0) * r + (u.output_tokens ?? 0) * o) / 1e6, t);
  }
}
const rows = [...by].sort((a, b) => b[1].cost - a[1].cost);
const total = rows.reduce((s, [, v]) => s + v.cost, 0);
console.log(`${all ? "every project" : dir}, last ${days} days, list price estimate (not your plan's bill)`);
console.log(`${"who (model)".padEnd(36)}${"tokens".padEnd(12)}cost`);
for (const [k, v] of rows) console.log(`${k.slice(0, 35).padEnd(36)}${`${(v.tokens / 1e6).toFixed(1)}M`.padEnd(12)}$${v.cost.toFixed(0)}`);
console.log(`${"total".padEnd(48)}$${total.toFixed(0)}`);
