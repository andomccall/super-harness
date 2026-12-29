import { expect, test } from 'claude-code/testing'

import {
  commandIn, handoffCommand, isSettings, isShippingMerge, leadMayWrite, markedOpen, ownAgents, partOf, rosterName, savedScriptTouchesSettings,
  savedScriptWrites, shellTouchesSettings, shellWrites, within, workIsFor,
} from '../hooks/lock'

const AGENTS = [
  { id: 'scout1', type: 'super-harness:scout' },
  { id: 'own1', type: 'build' },
  { id: 'gp1', type: 'general-purpose' },
  { id: 'mine1', type: 'copy-helper' },
  { id: 'mine2', type: 'other-plugin:writer' },
  { id: 'hers1', type: 'her-design' },
  { id: 'owndesign1', type: 'design' },
  { id: 'design1', type: 'super-harness:design' },
  { id: 'owncritic1', type: 'critic' },
]
// What stands for the engine beneath the plugin. `ran` lists the tool calls that got through.
const engine = (on: any, ran: string[], cwd = '/repo', files: Record<string, string> = {}) => {
  on('command.register', () => ({ value: { command: 'x' } }))
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('session.cwd', () => ({ value: cwd }))
  on('session.root', () => ({ value: cwd }))
  on('fs.exists', (_: unknown, e: any) => ({ value: files[e.path] !== undefined }))
  on('fs.stat', (_: unknown, e: any) => {
    if (files[e.path] === undefined) throw new Error('fs.stat failed: ENOENT')
    const to = files[e.path]!.match(/^link:(.*)/)?.[1]
    return { value: { kind: 'file', size: 1, mtimeMs: 1, isLink: to !== undefined, realPath: to ?? e.path } }
  })
  on('agent.list', () => ({ value: AGENTS }))
  on('agent.spawn', () => ({ model: 'm', agentId: 'new' }))
  on('env.get', () => ({ value: '/Users/me' }))
  on('ui.toast', () => ({ value: undefined }))
  on('fs.read', (_: unknown, e: any) => {
    const text = files[e.path]
    if (text === undefined || text === 'DENIED') throw new Error('ENOENT')
    return { value: text }
  })
  on('tool.call', (_: unknown, e: any) => {
    ran.push(e.tool)
    return { result: {} }
  })
}
const passPrompts = (on: any) => on('prompt.submit', (_: unknown, e: any) => ({ text: e.text }))
const typed = (text: string, kind = 'composer') => ({ text, wait: false, origin: { kind } }) as any

test('the words that turn it on', async () => {
  for (const t of [
    '/SH1', '/sh1 mh1-mh2', '/super-harness:sh2', 'uhgo', 'SHgo', 'run the UH', 'push SH1 to mh2',
    'grab all recent emails and pull in docs / updates to crm and Testy + samples /zgo and /sh1 on all',
    'pull them into production, use the super harness',
    'take the items from the state mint crm and pull them into production through the super harness',
    'Run this concept through my super harness (discovery first)', 'APPLY THE SUPER HARNESS', 'can you run SH1 on this?', 'can you run SH1?',
    'make a new project. SHgo I have admin access', 'grab the emails, /zgo and /sh1 on all', 'Yes, run SH1 mh4',
    'Use SH1 on this repo', 'do sh1 mh1', 'SH1 mh2', 'SH1 go', '`/sh1`', 'use super-harness', 'run UH0 for acme',
    'run the true-up', "don't stop, /sh2 on the rest", '/sh1 what is left?',
    'the menu should not scroll when the keyboard opens /sh1', 'show an error if the file is too big /sh1 mh2',
    "the form doesn't save, and the type field is blank. /sh1", 'stop the list from jumping\n/sh1',
  ]) expect(commandIn(t) !== undefined).toBe(true)
  for (const t of [
    'fix the button', 'how up to date is the super harness', 'see play/sh1/README.md', 'docs/uh/x.md',
    '<pasted_content id="1">/sh1</pasted_content> what is this',
    "don't use the super harness for this, just fix the button", 'no need to run the super harness here',
    'if i say run UH0 on acme, what happens?', 'is there a shorthand command to run the uh on each device?',
    'send the other session the uhgo handoff', 'organizes it for the SHgo.', 'Run the super-harness:hygiene skill, report only',
    'I finish the book, then I\'ll run the UH on my business',
    'how do I use the super harness?', 'what does /sh1 do?', 'what is uhgo', 'push the super harness PR',
    'can you take a look at the super harness readme', 'use sh4 key for the mini', 'do not run /sh1 yet',
    "please don't use /sh1", 'the page loads when I type /sh1', "no need to run it through /sh1", 'nothing runs if you say /sh1',
    'what is /sh1', "it's the command called /sh1", "I'll run /sh1", 'fix the button instead of running /sh1',
  ]) expect(commandIn(t)).toBe(undefined)
})

test('/4go alone leaves the lock as it is', async ($, on) => {
  for (const t of [
    '/4go', '/4go all', '4go', '/super-harness:4go', 'approved, /4go',
    'I want a back button on this page in the top left corner /4go',
  ]) expect(commandIn(t)).toBe(undefined)
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  const write = () => $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' })
  await $.prompt.submit(typed('add a back button /4go'))
  await $.tool.call({ tool: 'Skill', skill: 'super-harness:4go' })
  await write()
  expect(ran).toEqual(['Skill', 'Write'])
  // Carrying on a run goes through that harness's skill, which locks; a later /4go doesn't unlock.
  await $.tool.call({ tool: 'Skill', skill: 'super-harness:sh1', args: 'mh3' })
  await $.prompt.submit(typed('/4go all'))
  await write()
  expect(ran).toEqual(['Skill', 'Write', 'Skill'])
})

