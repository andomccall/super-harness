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
  - mini0b Tailscale: the operator's own tailnet while the operator runs the mini, signed in
    with the operator's own account (§ Tailscale: who owns the mini, who reaches it). Trap: an
    operator seat on the client's email domain makes a second tailnet the operator has to
    manage, and the client's email admin can take that account away.
  - mini0c The macOS account: admin, short name `<slug>`, full name the company's (it's what
    the login screen shows), password in the client's password manager. The machine takes one
    name from it, `<slug>-mini`, used everywhere (§ One name per mini). Apple ID at setup: skip it (it ties the machine to a person). FileVault on: after a
    restart someone types the password at the screen, and until then every remote door may be
    shut. Name who can walk up to it.
  - mini0d The Claude account the mini's sessions run on (the operator's plan, or the client's
    when they pay for it) and who pays for it.
  - mini0e iOS or not: an iOS build needs the client's Apple Developer membership (99 USD a
    year; an organization needs a D-U-N-S number, which takes up to two weeks, so start it here)
    and the operator added in App Store Connect as Admin or App Manager.
  - mini0f Spend: every meter this machine adds goes in the spend inventory with its cap (rule
    "name the meter"): Apple Developer, the Claude plan, Vercel and Supabase plans, Tailscale.
- mini1 At the mini, the client (about 20 minutes):
  - mini1a Setup assistant per mini0c. Setup names the computer after the full name ("Owner's
    Mac mini"); rename it before Tailscale and Claude sign in, since both pick up the machine's
    name. In Terminal, typing the Mac password: `sudo scutil --set ComputerName <slug>-mini`, then
    the same for `LocalHostName` and `HostName` (the admin block, mini3, catches a miss). Then
    System Settings > General > Sharing, the i button beside each:
    - mini1a1 Screen Sharing: turn Remote Management off first if it's on (the two can't run
      together). Click i, turn it on, set **Allow access for** to **All users**, Done. Trap: on
      **Only these users** with just administrators listed, every other login is refused.
    - mini1a2 File Sharing: click i, turn it on. Any login on the mini can connect; only
      administrators see the whole disk. **Allow full disk access for all users** goes on only
      when the mini has one owner and every login on it is theirs. Otherwise leave it off, add
      the one folder under Shared Folders (+), then each person beside it with Read & Write. Done.
    - mini1a3 Remote Login (ssh): click i, turn it on, set **Allow access for** to **Only these
      users**, with just the login that runs Claude. It stays narrow: it's a command line.
    - mini1a4 All users means every account on this Mac, each with its own password, never the
      public. Give each a real password. Another person's login is a Standard account under System
      Settings > Users & Groups. It gets screen and files only: ssh and Claude sessions run as the
      one login that runs Claude. Guest access stays off, and no port is opened on the router:
      Tailscale is the way in.
  - mini1b Install Tailscale from tailscale.com/download (the standalone app), sign in per
    mini0b. In the operator's admin console: Machines, the machine's menu, **Disable key
    expiry**. A client's mini also gets its tag there (ts1a), before anyone else has a login on it.
  - mini1c Paste the operator's access line (`connect.sh key <alias>` prints it). It prints
    `MINI READY`.
