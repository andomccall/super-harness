# Client mini: the build machine a client owns

Serves: both lines in `objective.md`: every build step after SH1 mh2.4 runs on a machine whose
every login is the client's, always on, reachable from anywhere, so a build never waits on the
operator's laptop and the handover is the machine itself.
Runs in: any mode with SH1, once per client, after the SH1 mh1.4 STOP and before SH1 mh3.1; again
whenever the operator's setup changes (a new snapshot) or the machine is replaced. Entry: the
client's Mac mini, at the client's site with a screen for the first hour, and `business-setup.md`
(SU8: the client's accounts).
Agent: the operator's main session, over ssh from the laptop · checkers `critic` (reads `check.sh` output, every row PASS, and the account owners in `run.md`)
Skills: none · tools: the mini kit, `mini/` at the root of the [super-harness repo](https://github.com/andomccall/super-harness/tree/main/mini), kept outside the plugin so the plugin ships no machine setup scripts; clone the repo on the laptop and run them from there (`snapshot.sh`, `connect.sh`, `bootstrap.sh`, `check.sh`, `Brewfile`)
STOP: none; gates: buying the mini, the battery backup and the Apple Developer membership (client's
money); every sign-in (the client's own click, in their own browser profile). The agent never types
a password, an Apple ID, a code or a key, and never reads the App Store Connect key file.

## Input
- `business-setup.md` (SU8): the client's company email, GitHub account or org, Vercel team,
  Supabase org and, for an iOS build, Apple Developer team
- the operator's laptop with this plugin and a snapshot (`snapshot.sh`)

## Do
- mini0 Decide at stage 0 and write in `run.md`, each with its owner:
  - mini0a Hardware: Apple silicon, 16 GB memory, 512 GB disk at least for an iOS build (Xcode
    and simulators take 40 GB; a 256 GB mini fills up), wired network, a battery backup. The
    client buys it.
    An Intel mini works: Homebrew no longer installs there, so `bootstrap.sh` puts the tools in
    `~/.local` from official x86_64 builds. macOS support for Intel is ending, so Apple silicon
    stays the default.
  - mini0b Tailscale: the client's own tailnet, signed in with the company account (Google or
    Microsoft, whichever runs their email), and the machine shared into the operator's tailnet
    (§ Tailscale: who owns the mini, who reaches it). Trap: signing in with a personal or the
    operator's account puts the machine in the wrong owner's network.
  - mini0c The macOS account: admin, short name `<slug>`, full name the company's (it's what
    the login screen shows), password in the client's password manager. The machine takes one
    name from it, `<slug>-mini`, used everywhere (§ One name per mini). Apple ID at setup: skip it (it ties the machine to a person). FileVault on: after a
    long power cut someone signs in once at the screen or over Screen Sharing.
  - mini0d The Claude account the mini's sessions run on (the operator's plan, or the client's
    when they pay for it) and who pays for it.
  - mini0e iOS or not: an iOS build needs the client's Apple Developer membership (99 USD a
    year; an organization needs a D-U-N-S number, which takes up to two weeks, so start it here)
    and the operator added in App Store Connect as Admin or App Manager.
  - mini0f Spend: every meter this machine adds goes in the spend inventory with its cap (rule
    "name the meter"): Apple Developer, the Claude plan, Vercel and Supabase plans, Tailscale.