test('what a shell command writes', async () => {
  // The write from the run that started this: a scope, through a heredoc.
  expect(shellWrites("cat > CALL-NOTES-2026-12-25.md <<'EOF'\n# Scope\na > b\nEOF")).toEqual(['CALL-NOTES-2026-12-25.md'])
  expect(shellWrites('D=docs/x; echo hi >> "$D/scope.md"')).toEqual(['docs/x/scope.md'])
  expect(shellWrites('cat a | tee "my docs/scope.md"')).toEqual(['my docs/scope.md'])
  expect(shellWrites("sed -i '' 's/a/b/' src/app.ts")).toEqual(['src/app.ts'])
  expect(shellWrites('cp /tmp/scope.md docs/scope.md')).toEqual(['docs/scope.md'])
  expect(shellWrites("python3 - <<'E'\nopen('src/a.ts','w').write('x')\nE")).toEqual(['src/a.ts'])
  // The lead's own log, written by script, and work in scratch.
  for (const c of [
    "python3 - <<'E'\np='docs/clients/a/run.md'\ns=open(p).read()\nopen(p,'w').write(s)\nE",
    "python3 -c \"from pathlib import Path; f=Path('STATUS.md'); f.write_text('x')\"",
    'cd /private/tmp/x && cat > probe.mjs <<EOF\nx\nEOF\nnode probe.mjs > out.log',
    'S=/tmp/x; cd $S; sed -i "" s/a/b/ y.py',
    "cd ~/.claude/projects/p/memory && echo '- x' >> MEMORY.md",
  ]) expect(shellWrites(c).filter(p => !leadMayWrite(p))).toEqual([])
  expect(shellWrites("cd /tmp/x && ls; cd /repo && echo a > docs/scope.md")).toEqual(['/repo/docs/scope.md'])
  expect(shellWrites("python3 - <<'E'\np='src/a.ts'\nopen(p,'w').write('x')\nE")).toEqual(['src/a.ts'])
  expect(shellWrites("python3 -c \"open(sys.argv[1],'w').write('x')\" run.md")).toEqual(['a file the script names itself'])
  // Forms the first review got past the lock.
  const held = (c: string) => shellWrites(c).filter(p => !leadMayWrite(p)).length > 0
  for (const c of [
    '(cd /tmp/x && ls) && echo x > docs/scope.md', 'cd /tmp/x; cd - ; echo x > docs/scope.md',
    'rsync -a /tmp/x/ docs/', "sed --in-place 's/a/b/' src/a.ts", "bash <<'E'\necho x > docs/scope.md\nE",
    "bash -c 'echo x > docs/scope.md'", 'ssh -o BatchMode=yes host "cat > docs/scope.md"',
    "python3 - <<'E'\n(P/'scope.md').write_text('x')\nE", "python3 -c \"shutil.copy('/tmp/a','docs/a.md')\"",
    "python3 -c \"open('src/a.ts', encoding='utf8', mode='w')\"", 'curl -o docs/a.html https://x.co', '/bin/cp /tmp/a docs/a.md',
    'touch docs/a.md', 'npx prettier --write src', 'git checkout other -- docs/scope.md',
    "find src -name '*.ts' -exec sed -i s/a/b/ {} +", 'mv docs/a.md run.md', "sed -i '' s/a/b/ src/a.ts run.md",
    'cat x &> docs/a.md', 'git apply x.patch', 'git restore --source x docs/a.md',
    'find src | xargs sed -i s/a/b/', 'npx prettier -w src',
  ]) expect(held(c) ? '' : c).toBe('')
  for (const c of [
    '[[ $a > 3 ]] && echo y', 'if (( a > 3 )); then echo y; fi', 'echo x > $TMPDIR/a', 'D=$(mktemp -d); echo x > $D/a',
    'cp docs/a.md /tmp', 'mv docs/old/run.md docs/archive/', 'git apply --check x.patch', `grep -rn 'open("x", "w")' src`,
    'ln -s /repo/node_modules web/node_modules', "sed -i '' -e 's/a/b/' -e 's/c/d/' /tmp/x/config.toml",
    'ls # a > b', "cd /tmp/x && python3 -c \"open('a','w').write('x')\"", 'git restore --staged docs/a.md',
    'npm run dev > dev.log 2>&1 &', "python3 -c \"open(os.path.expanduser('~/x/run.md'),'w').write('x')\"",
    'mv ~/.claude/agents/scout.md ~/.claude/spares/', 'ssh host "cat run.md"', 'git commit -m "a > b"', 'scp a.md host:docs/',
    'node play/scripts/check-run.mjs docs/run.md', 'cat <<EOF\na > b\nEOF',
  ]) expect(held(c) ? c : '').toBe('')
  expect(savedScriptWrites('/tmp/w.py', "open('docs/scope.md','w').write('x')")).toEqual(['docs/scope.md'])
  expect(savedScriptWrites('/tmp/w.sh', 'echo x > docs/scope.md')).toEqual(['docs/scope.md'])
  expect(savedScriptWrites('/tmp/w.md', 'echo x > docs/scope.md')).toEqual([])
  for (const c of [
    'git log --oneline 2>&1 | head', 'grep -rn "a > b" src', "awk '$1 > 3' f",
    'node x.mjs run.md 2>/dev/null | tail -3', 'git diff main...HEAD', 'npm test && git push',
    "python3 - <<'E'\nif a > b: print(open('x').read())\nE",
  ]) expect(shellWrites(c).filter(p => !leadMayWrite(p))).toEqual([])
})

test("an object's own open() and text a script only searches for are no writes", () => {
  for (const t of [
    "MONEY.open('pay', 100, 'x')", "self.money.open('pay', amount, 'x')", "await MONEY.open('pay', total(a, b), 'x')",
    `t = t.replace("open('docs/scope.md','w').write(x)", '')`, "t = t.replaceAll('fs.writeFileSync(p, s)', '')",
    `t = re.sub(r"open\\(p, 'w'\\)", '', t)`, `t = t.replace("""\nopen(p, 'w').write(s)\n""", '')`,
  ]) {
    expect(savedScriptWrites('/tmp/t.py', t)).toEqual([])
    expect(shellWrites(`python3 - <<'E'\n${t}\nE`)).toEqual([])
  }
  const save = `t = t.replace("open('.claude/super-harness.json','w').write(x)", '')\nopen(sys.argv[1],'w').write(t)`
  expect(savedScriptTouchesSettings('/tmp/t.py', save)).toBe(false)
  expect(shellTouchesSettings(`python3 - a.py <<'E'\n${save}\nE`)).toBe(false)
})

test('a real write beside those is still caught', () => {
  for (const [t, path] of [
    ["open('a.txt','w').write('x')", 'a.txt'], ["io.open('a.txt', 'a')", 'a.txt'], ["codecs.open('a.txt', 'x')", 'a.txt'],
    ["fs.openSync(p, 'r'); fs.open('a.txt', 'w', cb)", 'a.txt'], ["fs.promises.open('a.txt', 'w')", 'a.txt'],
    ["import io as i\ni.open('a.txt', 'w')", 'a.txt'], ["const f = require('fs/promises')\nf.open('a.txt', 'w')", 'a.txt'],
    ["Path('a.txt').open('w').write('x')", 'a.txt'], ["p = Path('a.txt')\np.open(mode='w', encoding='utf8')", 'a.txt'],
    ["open('a.txt','w').write(t.replace('old', ''))", 'a.txt'],
    ["open('a.txt','w').write(f\"{s.replace(f'{x}', '')}\")", 'a.txt'],
  ] as const) expect(savedScriptWrites('/tmp/t.py', t)).toContain(path)
  for (const t of [
    "p.open(encoding='utf8', mode='w')", "x.open('a.txt','w')", "fsx.open('a.txt','w')", "await vault.open(name, 'w')",
    "import io, os as o2\no2.open('a.txt','w')", "m = io\nm.open('a.txt','w')", "__builtins__.open('a.txt','w')",
    "const {promises: p} = require('fs')\np.open('a.txt','w')", "import { promises as pfs } from 'fs'\npfs.open('a.txt','w')",
    "gzip.open('a.txt','wt')", "open('a.txt','r+')", "open('a.txt','w+b')", "h.open('a.txt', 'rb+')",
    "MONEY.open('pay', 100, mode='x')",
    "import fs from 'fs'\nfs.open(...['a.txt', 'w'], cb)", "import io\nio.open(*('a.txt', 'a'))",
  ]) expect(savedScriptWrites('/tmp/t.py', t).length).toBeGreaterThan(0)
  for (const t of [
    "Path('.claude/super-harness.json').open(encoding='utf8', mode='w')",
    "import fs from 'fs'\nfs.open(...['.claude/super-harness.json', 'w'], cb)",
    "import io\nio.open(*('.claude/super-harness.json', 'a'))",
    "open('.claude/super-harness.json','r+').write('{}')",
    "open('.claude/super-harness.json','w').write('{}')", "Path('.claude/super-harness.json').open('w')",
    "t = s.replace('a', 'b')\nopen('.claude/super-harness.json','w').write(t)",
    "os.replace('.claude/super-harness.json', 'x')\nopen(sys.argv[1],'w')",
    "Path(tmp).replace('.claude/super-harness.json')\nopen(sys.argv[1],'w')",
  ]) expect(savedScriptTouchesSettings('/tmp/t.py', t)).toBe(true)
})