- mini2 From the laptop, in the kit's `mini/` folder:
  - mini2a Install Tailscale on the laptop too, signed in to the same tailnet. Read the mini's
    100.x.y.z address in the admin console, under Machines.
  - mini2b List your clients in `~/.mini-kit/client-names.txt`, one per line, then run
    `bash snapshot.sh`. Run it again before any later push: `push` sends the snapshot it finds,
    however old.
  - mini2c `connect.sh host <alias> <tailscale-ip> <user>` writes the ssh alias (Tailscale address,
    user, key) into `~/.ssh/config`.
  - mini2d Write `client.env` (CLIENT_SLUG, GIT_NAME, GIT_EMAIL, GH_USER, REPO, REPO_DIR, IOS, and
    MINI_NAME when nm1 needs it; no secrets) and run `connect.sh push <alias> client.env`. A
    client's mini always gets `--strip-names`, which leaves out snapshot files that name another
    client. Bootstrap runs every phase it can and prints the rest.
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
    - mini4a1 First, the browser at the mini is signed in to github.com as the mini's owner.
    - mini4a2 At the key question pick `id_ed25519.pub` (bootstrap made it) and title it
      `<slug>-mini`. The one-time code is copied already: press Return, paste it in the browser,
      check the account name, **Authorize**. Trap: missed the code? It's still in Terminal, and
      github.com/login/device opens the page again; it lasts about 15 minutes.
    - mini4a3 Prove it: `ssh -T git@github.com` answers with the owner's name. A clone still on an
      `https://` remote refuses a push: `git remote set-url origin git@github.com:<owner>/<repo>.git`.
  - mini4b `supabase login`, then the client saves the token to `~/.supabase-token` (mode 600)
    for ssh sessions.
  - mini4c `vercel login`.
  - mini4d The Claude app (Code tab) and `claude` in Terminal, per mini0d. Then Remote Control,
    the switch that lets a phone or another computer start work here:
    - mini4d1 Claude app > Settings > Claude Code (Code in some versions): set "Use Remote Control
      from your phone and other devices" to **Continue and start new sessions**. On a Team or
      Enterprise plan an owner turns Remote Control on for the organization first.
    - mini4d2 Leave the Claude app open, and add Claude to System Settings > General > Login
      Items, so it's back after a restart.
    - mini4d3 For ssh sessions: `claude setup-token` in Terminal, and the person at the mini saves
      the token it prints to `~/.claude-token` (mode 600), as bootstrap prints it.
  - mini4e Claude in Chrome in the client's Chrome profile, for verification in a real browser.
  Then `connect.sh push` again: the ssh phase adds the mini's own key to the client's GitHub, and
  the repo phase clones the repo and pulls its env from Vercel (`vercel env pull`), so no secret
  file travels from the laptop.
- mini4f Once the repo is on the mini:
  - mini4f1 At the mini, Claude app > Settings > Claude Code: in the **Folders** list, add the repo
    folder and any other folder sessions start in. Only folders you trust.
  - mini4f2 No dropdown at mini4d1: in Terminal, in the repo folder, run `claude auth login` once,
    then `env -u CLAUDE_CODE_OAUTH_TOKEN claude remote-control`, and leave it running. The ssh
    token from mini4d3 can't open Remote Control, so it's left out of that one command.
  - mini4f3 On the laptop, in the operator's Claude app, add an SSH connection with the alias as its
    host (no URL or password is typed: the alias carries them) and save a preset on it whose
    default folder is the repo on the mini. Retire any local preset for this client.
- mini4g The screen, at the mini: System Settings > Wallpaper, a still picture and Show as screen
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
Four doors into the same machine, each its own switch, so one can work while another is off. The
same steps hold for a client's mini and for the operator's own (below).

| Door | Use it to | Needs |
|---|---|---|
| Remote Control (Claude Duet) | start and run Claude Code sessions from a phone, browser or laptop | the Claude app open on the mini, mini4d; no Tailscale |
| Screen Sharing | see the screen and click: `connect.sh screen <alias>` or `vnc://<slug>-mini` | Tailscale, mini1a1 |
| File Sharing | drag files on and off in Finder: Go > Connect to Server, `smb://<slug>-mini` | Tailscale, mini1a2 |
| SSH | run commands, push the snapshot | Tailscale, mini1a3 |

If a name doesn't resolve, use the mini's 100.x.y.z address in its place.

- ra1 One ssh alias per mini, `<slug>-mini`, in the laptop's `~/.ssh/config`, written by
  `connect.sh host`: the Tailscale address, the mini's macOS user, the key. The map of alias,
  user and owner for every mini lives on the laptop only, in `~/.claude/rules/machines.local.md`;
  `snapshot.sh` never copies a `*.local.md`, so no mini learns about another.
