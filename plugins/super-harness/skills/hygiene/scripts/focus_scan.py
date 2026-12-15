#!/usr/bin/env python3
"""Focus audit over each build's STATUS.md and open PRs. Read only.

Usage: focus_scan.py [--operator NAME] [--stale-days 14] [repo ...]
With no repos, scans every git repo under ~/dev that has a STATUS.md on origin/main.
Per repo: locked goal present, WIP tables (one list or scattered), WIP rows, Active rows
(cap 15), rows waiting on the operator, rows older than --stale-days, open PRs and how
many are older than 7 days or wait on a "go".
"""
import argparse, datetime, glob, json, os, re, subprocess

ap = argparse.ArgumentParser()
ap.add_argument("--operator", default=os.environ.get("HYGIENE_OPERATOR", ""))
ap.add_argument("--stale-days", type=int, default=14)
ap.add_argument("repos", nargs="*")
a = ap.parse_args()
today = datetime.date.today()


def sh(cmd, cwd):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else ""


def added(cell):
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", cell) or re.search(r"\b(\d{2})-(\d{2})\b", cell)
    if not m:
        return None
    g = [int(x) for x in m.groups()]
    y, mo, d = (g if len(g) == 3 else [today.year, g[0], g[1]])
    try:
        dt = datetime.date(y, mo, d)
    except ValueError:
        return None
    return dt if dt <= today else dt.replace(year=y - 1)


repos = a.repos or [os.path.dirname(p) for p in glob.glob(os.path.expanduser("~/dev/*/.git"))]
print("repo | goal | wip tables | rows | active | on operator | stale | PRs | PRs >7d | PRs on a go")
for repo in sorted(repos):
    sh(["git", "fetch", "-q", "origin"], repo)
    st = sh(["git", "show", "origin/main:STATUS.md"], repo)
    if not st:
        continue
    lines = st.split("\n")
    goal = "yes" if re.search(r"^## Locked goal", st, re.M) else "NO"
    tables, rows, active, mine, stale, section, in_wip = 0, 0, 0, 0, 0, "", False
    for i, l in enumerate(lines):
        if l.startswith("#"):
            section = l
        hdr = l.startswith("| Item") or l.startswith("| WIP item")
        if hdr and ("WIP" in section or l.startswith("| WIP item") or "Active" in section or "Parked" in section):
            tables, in_wip = tables + 1, True
            continue
        if in_wip and not l.startswith("|"):
            in_wip = False
        if in_wip and not l.startswith("|---"):
            rows += 1
            active += "Active" in section
            cells = [c.strip() for c in l.strip("|").split("|")]
            if a.operator and len(cells) > 1 and a.operator.lower() in cells[1].lower():
                mine += 1
            d = added(cells[-1]) if cells else None
            if d and (today - d).days > a.stale_days:
                stale += 1
    prs = sh(["gh", "pr", "list", "--state", "open", "--limit", "200", "--json", "title,createdAt"], repo)
    prs = json.loads(prs) if prs else []
    old = sum(1 for p in prs if (today - datetime.date.fromisoformat(p["createdAt"][:10])).days > 7)
    go = sum(1 for p in prs if re.search(r"\bgo\b", p["title"], re.I))
    print(f"{os.path.basename(repo)} | {goal} | {tables} | {rows} | {active} | {mine if a.operator else '-'} | {stale} | {len(prs)} | {old} | {go}")