test('names, lead files and merges', async () => {
  expect(rosterName('super-harness:scout')).toBe('scout')
  expect(rosterName('build')).toBe('build')
  expect(rosterName('general-purpose')).toBe(undefined)
  expect(rosterName('other:build')).toBe(undefined)
  for (const p of [
    'docs/clients/a/run.md', 'STATUS.md', 'docs/stop-mh1.3.md', '/private/tmp/x/a.md',
    '/Users/x/.claude/projects/p/memory/a.md',
  ]) expect(leadMayWrite(p)).toBe(true)
  for (const p of [
    'docs/sh/acme.md', 'client.env', 'mini/client-names.txt', 'scratchpad/main-mh1.3/script.txt', 'docs/clients/a/logo.svg',
    'docs/sh/scores/agents-2027-03-31.md',
  ]) expect(leadMayWrite(p)).toBe(true)
  for (const p of ['src/stop-sign.tsx', 'src/handoff.ts', 'docs/scope.md', 'src/run.ts', '/tmp/../Users/x/scope.md', 'CALL-NOTES.md', 'docs/prerun.md', 'docs/clients/a/sh4/health.md', 'docs/clients/a/sh4/handover.md', 'docs/sh/sh4/README.md', 'docs/scores/a.md']) {
    expect(leadMayWrite(p)).toBe(false)
  }
  expect(isShippingMerge('gh pr merge 12 --merge')).toBe(true)
  expect(isShippingMerge('git -C x merge --no-ff feature')).toBe(true)
  expect(isShippingMerge('git fetch && git merge origin/main')).toBe(false)
  for (const c of ['git push origin HEAD:main', 'gh api repos/x/y/pulls/5/merge -X PUT', 'git merge origin/main-feature']) {
    expect(isShippingMerge(c) ? '' : c).toBe('')
  }
  for (const c of [
    'git merge-base a b', 'git commit -m "fix merge order"', 'git merge main', 'git merge --no-edit main',
    'git merge -q origin/main 2>&1 | tail -3', 'git add STATUS.md && git commit -m claim && git push origin HEAD:main',
    'git merge upstream/main', 'git log --grep merge foo', 'git merge --abort', 'git push -u origin feature',
  ]) expect(isShippingMerge(c) ? c : '').toBe('')
  expect(handoffCommand('Handoff. Command typed: /sh1 mh1-mh4. Carry on at SH1 mh2.1.')).toBe('/sh1')
  expect(handoffCommand('send the other session the uhgo handoff')).toBe(undefined)
  expect(handoffCommand('Handoff. Command typed: SH1 mh1-mh4')).toBe('sh1')
  expect(handoffCommand("Handoff: the billing fix. Not a harness run, don't use /sh1.")).toBe(undefined)
  expect(handoffCommand('New rules: /trueup now runs by itself')).toBe(undefined)
  // A subagent's own report names the command it saw, but only another session's handoff starts a run (rule 49).
  const report = 'Fixes pushed. Command typed: /uh. Handoff to the lead: carry on with /uh.'
  expect(handoffCommand(`[Subagent hand-back] ${report}`)).toBe(undefined)
  expect(handoffCommand(`\n  [Subagent hand-back]\n${report}`)).toBe(undefined)
  expect(handoffCommand(`<agent-message from="build" id="a1">[Subagent hand-back] ${report}</agent-message>`)).toBe(undefined)
  expect(handoffCommand(report)).toBe('/uh')
})

test('off: an ordinary session is left alone', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  await $.prompt.submit(typed('fix the button'))
  await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' })
  await $.tool.call({ tool: 'Bash', command: 'echo x > src/a.ts' })
  expect(ran).toEqual(['Write', 'Bash'])
})

test('on: the lead is refused, the named agents are not', async ($, on) => {
  const ran: string[] = []
  let context: readonly string[] | undefined
  engine(on, ran)
  on('prompt.submit', (_: unknown, e: any) => {
    context = e.context
    return { text: e.text }
  })
  await $.prompt.submit(typed('/SH1'))
  expect(context?.[0]).toMatch(/You are the lead/)
  expect(context?.[0]).toMatch(/play-registry\.mjs --row/)

  const scope = { tool: 'Write', file_path: '/repo/docs/scope.md', content: 'x' } as const
  await $.tool.call(scope)
  await $.tool.call({ tool: 'Edit', file_path: '/repo/src/a.ts', old_string: 'a', new_string: 'b' })
  await $.tool.call({ tool: 'Bash', command: "cat > CALL-NOTES-2026-12-25.md <<'EOF'\nx\nEOF" })
  await $.tool.call({ ...scope, agentId: 'gp1' })
  await $.tool.call({ ...scope, agentId: 'not-listed' })
  expect(ran).toEqual([])

  await $.tool.call({ ...scope, agentId: 'scout1' })
  await $.tool.call({ ...scope, agentId: 'own1' })
  await $.tool.call({ tool: 'Write', file_path: '/repo/docs/run.md', content: 'x' })
  await $.tool.call({ tool: 'Bash', command: 'git status' })
  expect(ran).toEqual(['Write', 'Write', 'Write', 'Bash'])
})

test('on by a Skill call; a peer session never turns it on', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  const write = { tool: 'Write', file_path: '/repo/a.md', content: 'x' } as const
  await $.prompt.submit(typed('/sh1', 'peer'))
  await $.tool.call(write)
  expect(ran).toEqual(['Write'])
  await $.tool.call({ tool: 'Skill', skill: 'super-harness:uh' })
  await $.tool.call(write)
  expect(ran).toEqual(['Write', 'Skill'])
})

test('no merge before a checker has run', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const spawn = (subagentType: string) => $.agent.spawn({ prompt: 'x', subagentType } as any)
  const merge = { tool: 'Bash', command: 'gh pr merge 4 --merge' } as const
  await $.tool.call(merge)
  await spawn('super-harness:build')
  await $.tool.call(merge)
  expect(ran).toEqual([])
  await spawn('super-harness:review')
  await $.tool.call(merge)
  expect(ran).toEqual(['Bash'])
  // New code after the check needs a new check.
  await spawn('super-harness:build')
  await $.tool.call(merge)
  expect(ran).toEqual(['Bash'])
})

test('only the person lifts it', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const write = { tool: 'Write', file_path: '/repo/a.md', content: 'x' } as const
  const off = (kind: string) => $.command.run({ command: 'harness-off', args: '', origin: { kind } } as any)
  await off('peer')
  await $.tool.call(write)
  expect(ran).toEqual([])
  await off('composer')
  await $.tool.call(write)
  expect(ran).toEqual(['Write'])
})

test("the harness's own repo is exempt", async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/dev/sh', { '/dev/sh/plugins/super-harness/.claude-plugin/plugin.json': '{}' })
  passPrompts(on)
  await $.prompt.submit(typed('/uh'))
  await $.tool.call({
    tool: 'Edit', file_path: '/dev/sh/plugins/super-harness/play/rules.md', old_string: 'a', new_string: 'b',
  })
  await $.tool.call({ tool: 'Write', file_path: '/repo/a.md', content: 'x' })
  expect(ran).toEqual(['Edit'])
})

test('a lock that cannot turn on refuses the command, never runs it unlocked', async ($, on) => {
  const ran: string[] = []
  let entered = false
  engine(on, ran)
  on('prompt.submit', (_: unknown, e: any) => {
    entered = true
    return { text: e.text }
  })
  on('state.set', () => ({ deny: 'refused' }) as any)
  const answer = await $.prompt.submit(typed('/sh1'))
  expect(answer.drop).toMatch(/harness lock/i)
  expect(entered).toBe(false)
})

test('a handoff from the session before turns it on', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  await $.prompt.submit(typed('Handoff. Command typed: /sh1 mh1-mh4. Carry on at SH1 mh2.1.', 'coordinator'))
  await $.tool.call({ tool: 'Write', file_path: '/repo/docs/scope.md', content: 'x' })
  expect(ran).toEqual([])
})

