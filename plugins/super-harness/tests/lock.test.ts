import { expect, test } from 'claude-code/testing'

import { commandIn, isShippingMerge, leadMayWrite, rosterName, shellWrites } from '../hooks/lock'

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
    'grab all recent emails and pull in docs / updates to crm and Kaynas + trevors /zgo and /sh1 on all',
    'pull them into production, use the super harness',
  ]) expect(commandIn(t) !== undefined).toBe(true)
  for (const t of [
    'fix the button', 'how up to date is the super harness', 'see play/sh1/README.md', 'docs/uh/x.md',
    '<pasted_content id="1">/sh1</pasted_content> what is this',
  ]) expect(commandIn(t)).toBe(undefined)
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
  for (const p of ['docs/scope.md', 'src/run.ts', '/tmp/../Users/x/scope.md', 'CALL-NOTES.md', 'docs/prerun.md']) {
    expect(leadMayWrite(p)).toBe(false)
  }
  expect(isShippingMerge('gh pr merge 12 --merge')).toBe(true)
  expect(isShippingMerge('git -C x merge --no-ff feature')).toBe(true)
  expect(isShippingMerge('git fetch && git merge origin/main')).toBe(false)
  expect(isShippingMerge('git merge-base a b')).toBe(false)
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
