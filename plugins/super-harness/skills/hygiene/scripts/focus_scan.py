#!/usr/bin/env python3
"""Focus audit over each build's STATUS.md and open PRs. Read only.

Usage: focus_scan.py [--operator NAME] [--alias repo=alias ...] [--stale-days 14] [repo ...]
With no repos, scans every git repo under ~/dev. Every repo gets a row, by alias: a repo
with no alias prints as build-N, and the key goes to stderr only (Rule 6: repo names never
reach the log). Columns match modules/focus.md § 2:
fetched, goal (yes / NO / NO STATUS), goal dated, wip tables, rows, active,
operator/active, stale rows, PRs, PRs >7d, gated PRs >2d.
STATUS shape it reads: `## Locked goals`, then `### Active` and `### Parked` tables
with columns item | who | unblocks | added.
"""
import argparse, datetime, glob, hashlib, json, os, re, subprocess, sys

ap = argparse.ArgumentParser()
ap.add_argument("--operator", default=os.environ.get("HYGIENE_OPERATOR", ""))
ap.add_argument("--alias", action="append", default=[])
ap.add_argument("--stale-days", type=int, default=14)
ap.add_argument("repos", nargs="*")
a = ap.parse_args()
today = datetime.date.today()
alias = dict(x.split("=", 1) for x in a.alias)


def sh(cmd, cwd):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    return r.returncode == 0, r.stdout


def added(cell):
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", cell) or re.search(r"\b(\d{2})-(\d{2})\b", cell)
    if not m:
        return None
    g = [int(x) for x in m.groups()]
    y, mo, d = g if len(g) == 3 else [today.year, g[0], g[1]]
    try:
        dt = datetime.date(y, mo, d)
        return dt if dt <= today else dt.replace(year=y - 1)
    except ValueError:
        return None


def age(iso):
    return (today - datetime.date.fromisoformat(iso[:10])).days


repos = a.repos or sorted(os.path.dirname(p) for p in glob.glob(os.path.expanduser("~/dev/*/.git")))
print("build | fetched | goal | goal dated | wip tables | rows | active | operator/active | stale | PRs | PRs >7d | gated >2d")
for repo in repos:
    base = os.path.basename(repo)
    if base in alias:
        name = alias[base]
    else:
        name = "build-" + hashlib.sha1(base.encode()).hexdigest()[:4]
        print(f"key: {name} = {base}", file=sys.stderr)
    fetched = "ok" if sh(["git", "fetch", "-q", "origin"], repo)[0] else "FAILED"
    ok, head = sh(["git", "symbolic-ref", "--short", "refs/remotes/origin/HEAD"], repo)
    branch = head.strip() if ok and head.strip() else "origin/main"
    ok, st = sh(["git", "show", f"{branch}:STATUS.md"], repo)
    if not ok:
        print(f"{name} | {fetched} | NO STATUS | - | 0 | 0 | 0 | - | 0 | - | - | -")
        continue
    lines = st.split("\n")
    goal, dated, in_goal = "NO", "no", False
    tables = rows = active = mine = stale = 0
    section, in_wip = "", False
    for l in lines:
        if l.startswith("#"):
            section = l
            in_goal = bool(re.match(r"^#+ Locked goals?", l))
            goal = "yes" if in_goal or goal == "yes" else goal
        if in_goal and re.search(r"\d{4}-\d{2}-\d{2}", l) and not (a.operator and f"({a.operator}" in l) and not l.startswith("#"):
            dated = "yes"
        if re.match(r"\|\s*(WIP )?item\b", l, re.I):
            if "WIP" in section or "Active" in section or "Parked" in section or re.match(r"\|\s*WIP item", l, re.I):
                tables, in_wip = tables + 1, True
            continue
        if in_wip and not l.startswith("|"):
            in_wip = False
        if in_wip and not l.startswith("|---"):
            rows += 1
            cells = [c.strip() for c in l.strip("|").split("|")]
            if "Active" in section:
                active += 1
                if a.operator and len(cells) > 1 and a.operator.lower() in cells[1].lower():
                    mine += 1
            d = added(cells[-1]) if cells else None
            if d and (today - d).days > a.stale_days:
                stale += 1
    ok, out = sh(["gh", "pr", "list", "--state", "open", "--limit", "200", "--json", "title,createdAt,labels"], repo)
    prs = json.loads(out) if ok and out else None
    if prs is None:
        p_all = p_old = gated = "-"
    else:
        p_all = len(prs)
        p_old = sum(1 for p in prs if age(p["createdAt"]) > 7)
        gated = sum(1 for p in prs if age(p["createdAt"]) > 2 and (
            re.search(r"needs?\b.*\bgo\b", p["title"], re.I)
            or any(lb.get("name") == "needs-go" for lb in p.get("labels", []))))
    op = f"{mine}/{active}" if a.operator else "-"
    print(f"{name} | {fetched} | {goal} | {dated} | {tables} | {rows} | {active} | {op} | {stale} | {p_all} | {p_old} | {gated}")