- ra2 Start a session from Claude Duet, on a phone or laptop signed in to the mini's Claude
  account (mini0d). It needs Remote Control on (mini4d), not Tailscale. The session runs as the Mac login
  with the Claude app open, whoever starts it:
  - ra2a Open Claude Duet and click the laptop icon at the bottom right.
  - ra2b Scroll to the bottom: the machines with remote access are listed there, the active ones
    showing.
  - ra2c Click the machine, `<slug>-mini`.
  - ra2d Pick the project folder, start a new session and type the work. It runs on the mini, so
    the laptop can close.
  - ra2e No Duet Mac app (it needs Apple silicon): the phone app or claude.ai/duet. No Duet at all
    (it needs a paid plan and isn't in every country): in the Claude phone app open Code and tap the mini under Devices, or at claude.ai/code pick it in the environment
    selector.
  - ra2f Not in the list? Check in order: the mini is awake and online, the Claude app is open on
    it, both ends use the same Claude account, mini4d1 is set, the folder is in
    mini4f1's list.
  - ra2g For the other doors, check the tailnet first: `tailscale status` (with the standalone app
    and no CLI on the path, `/Applications/Tailscale.app/Contents/MacOS/Tailscale status`). Then
    `ssh <alias> 'scutil --get LocalHostName'` proves the login. Offline after a power cut: the
    mini restarts on its own (mini3), but FileVault waits for the password at the screen, and
    until then every door may be shut.
- ra3 Or start it from the Claude app's SSH connection on the alias, with the preset whose
  default folder is the repo on the mini (mini4f3). One machine runs a build's sessions; retire the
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
  set `MINI_NAME` in `client.env` and every row in the table but the macOS login follows it.
- nm2 mini1a sets Computer Name, Local Hostname and HostName with `scutil`, and the admin block (mini3)
  sets any that were missed; `check.sh` fails `one name` until all three match.
- nm3 Tailscale: rename the machine before signing in and it takes the name; signed in already,
  rename it in the admin console (Machines, the machine, Edit machine name). `check.sh` fails
  `tailscale name` until it matches.
- nm4 Screen Sharing from the laptop: `connect.sh screen <alias>` opens it on the alias's
  Tailscale address as the login; the password it asks for is that login's Mac password.

## Tailscale: who owns the mini, who reaches it
The client owns the machine; the network it sits on is whoever runs it. While the operator runs
the mini, that's the operator's tailnet: one console for every mini, and nothing for the client
to manage. It moves to the client's own tailnet only when the client takes it over or wants
remote access of their own on their own account.
- ts1 Ownership: a mini joins the operator's own tailnet, signed in with the operator's own
  account in Tailscale's own flow (at the mini, or by the person there). Never a seat on the
  client's email domain: that's a second tailnet to manage, and it isn't the operator's to keep.
  `run.md` names the tailnet and its owner.
  - ts1a A client's mini on that tailnet gets the same default reach, and the client is an admin on
    it. So the operator closes it off first, in the admin console under Access controls: a tag for
    the minis, and grants that let members' devices reach them while a tagged mini starts nothing.
    These replace any allow-all rule (`"src": ["*"]`) under `acls` or `grants`; an allow-all left in
    place undoes them.

    ```json
    "tagOwners": { "tag:client-mini": ["autogroup:admin"] },
    "grants": [
      { "src": ["autogroup:member"], "dst": ["*"], "ip": ["*"] },
      { "src": ["autogroup:shared"], "dst": ["tag:client-mini"], "ip": ["tcp:5900", "tcp:445"] }
    ]
    ```

    The second grant is what lets a person the mini is shared to (ts3) reach its screen and files.
    Then Machines, the mini's menu, **Edit tags**, `tag:client-mini`. Prove it from the mini:
    `nc -z -G 3 <the laptop's 100.x address> 22` fails, and `connect.sh check` from the laptop
    still works.
- ts2 A mini on the client's own tailnet (after ts4, or a client who runs one already): the
  client shares that one machine into the operator's tailnet. In the client's admin console:
  Machines, the machine's menu, **Share**. On **Share by email** the client adds the operator's
  email and selects **Share**; or on **Copy invite link**, **Copy share link**, sent by hand (it
  works like a password; unused links expire after 30 days). Sharing works on every plan. The
  operator accepts with the operator's own Tailscale account, as Owner or Admin of that tailnet.
  A share reaches that one machine and nothing else, and a shared machine takes incoming
  connections but can't start one, so the mini can't reach the operator's laptop.
- ts3 The client's own remote access: never add the client as a user on the operator's
  tailnet. A new tailnet's default policy lets every device reach every other, so a member would
  reach the operator's laptop and every other client's mini. Share that one machine to the client the same way as ts2,
  and the client accepts with their own Tailscale account. Then Screen Sharing on the mini
  (System Settings, General, Sharing, Screen Sharing, mini1a) and the client connects with
  `vnc://<slug>-mini` (or its Tailscale address) as their own macOS user; the operator uses
  `connect.sh screen <alias>` (nm4).
- ts4 Moving a mini to another tailnet (to the client's at handover, or off a tailnet the
  operator no longer wants): sign the Tailscale app out and back in with the new account. It cuts
  the Tailscale path the operator would use to do it, so it's done at the mini or by the person
  there, never over Tailscale itself. A client's account is the client's own sign-in, never one
  Claude does. Then disable key expiry, rename the machine `<slug>-mini` (nm3), share it back
  where it needs to be reached (ts2), remove the old entry from the old tailnet's Machines page,
  update the alias's `HostName` in `~/.ssh/config` to the new Tailscale address and run
  `connect.sh check <alias>`. Tailscale's docs name no way to transfer a machine between
  tailnets from the admin console. Fast user switching (`tailscale login`, then
  `tailscale switch`) with an auth key could do it remotely, but whether the address survives
  isn't confirmed, and a failed switch leaves the mini unreachable until someone is at it.
- ts5 Removing a share: Machines, the machine, **Share**, the share's menu, **Revoke invite**;
  it also ends a share already accepted. A new one needs a new invite.

## The operator's own mini
The operator's own builds get a mini too, with the same kit: one machine per owner, so the
laptop never holds a client's login and a client's mini never holds the operator's (Tailscale
aside, ts1).
- om1 Tailscale: the operator's own tailnet, like every mini the operator runs (ts1). It's never
  shared to a client (ts3).