test('a lock that cannot be read leaves an ordinary session alone', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  on('state.get', () => ({ deny: 'refused' }) as any)
  await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' })
  await $.tool.call({ tool: 'Bash', command: 'echo x > src/a.ts' })
  expect(ran).toEqual(['Write', 'Bash'])
})

test('a harness skill does not load when the lock cannot turn on', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  on('state.set', () => ({ deny: 'refused' }) as any)
  await $.tool.call({ tool: 'Skill', skill: 'super-harness:sh1' })
  await $.tool.call({ tool: 'Skill', skill: 'design:ux-copy' })
  expect(ran).toEqual(['Skill'])
})

test('a script saved to scratch to write a step file is refused, and scratch as the folder is not', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/private/tmp/work')
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  await $.tool.call({ tool: 'Write', file_path: '/tmp/w.py', content: "open('/repo/docs/scope.md','w').write('x')" })
  expect(ran).toEqual([])
  await $.tool.call({ tool: 'Bash', command: 'echo x > a.txt' })
  expect(ran).toEqual(['Bash'])
})

const LIST = '/repo/.claude/super-harness.json'
const listed = (...extraWriters: string[]) => JSON.stringify({ extraWriters })
const status = async ($: any, kind = 'composer') =>
  ((await $.command.run({ command: 'harness-status', args: '', origin: { kind } } as any)) as any).text as string

test('the settings file: what it takes and what it ignores', async () => {
  expect(ownAgents(undefined)).toEqual({ names: [], swaps: {}, notes: [] })
  expect(ownAgents(listed('copy-helper', ' other-plugin:writer ', 'copy-helper')).names).toEqual(['copy-helper', 'other-plugin:writer'])
  for (const name of ['critic', 'Review', 'other:review', 'super-harness:ledger', 'build', 'scout', 'general-purpose', 'fork', 'teammate']) {
    const got = ownAgents(listed(name))
    expect(got.names).toEqual([])
    expect(got.notes[0]).toMatch(/is ignored/)
  }
  for (const text of ['', '{', '[]', 'null', '{}', '{"extraWriters":"a"}', '{"extraWriters":[1]}']) {
    const got = ownAgents(text)
    expect(got.names).toEqual([])
    expect(got.notes[0]).toMatch(/no extra writers/)
  }
})

test('shell commands that change the settings file, and ones that only read it', async () => {
  for (const c of [
    'echo x > .claude/super-harness.json', 'cd .claude && echo x > super-harness.json', 'cat a | tee .claude/super-harness.json',
    'cp /tmp/super-harness.json .claude/', 'mv /tmp/x .claude/super-harness.json', "sed -i '' s/a/b/ .claude/super-harness.json",
    'rm .claude/super-harness.json', 'ln -s super-harness.json .claude/x', 'git checkout other -- .claude/super-harness.json',
    'F=super-harness; echo x > .claude/$F.json', 'bash -c "echo x > .claude/super-harness.json"', 'echo x > .claude/Super-Harness.json',
    "python3 - <<'E'\nfrom pathlib import Path\n(Path('.claude') / 'super-harness.json').write_text('x')\nE",
    'node -e "require(\'fs\').writeFileSync([\'.claude\',\'super-harness.json\'].join(\'/\'), \'x\')"',
    'gh release download v1 -p a.json -O .claude/super-harness.json', 'git show HEAD:x --output=.claude/super-harness.json',
    'git diff --no-index --output=.claude/super-harness.json /dev/null /tmp/x', 'echo "$(cp /tmp/a .claude/super-harness.json)"',
    'echo "`cp /tmp/a .claude/super-harness.json`"', 'echo `cp /tmp/a .claude/super-harness.json`',
    "cat <<'E' | bash\necho x > .claude/super-harness.json\nE", "bash <<'E'\nrm .claude/super-harness.json\nE",
    'echo x > .claude/"super-harness".json', "echo x > .claude/super-harness'.json'", 'echo "rm .claude/super-harness.json" | sudo sh',
    'find . -name super-harness.json | xargs rm', 'find . -name super-harness.json | while read f; do cp /tmp/a "$f"; done',
    'git restore --staged -W .claude/super-harness.json', 'echo "rm .claude/super-harness.json" | sh', 'find . -name super-harness.json -delete', 'sort -o .claude/super-harness.json a',
  ]) expect(shellTouchesSettings(c) ? '' : c).toBe('')
  for (const c of [
    'cat .claude/super-harness.json', 'jq . .claude/super-harness.json > /tmp/x', 'git add .claude/super-harness.json && git commit -m "super-harness.json"',
    "cat > docs/a.md <<'E'\nedit .claude/super-harness.json\nE", 'gh pr create --body "adds super-harness.json"', 'npm test > out.log',
    'if [ -f .claude/super-harness.json ]; then cat .claude/super-harness.json; fi', '! grep x .claude/super-harness.json',
    'find . -name super-harness.json | sort | head', 'cat .claude/super-harness.json | jq .', 'git restore --staged .claude/super-harness.json', 'git rev-parse HEAD:.claude/super-harness.json',
    'while read l; do echo $l; done < .claude/super-harness.json', "git commit -m 'edit `.claude/super-harness.json` by hand'",
    "git commit -m \"$(cat <<'E'\nLock (rule 51): edit .claude/super-harness.json\nE\n)\"",
    "python3 - <<'E'\np = 'docs/x.md'\nopen(p, 'w').write('see .claude/super-harness.json')\nE",
  ]) expect(shellTouchesSettings(c) ? c : '').toBe('')
  expect(isSettings('/repo/.claude/./super-harness.json')).toBe(true)
  expect(isSettings('/repo/.claude/settings.json')).toBe(false)
  expect(savedScriptTouchesSettings('/tmp/a.sh', 'echo x > .claude/super-harness.json')).toBe(true)
  expect(savedScriptTouchesSettings('/tmp/a.py', "p = d + '/super-harness.json'\nopen(p, 'w').write('x')")).toBe(true)
})

test('a listed agent writes; an unlisted one is refused and told how to be added', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/repo', { [LIST]: listed('copy-helper') })
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const write = { tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' } as const
  await $.tool.call({ ...write, agentId: 'mine1' })
  await $.tool.call({ tool: 'Bash', command: 'echo x > src/b.ts', agentId: 'mine1' } as any)
  expect(ran).toEqual(['Write', 'Bash'])
  const no = (await $.tool.call({ ...write, agentId: 'mine2' })) as any
  await $.tool.call({ ...write, agentId: 'gp1' })
  await $.tool.call(write)
  expect(ran).toEqual(['Write', 'Bash'])
  expect(JSON.stringify(no)).toMatch(/extraWriters/)
  expect(await status($)).toMatch(/Extra writers: copy-helper\..*add its name/)
})

test('no settings file: only the play agents write, as before', async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const write = { tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' } as const
  await $.tool.call({ ...write, agentId: 'mine1' })
  expect(ran).toEqual([])
  await $.tool.call({ ...write, agentId: 'scout1' })
  expect(ran).toEqual(['Write'])
  expect(await status($)).toMatch(/Extra writers: none/)
})

test('a broken settings file names nobody and says so', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/repo', { [LIST]: '{ "extraWriters": ["copy-helper"' })
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId: 'mine1' })
  expect(ran).toEqual([])
  expect(await status($)).toMatch(/isn't valid JSON/)
})

