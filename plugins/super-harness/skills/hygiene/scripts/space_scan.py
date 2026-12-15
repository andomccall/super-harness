#!/usr/bin/env python3
"""Where the space hides on this Mac. Read only: prints sizes and the safe call.

Checks the places from modules/space.md: VM disks, big logs, scratch databases,
worktrees, package caches, Chrome model copies, simulators, dumps, temp.
"""
import glob, os, shutil, subprocess

H = os.path.expanduser("~")

def du(p):
    r = subprocess.run(["du", "-sk", p], capture_output=True, text=True)
    try:
        return int(r.stdout.split()[0]) * 1024
    except (IndexError, ValueError):
        return 0

def gb(n):
    return f"{n / 1e9:.1f}G"

free = shutil.disk_usage("/System/Volumes/Data" if os.path.exists("/System/Volumes/Data") else "/").free
print(f"Free: {gb(free)}\n\n| place | size | call |\n|---|---|---|")
rows = []
for p in glob.glob(f"{H}/.colima/_lima/_disks") + glob.glob(f"{H}/.docker/desktop/vms"):
    rows.append((p, du(p), "VM disk: `colima ssh -- sudo fstrim -av` returns empty blocks"))
for p in glob.glob(f"{H}/dev/*/server.log") + glob.glob(f"{H}/dev/*/*.log") + glob.glob(f"{H}/dev/*-data/**/*.log", recursive=True):
    s = os.path.getsize(p)
    if s > 100e6:
        rows.append((p, s, "big log: truncate in place (`: > file`), then find what spams it"))
for p in ["Library/Caches/CocoaPods", "Library/Caches/Homebrew", "Library/Caches/ReactNative",
          "Library/Caches/node-gyp", "Library/Caches/pip", ".npm", "Library/Caches/Yarn", ".cache"]:
    if os.path.exists(f"{H}/{p}"):
        rows.append((f"~/{p}", du(f"{H}/{p}"), "cache: safe, rebuilds"))
for p in glob.glob(f"{H}/*/OptGuideOnDeviceModel") + glob.glob(f"{H}/Library/Application Support/Google/Chrome/OptGuideOnDeviceModel"):
    rows.append((p, du(p), "Chrome on-device model: safe, re-downloads"))
sim = f"{H}/Library/Developer/CoreSimulator/Devices"
if os.path.exists(sim):
    rows.append((sim, du(sim), "simulators: delete never-booted; erase used ones on his yes"))
dd = f"{H}/Library/Developer/Xcode/DerivedData"
if os.path.exists(dd):
    rows.append((dd, du(dd), "Xcode build cache: safe"))
for repo in glob.glob(f"{H}/dev/*/.claude/worktrees"):
    rows.append((repo, du(repo), "worktrees: remove clean + on remote + idle 2d + unlocked (see host-sweep.sh)"))
for b in glob.glob(f"{H}/dev/*-data/backups"):
    n = len(os.listdir(b))
    rows.append((b, du(b), f"{n} dumps: keep newest passing SHA256SUMS, rest on his yes"))
for t in glob.glob("/private/tmp/claude-*"):
    rows.append((t, du(t), "session scratch: list; old session dirs are safe"))
for p, s, call in sorted(rows, key=lambda r: -r[1]):
    if s > 50e6:
        print(f"| {p.replace(H, '~')} | {gb(s)} | {call} |")

pg = shutil.which("psql") or next(iter(glob.glob(f"{H}/Applications/Postgres.app/Contents/Versions/*/bin/psql")), None)
if pg:
    q = ("select datname, pg_database_size(datname), (select count(*) from pg_stat_activity a where a.datname=d.datname) "
         "from pg_database d where datname ~ '^(verify_|scratch_)|_probe$'")
    r = subprocess.run([pg, "-h", "127.0.0.1", "-U", "postgres", "-d", "postgres", "-AtF", "|", "-c", q], capture_output=True, text=True)
    print("\nScratch databases (name|bytes|open connections):", r.stdout.strip() or r.stderr.strip()[:120] or "none")
