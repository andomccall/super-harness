import { expect, test } from 'claude-code/testing'

import {
  commandIn, handoffCommand, isShippingMerge, leadMayWrite, rosterName, savedScriptWrites, shellWrites,
} from '../hooks/lock'

const AGENTS = [
  { id: 'scout1', type: 'super-harness:scout' },
  { id: 'own1', type: 'build' },
  { id: 'gp1', type: 'general-purpose' },
]
// What stands for the engine beneath the plugin. `ran` lists the tool calls that got through.
const engine = (on: any, ran: string[], cwd = '/repo', files: Record<string, string> = {}) => {
  on('command.register', () => ({ value: { command: 'x' } }))
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('session.cwd', () => ({ value: cwd }))
  on('agent.list', () => ({ value: AGENTS }))
  on('agent.spawn', () => ({ model: 'm', agentId: 'new' }))
  on('env.get', () => ({ value: '/Users/me' }))
  on('ui.toast', () => ({ value: undefined }))
  on('fs.read', (_: unknown, e: any) => {
    const text = files[e.path]
    if (text === undefined) throw new Error('ENOENT')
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
  expect(context?.[0]).toMatch(/\/play\/step-registry\.md/)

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