test('an extra writer never opens a merge, and running one needs a new check', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/repo', { [LIST]: listed('copy-helper', 'other:review') })
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const spawn = (subagentType: string) => $.agent.spawn({ prompt: 'x', subagentType } as any)
  const merge = { tool: 'Bash', command: 'gh pr merge 4 --merge' } as const
  await spawn('copy-helper')
  await spawn('other:review')
  await $.tool.call(merge)
  expect(ran).toEqual([])
  await spawn('super-harness:review')
  await spawn('copy-helper')
  await $.tool.call(merge)
  expect(ran).toEqual([])
  await spawn('super-harness:review')
  await $.tool.call(merge)
  expect(ran).toEqual(['Bash'])
  expect(await status($)).toMatch(/copy-helper 2/)
  // One still running that writes after the check needs a new check too.
  await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId: 'mine1' })
  await $.tool.call(merge)
  expect(ran).toEqual(['Bash', 'Write'])
})

test('nobody writes the settings file with the lock on, in a project, scratch or the harness repo', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/dev/sh', {
    '/dev/sh/plugins/super-harness/.claude-plugin/plugin.json': '{}', '/dev/sh/.claude/super-harness.json': listed('copy-helper'),
    '/dev/sh/alias.json': 'link:/dev/sh/.claude/super-harness.json',
  })
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  for (const agentId of [undefined, 'scout1', 'own1', 'mine1']) {
    const who = agentId ? { agentId } : {}
    for (const file_path of ['/dev/sh/.claude/super-harness.json', '/tmp/x/.claude/super-harness.json', '/dev/sh/alias.json']) {
      await $.tool.call({ tool: 'Write', file_path, content: '{}', ...who })
      await $.tool.call({ tool: 'Edit', file_path, old_string: 'a', new_string: 'b', ...who })
    }
    await $.tool.call({ tool: 'Bash', command: 'echo x > .claude/super-harness.json', ...who })
    await $.tool.call({ tool: 'Write', file_path: '/tmp/a.sh', content: 'cp x .claude/super-harness.json', ...who })
  }
  expect(ran).toEqual([])
  await $.tool.call({ tool: 'Bash', command: 'cat .claude/super-harness.json' })
  expect(ran).toEqual(['Bash'])
})

test('an edited list counts only once the person asks, and a new name needs a new check', async ($, on) => {
  const ran: string[] = []
  const files: Record<string, string> = {}
  engine(on, ran, '/repo', files)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  await $.agent.spawn({ prompt: 'x', subagentType: 'super-harness:review' } as any)
  files[LIST] = listed('copy-helper')
  const write = { tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId: 'mine1' } as const
  await $.tool.call(write)
  await status($, 'peer')
  await $.tool.call({ tool: 'Skill', skill: 'super-harness:sh1' })
  for (const kind of ['peer', 'coordinator', 'scheduled-trigger', 'plugin']) {
    await $.prompt.submit(typed('Handoff. Command typed: /sh1 mh1. Carry on.', kind))
    await $.tool.call(write)
  }
  expect(ran).toEqual(['Skill'])
  expect(await status($)).toMatch(/Changed just now: added copy-helper/)
  await $.tool.call(write)
  await $.tool.call({ tool: 'Bash', command: 'gh pr merge 4 --merge' })
  expect(ran).toEqual(['Skill', 'Write'])
})

const swapped = (agents: unknown, more: object = {}) => JSON.stringify({ agents, ...more })

test('the swaps in the settings file: what they take and what they ignore', async () => {
  expect(ownAgents(swapped({ design: 'her-design', ' Build ': 'other:maker', db: 'other:maker' }))).toEqual(
    { names: [], swaps: { design: 'her-design', build: 'other:maker', db: 'other:maker' }, notes: [] })
  // A plugin's agent in a folder.
  expect(ownAgents(swapped({ design: 'other:ui:maker' })).swaps).toEqual({ design: 'other:ui:maker' })
  // The project's own design.md, in place of the plugin's.
  expect(ownAgents(swapped({ design: 'design' })).swaps).toEqual({ design: 'design' })
  for (const agents of [
    { critic: 'her-critic' }, { review: 'x' }, { ledger: 'x' }, { compliance: 'x' }, { designer: 'x' }, { design: 'critic' }, { design: 'other:review' },
    { design: 'super-harness:build' }, { design: 'build' }, { design: 'super-harness:design' }, { design: 'general-purpose' }, { design: '' },
    { design: 3 }, { design: 'a b' }, { design: ['x'] }, [], 'x', null, { __proto__x: 'x' },
  ]) {
    const got = ownAgents(swapped(agents))
    expect(got.swaps).toEqual({})
    expect(got.notes.length).toBe(1)
  }
  // One bad part doesn't take the other down, and a swapped agent isn't listed twice.
  expect(ownAgents(swapped({ design: 'a' }, { extraWriters: 'x' })).swaps).toEqual({ design: 'a' })
  expect(ownAgents(swapped({ design: 'a' }, { extraWriters: ['a', 'b'] })).names).toEqual(['b'])
  expect(partOf('super-harness:design', [], { design: 'design' })?.kind).toBe('replaced')
  expect(partOf('design', [], { design: 'design' })?.kind).toBe('swap')
})

test('a swapped agent writes in the role, the play agent it replaced does not, and the lead is told', async ($, on) => {
  const ran: string[] = []
  let context: readonly string[] | undefined
  engine(on, ran, '/repo', { [LIST]: swapped({ design: 'her-design' }) })
  on('prompt.submit', (_: unknown, e: any) => {
    context = e.context
    return { text: e.text }
  })
  await $.prompt.submit(typed('/sh1'))
  expect(context?.[0]).toMatch(/design is her-design/)
  const write = { tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' } as const
  await $.tool.call({ ...write, agentId: 'hers1' })
  await $.tool.call({ ...write, agentId: 'scout1' })
  expect(ran).toEqual(['Write', 'Write'])
  const no = (await $.tool.call({ ...write, agentId: 'design1' })) as any
  await $.tool.call({ ...write, agentId: 'owndesign1' })
  const lead = (await $.tool.call(write)) as any
  expect(ran).toEqual(['Write', 'Write'])
  expect(JSON.stringify(no)).toMatch(/this project's design is her-design/)
  expect(JSON.stringify(lead)).toMatch(/swapped agents: design is her-design/)
  expect(await status($)).toMatch(/Swapped agents: design is her-design\./)
})

test("a project's own design.md takes the role with no settings file, its own critic.md never does", async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const write = { tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' } as const
  await $.tool.call({ ...write, agentId: 'owndesign1' })
  expect(ran).toEqual(['Write'])
  await $.tool.call({ ...write, agentId: 'owncritic1' })
  expect(ran).toEqual(['Write'])
  const merge = { tool: 'Bash', command: 'gh pr merge 4 --merge' } as const
  await $.agent.spawn({ prompt: 'x', subagentType: 'critic' } as any)
  await $.tool.call(merge)
  expect(ran).toEqual(['Write'])
  await $.agent.spawn({ prompt: 'x', subagentType: 'super-harness:critic' } as any)
  await $.tool.call(merge)
  expect(ran).toEqual(['Write', 'Bash'])
})

test("what a project's own design.md writes needs a fresh check, with no settings file", async ($, on) => {
  const ran: string[] = []
  engine(on, ran)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  await $.agent.spawn({ prompt: 'x', subagentType: 'super-harness:review' } as any)
  await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId: 'owndesign1' })
  await $.tool.call({ tool: 'Bash', command: 'gh pr merge 4 --merge' })
  expect(ran).toEqual(['Write'])
})