- mini1 At the mini, the client (about 20 minutes):
  - mini1a Setup assistant per mini0c. Setup names the computer after the full name ("Owner's
    Mac mini"); the admin block (mini3) renames it to `<slug>-mini`. System Settings > General > Sharing: Remote Login on
    (only this user), Screen Sharing on.
  - mini1b Install Tailscale from tailscale.com/download (the standalone app), sign in per
    mini0b; in the admin console, disable key expiry for this machine and share it to the
    operator (ts2).
  - mini1c Paste the operator's access line (`connect.sh key <alias>` prints it). It prints
    `MINI READY`.
- mini2 From the laptop: `connect.sh host <alias> <tailscale-ip> <user>` writes the ssh alias
  (Tailscale address, user, key) into `~/.ssh/config`. In the operator's Claude app, add an SSH
  connection with that alias as its host (no URL or password is typed: the alias carries them)
  and save a preset on it whose default folder is the repo on the mini; retire any local preset
  for this client on the laptop. Then write
  `client.env` (CLIENT_SLUG, GIT_NAME, GIT_EMAIL, GH_USER, REPO, IOS; no secrets) and run
  `connect.sh push <alias> client.env`. Add `--strip-names` to leave out snapshot files that name
  another client. Bootstrap runs every phase it can and prints the rest.
- mini3 The admin block: the client (or the operator over Screen Sharing, with the client typing
  the password) runs `bash ~/mini-kit/admin-block.sh` once. It installs Homebrew, sets power
  (never sleep, restart after a power cut, wake on network), Remote Login and Screen Sharing,
  turns off automatic macOS installs (security fixes stay on), and selects Xcode, accepts its
  license, runs its first launch and downloads the iOS simulator when Xcode is there. Then
  `connect.sh push` again.
- mini4 Logins at the mini, as the client, in a Chrome profile that's the client's (trap: a
  browser signed in as the operator links the wrong account):
  - mini4a `gh auth login --hostname github.com --git-protocol ssh --web --insecure-storage`.
    The file token works over ssh; the keychain opens only in the GUI session.
  - mini4b `supabase login`, then the client saves the token to `~/.supabase-token` (mode 600)
    for ssh sessions.
  - mini4c `vercel login`.
  - mini4d The Claude app (Code tab) and `claude` in Terminal, per mini0d; Remote Control on.
  - mini4e Claude in Chrome in the client's Chrome profile, for verification in a real browser.
  Then `connect.sh push` again: the ssh phase adds the mini's own key to the client's GitHub, and
  the repo phase clones the repo and pulls its env from Vercel (`vercel env pull`), so no secret
  file travels from the laptop.
- mini4f The screen, at the mini: System Settings > Wallpaper, a still picture and Show as screen
  saver off (the kit turns the screen saver off; `check.sh` fails on a moving wallpaper).
  Then the build loop: once Claude is signed in, `tmux attach -t build` shows the worker on the
  queue, and `~/ops/build-loop/progress.log` gets a line each tick.
- mini5 Xcode (iOS only): the client signs the App Store in with the Apple ID on their developer
  team, gets Xcode, opens it once, signs in under Xcode > Settings > Accounts; then mini3 again.
- mini6 TestFlight (iOS only): the client makes a Team key in App Store Connect > Users and
  Access > Integrations > App Store Connect API, role Admin (it lets Xcode manage signing in the
  cloud, so no certificate lives in a keychain), downloads `AuthKey_<id>.p8` once and drops it at
  the mini into `~/.appstoreconnect/private_keys/`; they type the Key ID, Issuer ID and Team ID
  into `~/.appstoreconnect/asc.env`. Builds archive and upload with
  `xcodebuild -allowProvisioningUpdates -authenticationKeyPath ... -authenticationKeyID ...
  -authenticationKeyIssuerID ...` and an export options file with `destination` upload. Prove it
  with one build to internal testers before the first external tester.
- mini7 `connect.sh check <alias>`: every row PASS, the heartbeat JSON fresh. Record the date,
  the snapshot's `taken-at` and the alias in `run.md`.

## Reaching a mini from the laptop
Every session on a mini starts from the operator's laptop, over Tailscale and ssh. The same
steps hold for a client's mini and for the operator's own (below).
- ra1 One ssh alias per mini, `<slug>-mini`, in the laptop's `~/.ssh/config`, written by
  `connect.sh host`: the Tailscale address, the mini's macOS user, the key. The map of alias,
  user and owner for every mini lives on the laptop only, in `~/.claude/rules/machines.local.md`;
  `snapshot.sh` never copies a `*.local.md`, so no mini learns about another.
- ra2 Check the mini is online before starting a session on it. Claude Duet on the laptop shows
  which of the operator's devices are online for a remote Claude Code session; the tailnet shows
  the same with `tailscale status` (with the standalone app and no CLI on the path, run
  `/Applications/Tailscale.app/Contents/MacOS/Tailscale status`). Then
  `ssh <alias> 'scutil --get LocalHostName'` proves the login. Offline after a power cut: the mini
  restarts on its own (mini3), but FileVault waits for a sign-in at the screen or over Screen
  Sharing.
- ra3 Start the session from the Claude app's SSH connection on the alias, with the preset whose
  default folder is the repo on the mini (mini2). One machine runs a build's sessions; retire the
  laptop's local preset for it.
- ra4 Before any commit or push from a mini session: `scutil --get LocalHostName` and
  `git config user.email`, so the work lands as that machine's owner.
- ra5 Every step handed to the operator to run names its terminal first: `LTT` for the laptop,
  `<CLIENT>-MMT` for a client's mini, `<NAME>-MMT` for the operator's own.

## One name per mini
Know the login and you know every name. With the login short name `<slug>`:

| Where | Name |
|---|---|
| macOS login (short name) | `<slug>` |
| Computer Name (Screen Sharing's list, Finder) | `<slug>-mini` |
| Local Hostname (`<slug>-mini.local` on the same network) | `<slug>-mini` |
| HostName (the shell prompt) | `<slug>-mini` |
| Tailscale machine name | `<slug>-mini` |
| ssh alias on the laptop | `<slug>-mini` |
| Terminal label in handed steps | `<SLUG>-MMT` |

- nm1 Pick the slug before setup: short, lowercase, no spaces, the client's (or the operator's
  own mini's) name. An existing login keeps its short name; renaming a macOS account moves its
  home folder and breaks the repo, tokens and build loop on it. When the slug can't be the login,
  set `MINI_NAME` in `client.env` and every row below follows it.
- nm2 The admin block (mini3) sets Computer Name, Local Hostname and HostName with `scutil`;
  `check.sh` fails `one name` until all three match.
- nm3 Tailscale: rename the machine before signing in and it takes the name; signed in already,
  rename it in the admin console (Machines, the machine, Edit machine name). `check.sh` fails
  `tailscale name` until it matches.
- nm4 Screen Sharing from the laptop: `connect.sh screen <alias>` opens it on the alias's
  Tailscale address as the login; the password it asks for is that login's Mac password.

## Tailscale: who owns the mini, who reaches it
Tailscale is one of the client's logins, like GitHub or Vercel: one machine per owner, so
nothing moves at handover.
- ts1 Ownership: a client's mini joins the client's own Tailscale account (their own tailnet;
  sharing works on every plan, the free one included), signed in by the client in Tailscale's
  own flow. The client is its Owner. The operator's own mini stays on the operator's tailnet.
- ts2 The operator's access: the client shares that one machine into the operator's tailnet.
  In the client's admin console: Machines, the machine's menu, **Share**. On **Share by email**
  the client adds the operator's email and selects **Share**; or on **Copy invite link**,
  **Copy share link**, sent by hand (it works like a password; unused links expire after 30
  days). The operator accepts with the operator's own Tailscale account, as Owner or Admin of
  that tailnet, and the mini shows up beside the operator's own machines. A share reaches that
  one machine and nothing else, and a shared machine takes incoming connections but can't
  start one, so the mini can't reach the operator's laptop.
- ts3 The client's own remote access: never add the client as a user on the operator's
  tailnet. A member reaches machines as the tailnet's access policy allows, and a policy that
  lets every user reach every device would hand them the operator's laptop and the operator's
  own mini (whether a new tailnet's default policy allows all is not confirmed against
  Tailscale's docs; don't rely on it). On the client's own tailnet they already reach the mini.
  If the mini is still on the operator's tailnet (ts4), the operator shares that one machine to
  the client the same way as ts2, and the client accepts with their own Tailscale account. Then
  Screen Sharing on the mini (System Settings, General, Sharing, Screen Sharing, mini1a) and the
  client connects with `vnc://<slug>-mini` (or its Tailscale address) as their own macOS user;
  the operator uses `connect.sh screen <alias>` (nm4).
- ts4 A mini that started on the operator's tailnet moves to the client's before handover, as a
  step the client signs in for, never one Claude does: the client makes their own Tailscale
  account if they have none, then at the mini signs the Tailscale app out and back in with that
  account (the app's menu wording for this isn't confirmed against Tailscale's docs; follow the
  app). They disable key expiry, rename the machine `<slug>-mini` (nm3) and share it back to the
  operator (ts2). The operator removes the old entry from the operator's Machines page, then
  updates the alias's `HostName` in `~/.ssh/config` to the new Tailscale address and runs
  `connect.sh check <alias>`.
- ts5 Removing a share: Machines, the machine, **Share**, the share's menu, **Revoke invite**;
  it also ends a share already accepted. A new one needs a new invite.

## The operator's own mini
The operator's own builds get a mini too, with the same kit: one machine per owner, so the
laptop never holds a client's login and a client's mini never holds the operator's.
- om1 Tailscale: the operator's own tailnet, signed in with the operator's account. Nothing is
  shared, since the laptop is in the same tailnet, and it's never shared to a client (ts3).
- om2 Every login on it is the operator's: `client.env` carries the operator's GIT_NAME,
  GIT_EMAIL and GH_USER, and mini4 runs with the operator signing in. No client's repo or login
  ever goes on it.
- om3 mini1 to mini7 run as written, with the operator in the client's seat. `connect.sh check`
  passes the same way.
- om4 Moving a build there from the laptop: clone it on the mini (the repo phase), pull its env
  from Vercel, switch the build's preset to the mini's SSH connection, and from then on run its
  sessions there.

## Output
- the mini, passing `check.sh`; its alias, Tailscale name and account owners in `run.md`;
  `~/mini-health/heartbeat.json` refreshed every 15 minutes

## Exit
- `check.sh` prints READY (with `--ios` for an iOS build)
- every login on the mini is the client's (`check.sh --gh-user --git-email`), and none of the
  operator's
- `run.md` names, for each account on the mini, its owner and where its cap is set
- no password, key, token or Apple ID was typed or read by the agent
- the mini is on the client's own tailnet (ts1), shared to the operator (ts2); `run.md` names
  the tailnet's owner. A mini still on the operator's tailnet owes ts4 before handover
- handover or offboarding: the client removes the operator's line from `~/.ssh/authorized_keys`
  and revokes the share (ts5); nothing else changes hands
