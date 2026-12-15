#!/usr/bin/env python3
"""Write ~/.hygiene/progress.json, which the Hygiene panel reads.

progress.py start [modules...]      all nine when none given; every module queued
progress.py begin <module>          that module running
progress.py end <module> [--found N] [--fixed TEXT] [--open N]
progress.py done [--decisions FILE] one decision per line
"""
import argparse, datetime, json, os

PATH = os.path.expanduser("~/.hygiene/progress.json")
CHECKS = {
    "space": "disk hogs, caches, worktrees, scratch DBs, VM disks, dumps",
    "runs": "auto runs, one-shots still loaded, leftovers, builds that shouldn't run",
    "files": "repo root clutter, house style, oversize and stale docs",
    "memory": "index drift, duplicates, stale or misfiled memories",
    "agents": "role map, generalists, overlap, writer and checker lines",
    "skills": "length, one job, use, dead paths",
    "crm": "unused features, client asks not reconciled",
    "prompts": "sessions with no goal, token burn, loops",
    "focus": "locked goals, intake, operator queue, WIP, session sprawl",
}


def load():
    try:
        return json.load(open(PATH))
    except (OSError, ValueError):
        return {"status": "idle", "modules": [], "decisions": []}


def save(d):
    os.makedirs(os.path.dirname(PATH), exist_ok=True)
    d["updated"] = datetime.datetime.now().astimezone().isoformat(timespec="seconds")
    tmp = PATH + ".tmp"
    json.dump(d, open(tmp, "w"), indent=1)
    os.replace(tmp, PATH)


ap = argparse.ArgumentParser()
ap.add_argument("cmd", choices=["start", "begin", "end", "done"])
ap.add_argument("names", nargs="*")
ap.add_argument("--found", default="")
ap.add_argument("--fixed", default="")
ap.add_argument("--open", default="")
ap.add_argument("--decisions", default="")
a = ap.parse_args()

if a.cmd == "start":
    mods = a.names or list(CHECKS)
    d = {"status": "running", "started": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
         "modules": [{"module": m, "checks": CHECKS.get(m, ""), "status": "queued",
                      "found": "", "fixed": "", "open": ""} for m in mods],
         "decisions": []}
else:
    d = load()
    for m in d["modules"]:
        if a.names and m["module"] == a.names[0]:
            if a.cmd == "begin":
                m["status"] = "running"
            elif a.cmd == "end":
                m.update(status="done", found=a.found, fixed=a.fixed, open=a.open)
    if a.cmd == "done":
        d["status"] = "done"
        if a.decisions:
            d["decisions"] = [l.strip() for l in open(a.decisions) if l.strip()]
save(d)
print(PATH)