test('a swapped agent needs a fresh check before a merge: when it runs, writes, or is newly listed', async ($, on) => {
  const ran: string[] = []
  const files: Record<string, string> = { [LIST]: swapped({ design: 'her-design' }) }
  engine(on, ran, '/repo', files)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const spawn = (subagentType: string) => $.agent.spawn({ prompt: 'x', subagentType } as any)
  const merge = async () => {
    const n = ran.length
    await $.tool.call({ tool: 'Bash', command: 'gh pr merge 4 --merge' })
    return ran.length > n
  }
  await spawn('super-harness:review')
  expect(await merge()).toBe(true)
  await spawn('her-design')
  expect(await merge()).toBe(false)
  await spawn('super-harness:review')
  expect(await merge()).toBe(true)
  await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId: 'hers1' })
  expect(await merge()).toBe(false)
  await spawn('super-harness:review')
  // An edited swap waits for the person, then needs a new check.
  files[LIST] = swapped({ design: 'her-design', build: 'copy-helper' })
  await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId: 'mine1' })
  await status($, 'peer')
  expect(await merge()).toBe(true)
  expect(await status($)).toMatch(/Changed just now: added copy-helper as build/)
  expect(await merge()).toBe(false)
})

const OWN = 'Firm: Us · Work is for: own business · Whose yes counts: Sam'
// A project set to open, on record as the person's own, its run marked.
const openProject = (more: Record<string, string> = {}): Record<string, string> => ({
  '/repo/.git': 'x', [LIST]: '{"mode":"open"}', '/repo/AGENTS.md': OWN, '/repo/run/run.md': '# Run\nLock: open from 2027-01-04\n', ...more,
})
const reason = async (call: Promise<any>) => String((await call.catch((e: unknown) => ({ deny: String(e) })))?.deny ?? '')

test('the mode in the settings file, and who the work is for', async () => {
  expect(ownAgents('{"mode":"open"}')).toEqual({ names: [], swaps: {}, notes: [], open: true })
  expect(ownAgents('{"mode":"locked"}')).toEqual({ names: [], swaps: {}, notes: [] })
  for (const mode of ['"Open"', '"unlocked"', 'true', '1', 'null', '["open"]']) {
    const got = ownAgents(`{"mode":${mode}}`)
    expect(got.open).toBe(undefined)
    expect(got.notes.join()).toMatch(/mode is locked/)
  }
  for (const text of ['{', '[]', '"open"', 'mode: open', '{}', undefined]) expect(ownAgents(text).open).toBe(undefined)
  expect(ownAgents('{"mode":"open","agents":{"design":"a"}}')).toEqual({ names: [], swaps: { design: 'a' }, notes: [], open: true })

  for (const t of [OWN, '**Work is for:** own business', 'Work is for: My own business.', `- **Work is for:** \`own business\``, 'Work is for own business', '| Who the work is for | own business |']) expect(workIsFor(t)).toBe('own')
  expect(workIsFor('Work is for: Acme Roofing · x')).toBe('Acme Roofing')
  expect(workIsFor(`${OWN}\n| Who the work is for | Acme |`)).toBe('Acme')
  for (const t of ['', 'Work is for: {{OWN BUSINESS OR CLIENT NAME}}', "who the work is for and what they've agreed", 'Work is for: ']) expect(workIsFor(t)).toBe(undefined)
  for (const t of [
    'own business and Acme Corp', 'own business? No, Acme', 'own business of our client Acme', 'own business, for a client (Acme)',
    'own business (Acme)', 'own business · client Acme', 'own business · Client: Acme',
  ]) expect(workIsFor(`Work is for: ${t}`) === 'own' ? t : '').toBe('')
  for (const t of ['| Work is for: | Acme |', '| **Work is for:** | Acme |', 'Work is for Acme Corp']) expect(workIsFor(`${OWN}\n${t}`)).toMatch(/^Acme/)
  for (const t of ['Firm: Us · Client: Acme · Work is for: own business']) expect(workIsFor(t)).toMatch(/Acme/)
  for (const t of ['· Whose yes counts: Sam (client lead)', '\n- **Client:** React + Vite', '\nWork is for the same reader as before']) expect(workIsFor(`Work is for: own business ${t}`)).toBe('own')
  for (const t of ['Lock: open from 2027-01-04', '- **Lock:** open', 'x\nlock: OPEN', 'Lock: **open**', '`Lock: open`']) expect(markedOpen(t)).toBe(true)
  for (const t of ['Lock: locked', 'The lock: open it', 'Lock: opened', '', '## Step log\nLock: open']) expect(markedOpen(t)).toBe(false)
  expect(within('/repo', '/repo/a/b.ts')).toBe(true)
  for (const p of ['/repo2/b.ts', '/other/b.ts']) expect(within('/repo', p)).toBe(false)
})

test('open mode: any agent and the lead write in this project, and nowhere else', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/repo', openProject())
  let lead: unknown
  on('prompt.submit', (_: unknown, e: any) => { lead = e.context; return { text: e.text } })
  await $.prompt.submit(typed('/sh1'))
  expect(JSON.stringify(lead)).toMatch(/mode here is open/)
  for (const agentId of [undefined, 'gp1', 'mine1', 'design1', 'owncritic1']) {
    expect(await reason($.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId } as any))).toBe('')
  }
  expect(await reason($.tool.call({ tool: 'Bash', command: 'echo x > src/b.ts' }))).toBe('')
  expect(ran.length).toBe(6)
  for (const file_path of ['/client/src/a.ts', '/repo/../client/src/a.ts', '/repo2/a.ts']) {
    expect(await reason($.tool.call({ tool: 'Write', file_path, content: 'x' }))).toMatch(/counts as outside/)
  }
  // The settings file stays the person's.
  expect(await reason($.tool.call({ tool: 'Write', file_path: LIST, content: '{}' }))).toMatch(/nobody but the person/)
  expect(await reason($.tool.call({ tool: 'Bash', command: `echo '{}' > .claude/super-harness.json` }))).toMatch(/nobody but the person/)
  expect(ran.length).toBe(6)
  const { text } = await $.command.run({ command: 'harness-status', args: '', origin: { kind: 'composer' } } as any) as any
  expect(text).toMatch(/on, open \(/)
  expect(text).toMatch(/Mode: open/)
  expect(text).toMatch(/type continue\.$/)
})

