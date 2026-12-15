#!/usr/bin/env python3
"""Token and goal audit over Claude Code transcripts. Read only.

Usage: session_audit.py [--days N] [--top N] [--tools]
Reads ~/.claude/projects/*/*.jsonl (main sessions; subagent files are folded into
their parent by directory). Prints per-session token use, shares, cache-read share,
first prompt length, denials, and with --tools the Agent/Skill usage counts.
"""
import argparse, glob, json, os, re, time
from collections import Counter, defaultdict

ap = argparse.ArgumentParser()
ap.add_argument("--days", type=int, default=7)
ap.add_argument("--top", type=int, default=10)
ap.add_argument("--tools", action="store_true")
a = ap.parse_args()
cut = time.time() - a.days * 86400
root = os.path.expanduser("~/.claude/projects")

S = defaultdict(lambda: Counter())
meta = {}
agents, skills = Counter(), Counter()
for f in glob.glob(f"{root}/*/*.jsonl") + glob.glob(f"{root}/*/*/subagents/*.jsonl"):
    if os.path.getmtime(f) < cut:
        continue
    parts = f[len(root) + 1:].split("/")
    sid = parts[1].replace(".jsonl", "")  # parent session id for subagent files too
    m = meta.setdefault(sid, {"project": parts[0], "title": "", "first": None})
    for line in open(f, errors="ignore"):
        try:
            o = json.loads(line)
        except Exception:
            continue
        t = o.get("type")
        if t == "ai-title" or (t == "summary" and o.get("summary")):
            m["title"] = o.get("aiTitle") or o.get("summary") or m["title"]
        msg = o.get("message") if isinstance(o.get("message"), dict) else {}
        if t == "user" and "subagents" not in f:
            c = msg.get("content")
            txt = c if isinstance(c, str) else " ".join(
                b.get("text", "") for b in c or [] if isinstance(b, dict) and b.get("type") == "text")
            if txt and not txt.startswith("<") and m["first"] is None:
                m["first"] = txt.strip()
            if txt and not txt.startswith("<"):
                S[sid]["user_turns"] += 1
            if isinstance(c, list):
                for b in c:
                    if isinstance(b, dict) and b.get("type") == "tool_result" and "denied" in str(b.get("content", ""))[:300]:
                        S[sid]["denials"] += 1
        u = msg.get("usage")
        if t == "assistant" and u:
            S[sid]["turns"] += 1
            for k in ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens", "output_tokens"):
                S[sid][k] += u.get(k) or 0
            for b in msg.get("content") or []:
                if isinstance(b, dict) and b.get("type") == "tool_use":
                    if b.get("name") == "Agent":
                        agents[b["input"].get("subagent_type", "general")] += 1
                        S[sid]["agents"] += 1
                    if b.get("name") == "Skill":
                        skills[b["input"].get("skill", "?")] += 1

tot = lambda c: c["input_tokens"] + c["cache_creation_input_tokens"] + c["cache_read_input_tokens"] + c["output_tokens"]
grand = sum(tot(c) for c in S.values()) or 1
rows = sorted(S.items(), key=lambda kv: -tot(kv[1]))
print(f"# Sessions in the last {a.days} days: {len(rows)}, total tokens {grand:,}")
print(f"Top 3 share: {sum(tot(c) for _, c in rows[:3]) / grand:.1%}")
print("\n| share | tokens | cache-read % | turns | user turns | denials | agents | first prompt words | title |")
print("|---|---|---|---|---|---|---|---|---|")
for sid, c in rows[: a.top]:
    m = meta[sid]
    words = len(re.findall(r"\w+", m["first"] or ""))
    cr = c["cache_read_input_tokens"] / (tot(c) or 1)
    title = (m["title"] or (m["first"] or "")[:50]).replace("|", "/")
    print(f"| {tot(c) / grand:.1%} | {tot(c):,} | {cr:.0%} | {c['turns']} | {c['user_turns']} | {c['denials']} | {c['agents']} | {words} | {title} [{sid[:8]}] |")
vague = [sid for sid, c in rows if len(re.findall(r"\w+", meta[sid]["first"] or "")) < 12 and tot(c) > grand * 0.02]
print(f"\nSessions over 2% of tokens whose first prompt was under 12 words: {len(vague)}")
if a.tools:
    print("\n## Agent spawns\n" + "\n".join(f"- {k}: {v}" for k, v in agents.most_common()))
    print("\n## Skill calls\n" + "\n".join(f"- {k}: {v}" for k, v in skills.most_common()))