- om2 Every login on it is the operator's: `client.env` carries the operator's GIT_NAME,
  GIT_EMAIL and GH_USER, and mini4 runs with the operator signing in. No client's repo or login
  ever goes on it.
- om3 mini1 to mini7 run as written, with the operator in the client's seat. `connect.sh check`
  passes the same way.
- om4 Moving a build there from the laptop: clone it on the mini (the repo phase), pull its env
  from Vercel, switch the build's preset to the mini's SSH connection, and from then on run its
  sessions there.

## The security check
At mini7, again at every SH1 mh4.2 (mh4.2k4), and each quarter on the operator's own machines ([SH4](../sh4/README.md) mh1.3). Read only: each fix is a gate, handed over as the
exact click. CIS numbers read as in [mh4.2](../sh1/mh4.2-security-sweep.md); a finding gets an owner and a date.
- ms1 Who can reach it: no port is forwarded on the router (mini1a4), every sharing switch nobody uses is off, the firewall is on
  (`/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate`), and the Tailscale account has two-step sign-in. (CIS 4.4, 6.4 G1, 4.8 G2; near 4.5 G1)
- ms2 Screen Sharing: `softwareupdate -l` lists no security update waiting, Guest is off, and every login allowed in has its own
  password. (CIS 4.7, 5.2 G1; near 7.3 G1)
- ms3 Spread, on a client's mini: with the laptop awake and its port 22 answering from another of the operator's devices, the same
  try from the mini fails (the ts1a proof), and so does any other mini. (CIS 13.4 G2)
- ms4 SSH keys: every line in `~/.ssh/authorized_keys` has a named owner in `run.md`; the laptop's key is readable by its owner only
  and has a passphrase, or its absence is a finding (`connect.sh` makes it without one); `fdesetup status` says On at both ends.
  (CIS 3.6 G1; near 5.1 G1)
- ms5 Sessions left open: the screen asks for a password within 15 minutes (`sysadminctl -screenLock status` plus `displaysleep` in
  `pmset -g`), and `tmux ls` shows only sessions `run.md` names. (CIS 4.3 G1)

## Output
- the mini, passing `check.sh`; its alias, Tailscale name and account owners in `run.md`;
  `~/mini-health/heartbeat.json` refreshed every 15 minutes

## Exit
- `check.sh` prints READY (with `--ios` for an iOS build)
- a session started from Claude Duet or the Claude app (ra2) names the right machine and git email
- every login on the mini is the client's (`check.sh --gh-user --git-email`), and none of the
  operator's, except Tailscale while the operator runs it (ts1) and Claude when mini0d says so
- from another network (a phone's hotspot), `vnc://<slug>-mini` and `smb://<slug>-mini` open as a
  login that isn't an administrator, when the mini has one. `check.sh` sees an open port, not who
  is let in
- after a restart and the password at the screen, all four doors come back
- `run.md` names, for each account on the mini, its owner and where its cap is set
- ms1 to ms5 each have a result and a date in `run.md`; every finding has an owner and a date
- no password, key, token or Apple ID was typed or read by the agent
- the mini is on the operator's tailnet (ts1), or the client's and shared to the operator (ts2);
  `run.md` names the tailnet and its owner. A client taking the mini over gets it on their own
  tailnet (ts4)
- handover or offboarding ([SH4 mh1.4](../sh4/mh1.4-closing-access.md)): the client removes the operator's line from `~/.ssh/authorized_keys`;
  a mini on the operator's tailnet moves to the client's (ts4), one on the client's has its share
  revoked (ts5). If the operator's Claude account ran it (mini0d), sign it out of the Claude app
  and the CLI, delete `~/.claude-token`, and the client signs in with their own