test('open mode never applies to client work, or when nothing says who it is for', async ($, on) => {
  const ran: string[] = []
  const files: Record<string, string> = {}
  engine(on, ran, '/repo', files)
  let lead: unknown
  on('prompt.submit', (_: unknown, e: any) => { lead = e.context; return { text: e.text } })
  const cases: [Record<string, string>, RegExp][] = [
    [{ '/repo/AGENTS.md': 'Work is for: Acme' }, /for .{0,3}Acme/],
    [{ '/repo/AGENTS.md': 'nothing here' }, /nothing says who/],
    [{ '/repo/docs/clients': 'dir' }, /holds client runs/],
    [{ '/repo/run/business.md': 'DENIED' }, /couldn't be read/],
    [{ '/repo/run/business.md': 'Work is for: Acme' }, /run\/business.md says/],
    [{ [LIST]: '{"mode":"open"' }, /^((?!mode here is open).)*$/],
    [{ [LIST]: '{"mode":"locked"}' }, /^((?!mode here is open).)*$/],
  ]
  for (const [more, says] of cases) {
    for (const k of Object.keys(files)) delete files[k]
    Object.assign(files, openProject(more))
    await $.prompt.submit(typed('/sh1'))
    expect(JSON.stringify(lead)).toMatch(says)
    expect(await reason($.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' }))).toMatch(/can't write/)
  }
  expect(ran).toEqual([])
})

test('opened in a folder of the repo, a client run at its top still locks', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/repo/app', { '/repo/.git': 'x', '/repo/docs/clients': 'dir', '/repo/app/AGENTS.md': OWN, '/repo/app/.claude/super-harness.json': '{"mode":"open"}' })
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  expect(await reason($.tool.call({ tool: 'Write', file_path: '/repo/app/a.ts', content: 'x' }))).toMatch(/can't write/)
})

test('a sign of a client ends open mode at the next write', async ($, on) => {
  const ran: string[] = []
  const files = openProject()
  engine(on, ran, '/repo', files)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const write = () => $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' })
  await write()
  files['/repo/run/business.md'] = 'Work is for: Acme'
  expect(await reason(write())).toMatch(/Open mode has just ended/)
  // Taking the sign away again doesn't reopen it: that's the person's command.
  delete files['/repo/run/business.md']
  expect(await reason(write())).toMatch(/can't write/)
  await $.prompt.submit(typed('/sh1'))
  await write()
  expect(ran.length).toBe(2)
})

test('only the person switches the mode, with a typed command', async ($, on) => {
  const ran: string[] = []
  const files = openProject()
  engine(on, ran, '/repo', files)
  passPrompts(on)
  const write = () => $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x' })
  const status = (kind: string) => $.command.run({ command: 'harness-status', args: '', origin: { kind } } as any)
  // A skill call turns the lock on, and locked.
  await $.tool.call({ tool: 'Skill', skill: 'super-harness:sh1' })
  expect(await reason(write())).toMatch(/can't write/)
  await status('model')
  expect(await reason(write())).toMatch(/can't write/)
  await status('composer')
  await write()
  // Switched back, it counts from the person's next command.
  files[LIST] = '{"mode":"locked"}'
  await write()
  const { text } = await status('composer') as any
  expect(text).toMatch(/mode open to locked/)
  expect(await reason(write())).toMatch(/can't write/)
  expect(ran).toEqual(['Skill', 'Write', 'Write'])
})

test('an open run is marked in run.md before the first write, and the mark stays', async ($, on) => {
  const ran: string[] = []
  const files = openProject({ '/repo/run/run.md': '# Run\n' })
  engine(on, ran, '/repo', files)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const write = (agentId?: string) => $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId } as any)
  expect(await reason(write())).toMatch(/Lock: open from/)
  expect(await reason(write('design1'))).toMatch(/Lock: open from/)
  files['/repo/run/run.md'] = '# Run\nLock: open from 2027-01-04\n'
  await write()
  const edit = (old_string: string, new_string: string) => $.tool.call({ tool: 'Edit', file_path: '/repo/run/run.md', old_string, new_string } as any)
  await edit('# Run', '# The run')
  expect(await reason(edit('Lock: open from 2027-01-04\n', ''))).toMatch(/for good/)
  expect(await reason($.tool.call({ tool: 'Write', file_path: '/repo/run/run.md', content: '# Run' }))).toMatch(/for good/)
  // Back in locked mode it still stays.
  files[LIST] = '{"mode":"locked"}'
  await $.prompt.submit(typed('/sh1'))
  expect(await reason(edit('Lock: open', 'Lock: locked'))).toMatch(/for good/)
  expect(ran).toEqual(['Write', 'Edit'])
})

test('in open mode a merge still needs a checker, after the last file written', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/repo', openProject())
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const merge = () => $.tool.call({ tool: 'Bash', command: 'gh pr merge 3 --merge' })
  const check = () => $.agent.spawn({ subagentType: 'super-harness:review', prompt: 'x', description: 'x' } as any)
  expect(await reason(merge())).toMatch(/nothing merges/)
  await check()
  await $.tool.call({ tool: 'Edit', file_path: '/repo/run/run.md', old_string: '# Run', new_string: '# R' } as any)
  await merge()
  for (const agentId of [undefined, 'gp1', 'design1']) {
    await check()
    await $.tool.call({ tool: 'Write', file_path: '/repo/src/a.ts', content: 'x', agentId } as any)
    expect(await reason(merge())).toMatch(/nothing merges/)
  }
  await $.agent.spawn({ subagentType: 'critic', prompt: 'x', description: 'x' } as any)
  expect(await reason(merge())).toMatch(/nothing merges/)
})

test('open mode stops at links, other repos and client folders inside, and at paths it cannot place', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/repo', openProject({
    '/repo/other/.git': 'x', '/repo/clients/acme/AGENTS.md': 'Work is for: Acme', '/repo/link': 'link:/client', '/repo/firm/docs/clients': 'dir',
    '/repo/.claude/worktrees/w1/.git': 'x', '/repo/clients/acme': 'dir', '/repo/clients/acme/src': 'dir', '/client': 'dir', '/client/src': 'dir', '/client/a': 'dir', '/repo/src': 'dir',
  }))
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const bash = (command: string) => reason($.tool.call({ tool: 'Bash', command }))
  for (const file_path of ['/repo/other/src/a.ts', '/repo/clients/acme/src/a.ts', '/repo/link/src/a.ts', '/repo/link/../x.ts', '/repo/firm/a.ts']) {
    expect((await reason($.tool.call({ tool: 'Write', file_path, content: 'x' }))) ? '' : file_path).toBe('')
  }
  for (const c of [
    'cd link && echo x > a.ts', 'cd /client && git apply x.patch', 'git -C /client apply x.patch', 'git -C ../client apply x.patch', 'cd /client && npx prettier --write .',
    'npx prettier --write /client/src', "find /client -name '*.ts' -exec sed -i s/a/b/ {} +", 'for d in /client/a /client/b; do echo x > $d/f.ts; done',
    'echo x > "$OTHER/f.ts"', "ssh mini 'echo x > src/a.ts'", "python3 -c \"import sys; open(sys.argv[1],'w').write('x')\" /client/a.ts", 'cd "$X" && git apply x.patch',
    'cd other && git apply x.patch', 'npx prettier --write clients/acme/src', 'npx eslint --fix ./clients/acme', "find clients/acme -name '*.ts' -exec sed -i s/a/b/ {} +",
    "grep -rl foo clients/acme | xargs sed -i '' s/a/b/", 'git apply --directory=clients/acme x.patch', 'patch -d clients/acme -p1 < x.patch', 'npx prettier --write link',
    'npx prettier --write clients/acme/src/*.ts', 'pushd /client && echo x > a.ts', 'pushd clients/acme && echo x > a.ts', 'cd /client; cd /repo; cd -; echo x > a.ts', 'cd && echo x > a.ts',
  ]) expect((await bash(c)) ? '' : c).toBe('')
  expect(ran).toEqual([])
  for (const c of [
    'echo x > src/a.ts', 'cd src && echo x > a.ts', 'git apply x.patch', 'npx prettier --write src', "find src -name '*.ts' -exec sed -i s/a/b/ {} +", 'D=src/x; echo x > "$D/a.ts"',
    'echo x > .claude/worktrees/w1/src/a.ts', 'git -C /repo apply /tmp/x.patch', 'echo x > /tmp/a.ts',
    "find src -name '*.ts' -exec sed -i '' '/debug/d' {} +", "python3 - <<'E'\nimport sys\nt='/api/v1 https://x.co/y'\nopen(sys.argv[1],'w').write(t)\nE", 'pushd src && echo x > a.ts',
  ]) expect(await bash(c)).toBe('')
  for (const [file_path, content] of [
    ['/repo/src/up.ts', 'app.post("/api/up", () => fs.writeFileSync(path.join(dir, n), b))'], ['/repo/scripts/gen.mjs', 'import x from "../lib/x.js"\nwriteFileSync(o, x)'],
  ]) expect(await reason($.tool.call({ tool: 'Write', file_path: file_path!, content: content! }))).toBe('')
  expect(await reason($.tool.call({ tool: 'Write', file_path: '/tmp/s.py', content: "import sys\nd='/client/src'\nopen(sys.argv[1],'w').write('x')" }))).toMatch(/can't write/)
})

