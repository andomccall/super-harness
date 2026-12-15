#!/usr/bin/env python3
"""Inventory of auto runs on this Mac. Read only.

Prints every user LaunchAgent with its command, RunAtLoad/KeepAlive/schedule, last
exit code, log size and age, and flags one-shots still loaded (a date or "once" in the
name, script or first comment lines) and scripts that touch production.
"""
import glob, os, plistlib, re, subprocess, time

loaded = {}
for line in subprocess.run(["launchctl", "list"], capture_output=True, text=True).stdout.splitlines()[1:]:
    pid, code, label = (line.split("\t") + ["", "", ""])[:3]
    loaded[label] = (pid, code)

def age(p):
    try:
        return f"{(time.time() - os.path.getmtime(p)) / 86400:.0f}d"
    except OSError:
        return "-"

def size(p):
    try:
        return f"{os.path.getsize(p) / 1e6:.0f}M"
    except OSError:
        return "-"

PROD = re.compile(r"supabase db push|--linked|db\.[a-z]{20}\.supabase\.co|DATABASE_URL|import-runs|true-?up|production", re.I)
ONCE = re.compile(r"one-?shot|run once|\b(19|20)\d\d-\d\d-\d\d\b|\b\d{4}\b(?=\D*$)", re.I)
print("| label | loaded (pid, last exit) | runs | command | log size, age | flags |")
print("|---|---|---|---|---|---|")
for f in sorted(glob.glob(os.path.expanduser("~/Library/LaunchAgents/*.plist"))):
    try:
        p = plistlib.load(open(f, "rb"))
    except Exception as e:
        print(f"| {os.path.basename(f)} | unreadable: {e} | | | | |")
        continue
    label = p.get("Label", os.path.basename(f))
    if label.startswith(("com.google.", "com.apple.")):
        continue
    args = p.get("ProgramArguments") or [p.get("Program", "")]
    runs = ", ".join(k for k in ("RunAtLoad", "KeepAlive") if p.get(k)) or "-"
    if p.get("StartCalendarInterval"):
        runs += f", calendar {p['StartCalendarInterval']}"
    if p.get("StartInterval"):
        runs += f", every {p['StartInterval']}s"
    log = p.get("StandardOutPath") or p.get("StandardErrorPath") or ""
    script = next((x for x in args if x.endswith(".sh") or x.endswith(".py")), "")
    body = ""
    if script and os.path.exists(os.path.expanduser(script)):
        body = open(os.path.expanduser(script), errors="ignore").read()
    flags = []
    if ONCE.search(label) or re.search(r"one-?shot|run once", body[:600], re.I):
        flags.append("ONE-SHOT STILL LOADED" if label in loaded else "one-shot, unloaded")
    if PROD.search(body):
        flags.append("touches production")
    st = loaded.get(label)
    if st and st[1] not in ("0", "-"):
        flags.append(f"last exit {st[1]}")
    cmd = " ".join(os.path.basename(x) if "/" in x else x for x in args)[:70]
    print(f"| {label} | {st if st else 'no'} | {runs} | {cmd} | {size(log)}, {age(log)} | {'; '.join(flags) or '-'} |")

for name, cmd in (("crontab", ["crontab", "-l"]), ("tmux", ["tmux", "ls"])):
    try:
        r = subprocess.run(cmd, capture_output=True, text=True)
        out = (r.stdout or r.stderr).strip() or "none"
    except FileNotFoundError:
        out = "not installed"
    print(f"\n{name}: {out}")
