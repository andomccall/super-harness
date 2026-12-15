#!/usr/bin/env python3
"""Lint skills, agents and memory. Read only.

Usage: kit_scan.py [plugin root ...]
Skills and agents: lines (flag over 100), frontmatter name/description present,
paths they mention that don't exist. Memory: index orphans both ways, missing
frontmatter, files over 40 lines.
"""
import glob, os, re, sys

H = os.path.expanduser("~")
SK = [f"{H}/.claude/skills/*/SKILL.md", f"{H}/dev/*/.claude/skills/*/SKILL.md",
      f"{H}/.claude/plugins/marketplaces/super-harness/plugins/*/skills/*/SKILL.md"]
AG = [f"{H}/.claude/agents/*.md", f"{H}/dev/*/.claude/agents/*.md",
      f"{H}/.claude/plugins/marketplaces/super-harness/plugins/*/agents/*.md"]
# Extra roots (a plugin checkout, e.g. the super-harness repo's plugins/super-harness)
for root in sys.argv[1:]:
    root = os.path.abspath(os.path.expanduser(root))
    SK.append(f"{root}/skills/*/SKILL.md")
    AG.append(f"{root}/agents/*.md")
PATH = re.compile(r"(~/[\w./-]+|/Users/[\w./-]+)")

def extends(txt, p):
    """True when p, run on past spaces to its closing quote or line end, is a real path."""
    for m in re.finditer(re.escape(p), txt):
        tail = re.match(r"[^`'\"\n)]*", txt[m.end():]).group(0)
        words = tail.split(" ")
        for k in range(len(words), 0, -1):
            cand = os.path.expanduser((p + " ".join(words[:k])).rstrip(".,"))
            if " " in cand and os.path.exists(cand):
                return True
    return False


def front(txt):
    m = re.match(r"---\n(.*?)\n---", txt, re.S)
    return m.group(1) if m else ""

LAPTOP = os.path.exists(os.path.join(H, ".claude/rules/machines.local.md"))  # the hub keeps the machine map
MINI_KEYS = ("on the mini", "on each mini", "on the minis")


def other_machine(txt, p):
    """True when every place p appears is labeled for a machine this isn't.

    The label is read from the line itself, the first line of its paragraph and the
    nearest heading above: "On the mini" when this is the laptop, "laptop only" on a mini.
    """
    keys = MINI_KEYS if LAPTOP else ("laptop only",)
    lines = txt.split("\n")
    hits = [n for n, l in enumerate(lines) if p in l]
    if not hits:
        return False
    for n in hits:
        ctx = [lines[n]]
        k = n
        while k > 0 and lines[k - 1].strip():
            k -= 1
        ctx.append(lines[k])
        for h in range(n, -1, -1):
            if lines[h].startswith("#"):
                ctx.append(lines[h])
                break
        if not any(key in c.lower() for c in ctx for key in keys):
            return False
    return True


def lint(pats, kind):
    print(f"\n## {kind}\n\n| file | lines | frontmatter gaps | dead paths |\n|---|---|---|---|")
    for pat in pats:
        for f in sorted(glob.glob(pat)):
            if os.path.basename(f).startswith("_"):
                continue
            t = open(f, errors="ignore").read()
            n = t.count("\n")
            fm = front(t)
            gaps = [k for k in ("name:", "description:") if k not in fm]
            dead = []
            for p in set(PATH.findall(t)):
                p2 = os.path.expanduser(p.rstrip(".,)`'\""))
                if not os.path.exists(p2) and extends(t, p):
                    continue  # a path with a space in it (~/dev/State Mint/...)
                if "<" in p2 or "*" in p2 or "$" in p2 or "YYYY" in p2 or ".hygiene" in p2 or "sh-inbox" in p2:
                    continue
                if p2.endswith(("-", "_")) and os.path.isdir(os.path.dirname(p2)):
                    continue  # a file name prefix a skill writes to (observation-<date>.md)
                if other_machine(t, p):
                    dead.append(p.replace(H, "~") + " (other machine)")
                    continue
                if not os.path.exists(p2):
                    dead.append(p.replace(H, "~"))
            flag = f"**{n}**" if n > 100 else str(n)
            if n > 100 or gaps or dead:
                print(f"| {f.replace(H, '~')} | {flag} | {', '.join(gaps) or '-'} | {', '.join(sorted(dead)[:4]) or '-'} |")

lint(SK, "Skills (only rows with a finding)")
lint(AG, "Agents (only rows with a finding)")

print("\n## Memory\n\n| project | files | not in index | index to missing | no frontmatter | over 40 lines |\n|---|---|---|---|---|---|")
for d in sorted(glob.glob(f"{H}/.claude/projects/*/memory")):
    files = {os.path.basename(f) for f in glob.glob(f"{d}/*.md")} - {"MEMORY.md"}
    idx = open(f"{d}/MEMORY.md", errors="ignore").read() if os.path.exists(f"{d}/MEMORY.md") else ""
    linked = set(re.findall(r"\]\(([^)]+\.md)\)", idx))
    txt = {f: open(f"{d}/{f}", errors="ignore").read() for f in files}
    nofm = [f for f in files if not txt[f].startswith("---")]
    big = [f for f in files if txt[f].count("\n") > 40]
    proj = d.split("/projects/")[1].split("/")[0]
    print(f"| {proj} | {len(files)} | {len(files - linked)} | {len(linked - files)} | {len(nofm)} | {len(big)} |")