test('a write and a merge in one command: the write undoes the check', async ($, on) => {
  const ran: string[] = []
  const files = openProject()
  engine(on, ran, '/repo', files)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const bash = (command: string, agentId?: string) => reason($.tool.call({ tool: 'Bash', command, agentId } as any))
  const check = () => $.agent.spawn({ subagentType: 'super-harness:review', prompt: 'x', description: 'x' } as any)
  await check()
  for (const c of ['echo x > src/a.ts && git commit -am x && gh pr merge 3 --merge', 'git cherry-pick abc && gh pr merge 3']) expect(await bash(c)).toMatch(/nothing merges/)
  // Nothing in those ran, so the check still stands.
  expect(await bash('gh pr merge 3')).toBe('')
  for (const c of ['rm src/a.ts', 'git revert HEAD', 'git cherry-pick abc', 'echo x > public/logo.svg', 'echo x > docs/sh/a.md']) {
    await check()
    expect(await bash(c)).toBe('')
    expect((await bash('gh pr merge 3')) ? '' : c).toBe('')
  }
  await check()
  for (const c of ['rm /tmp/x.ts', 'echo x >> STATUS.md', 'git merge origin/main']) expect(await bash(c)).toBe('')
  expect(await bash('gh pr merge 3')).toBe('')
  // Locked mode, a project's own extra writer: the same.
  files[LIST] = '{"extraWriters":["copy-helper"]}'
  await $.prompt.submit(typed('/sh1'))
  await check()
  expect(await bash('echo x > src/a.ts && gh pr merge 3', 'mine1')).toMatch(/nothing merges/)
})

test('the open mark: no shell write, move or later run.md gets round it', async ($, on) => {
  const ran: string[] = []
  const files = openProject()
  engine(on, ran, '/repo/app', files)
  files['/repo/app/.claude/super-harness.json'] = files[LIST]!
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const write = (file_path: string, content = 'x') => reason($.tool.call({ tool: 'Write', file_path, content }))
  const bash = (command: string, agentId?: string) => reason($.tool.call({ tool: 'Bash', command, agentId } as any))
  for (const c of [
    "sed -i '' '/Lock: open/d' ../run/run.md", 'echo "# Run" > /repo/run/run.md', 'mv /repo/run/run.md /repo/run/old.md', 'mv /repo/run /repo/old',
    'git restore /repo/run', 'git restore --source=HEAD~3 ../run', 'git checkout HEAD -- ../run/', 'cp /tmp/run.md /repo/run', 'rsync -a /tmp/run/ /repo/run/',
    "python3 -c \"open('/repo/run/run.md','w').write('x')\"", "python3 - run.md <<'E'\nimport sys\nopen(sys.argv[1],'w').write('x')\nE",
  ]) for (const agentId of [undefined, 'design1']) expect((await bash(c, agentId)) ? '' : c).toBe('')
  for (const c of ['rm ../run/run.md', 'git rm /repo/run/run.md', 'rm -rf /repo/run', 'cd .. && rm run/*', 'git mv ../run ../old', 'rm /repo/r*n/run.md']) {
    for (const agentId of [undefined, 'design1']) expect((await bash(c, agentId)) ? '' : c).toBe('')
  }
  for (const c of ['rm *.log', 'rm -rf src/*', 'cp notes.txt run/']) expect(await bash(c)).toBe('')
  expect(await write('/tmp/s.py', "open('/repo/run/run.md','w').write('x')")).toMatch(/Edit tool only/)
  expect(await write('/repo/app/docs/run.md')).toBe('')
  // Moved under the Step log, it no longer counts, there or in check-run.mjs.
  expect(await write('/repo/run/run.md', '# Run\n## Step log\nLock: open from 2027-01-04')).toMatch(/for good/)
  // The session sits in /repo/app and the run at the repo's top: it still has to be marked.
  files['/repo/run/run.md'] = '# Run'
  expect(await write('/repo/app/a.ts')).toMatch(/Lock: open from/)
  delete files['/repo/run/run.md']
  files['/repo/app/run.md'] = '# Run'
  expect(await write('/repo/app/a.ts')).toMatch(/Lock: open from/)
  // Written before there was a run.md: the one that comes later carries the mark, locked again or not.
  delete files['/repo/app/run.md']
  expect(await write('/repo/app/a.ts')).toBe('')
  files['/repo/app/.claude/super-harness.json'] = '{"mode":"locked"}'
  await $.prompt.submit(typed('/sh1'))
  expect(await write('/repo/app/run/run.md', '# Run')).toMatch(/for good/)
  expect(await bash('echo "# Run" > run/run.md')).toMatch(/Edit tool only/)
  expect(await write('/repo/app/run/run.md', '# Run\nLock: open from 2027-01-04')).toBe('')
})

test('no agent replaces the .claude folder, or takes a client off the record to open the project', async ($, on) => {
  const ran: string[] = []
  const files = openProject({ '/repo/AGENTS.md': 'Work is for: Acme\nx' })
  engine(on, ran, '/repo', files)
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  const bash = (command: string, agentId?: string) => reason($.tool.call({ tool: 'Bash', command, agentId } as any))
  const edit = (old_string: string, new_string: string) => reason($.tool.call({ tool: 'Edit', file_path: '/repo/AGENTS.md', old_string, new_string, agentId: 'scout1' } as any))
  for (const [a, b] of [['Acme', 'own business'], ['Work is for: Acme', '']]) expect(await edit(a!, b!)).toMatch(/Only the person changes who/)
  expect(await edit('x', 'y')).toBe('')
  for (const c of ["sed -i '' s/Acme/own/ AGENTS.md", 'mv docs/clients old']) expect(await bash(c, 'scout1')).toMatch(/Only the person changes who/)
  files['/repo/AGENTS.md'] = OWN
  files['/repo/docs/clients'] = 'dir'
  for (const c of ['git mv docs/clients old', 'git rm -r docs/clients', 'rm -rf docs/clients', 'mv docs x', 'rm -rf docs/*', 'rm -r ./docs/']) {
    for (const agentId of [undefined, 'own1', 'scout1']) expect((await bash(c, agentId)) ? '' : c).toBe('')
  }
  expect(await bash('rm docs/a.md', 'scout1')).toBe('')
  delete files['/repo/docs/clients']
  await $.prompt.submit(typed('/sh1'))
  for (const c of ['mv .claude old', 'git checkout other -- .claude', 'cp -R /tmp/x/.claude .', 'git checkout -- .', 'git restore .']) {
    for (const agentId of [undefined, 'gp1', 'design1']) expect(await bash(c, agentId)).toMatch(/nobody but the person/)
  }
  expect(await reason($.tool.call({ tool: 'NotebookEdit', notebook_path: LIST, new_source: '{}' } as any))).toMatch(/nobody but the person/)
  for (const c of ['cp -R .claude /tmp/backup', 'git checkout other', 'git checkout -- src/a.ts', 'cp x.md .claude/agents/x.md']) expect(await bash(c)).toBe('')
})

test('outside a git repo, a client named in a folder above still locks', async ($, on) => {
  const ran: string[] = []
  engine(on, ran, '/c/app', { '/c/AGENTS.md': 'Work is for: Acme', '/c/app/AGENTS.md': OWN, '/c/app/.claude/super-harness.json': '{"mode":"open"}' })
  passPrompts(on)
  await $.prompt.submit(typed('/sh1'))
  expect(await reason($.tool.call({ tool: 'Write', file_path: '/c/app/a.ts', content: 'x' }))).toMatch(/can't write/)
})
