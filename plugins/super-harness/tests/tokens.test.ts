import { expect, test } from 'claude-code/testing'

import { card, CARRY, pick } from '../hooks/tokens'

const RUN = `# Run: Acme

Current step: SH1 mh2.3 (design)

## Open questions

| # | Topic | Question | Default | State |
|---|---|---|---|---|
| 1 | Sales | Which rep view first? | the list | open |
| 2 | Ops | Keep the old export? | yes | answered |
| 3 | Ops | Photo limit? | 20 | LO |

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2027-01-04 | 14:05 | 14:31 | UH0.7 | \`design\` | \`directions\` | \`critic\` · r1 pass | none | \`directions.md\` |
| 2027-01-05 | 09:00 | 09:40 | SH1 mh2.2 | \`design\` | \`directions\` | \`critic\` · r1 pass | none | \`design.md\` |
`

test('the card points at run.md and carries only where the run stands', () => {
  const c = card('docs/clients/acme/run.md', RUN)!
  expect(c).toContain('docs/clients/acme/run.md')
  expect(c).toContain('Current step: SH1 mh2.3')
  expect(c).toContain('SH1 mh2.2')
  expect(c).not.toContain('UH0.7')
  expect(c).toContain('Open questions: 2.')
  expect(c).toContain('1: Which rep view first? (default: the list) [open]')
  expect(c).toContain('3: Photo limit? (default: 20) [LO]')
  expect(c).not.toContain('Keep the old export')
  expect(c.length).toBeLessThanOrEqual(1600)
})

test('a run.md with nothing in it gives no card', () => {
  expect(card('run.md', '# Run\n\nNotes only.\n')).toBeUndefined()
})

test('compaction keeps the run state and drops the play text', () => {
  expect(CARRY).toContain('open question')
  expect(CARRY).toContain('run.md')
  expect(CARRY).toContain('Drop: play text')
})

const PLAY = `# Run

## Mode

| Harness | Current step |
|---|---|
| SH1 | mh3.1 |
| SH2 | mh1.2 |

## Open questions

| # | Topic | Question | Default | State |
|---|---|---|---|---|
| 4 | Ops | Late one? | no | late |
| 5 | Ops | Both? | yes | open, late |
| 6 | Ops | Left open? | x | LO (2027-01-04) |
| 7 | Ops | Done? | y | answered |

## Step log

### January

| Date | Step | Writer |
|---|---|---|
| 2027-01-04 | SH1 mh2.4 | \`design\` |

### February

| Date | Step | Writer |
|---|---|---|
| 2027-02-01 | SH1 mh3.0 | \`build\` |
`

test('the card reads the Mode table, every open state and a Step log in sub-sections', () => {
  const c = card('run/run.md', PLAY)!
  expect(c).toContain('Current step: SH1: mh3.1')
  expect(c).toContain('Current step: SH2: mh1.2')
  expect(c).toContain('Open questions: 3.')
  expect(c).toContain('[LO (2027-01-04)]')
  expect(c).not.toContain('Done?')
  expect(c).toContain('SH1 mh3.0')
  expect(pick(['docs/clients/a/run.md', 'docs/clients/b/run.md'])).toContain('2 runs')
})

// The engine beneath: a project root with these files; /repo/docs/clients holds these folders.
const engine = (on: any, files: Record<string, string>, cwd = '/repo', said: { context?: readonly string[] }) => {
  on('session.root', () => ({ value: '/repo' }))
  on('session.cwd', () => ({ value: cwd }))
  on('session.messages', () => ({ value: [] }))
  on('fs.exists', (_: unknown, e: any) => ({ value: files[e.path] !== undefined }))
  on('fs.read', (_: unknown, e: any) => {
    if (files[e.path] === undefined) throw new Error('ENOENT')
    return { value: files[e.path] }
  })
  on('fs.list', (_: unknown, e: any) => {
    const kids = [...new Set(Object.keys(files).filter(f => f.startsWith(`${e.path}/`)).map(f => f.slice(e.path.length + 1).split('/')[0]))]
    if (!kids.length) throw new Error('ENOENT')
    return { value: kids.map(name => ({ name, kind: 'dir', size: 0, mtimeMs: 1, isLink: false })) }
  })
  on('prompt.submit', (_: unknown, e: any) => {
    said.context = e.context
    return { text: e.text }
  })
}
const typed = (text: string) => ({ text, wait: false, origin: { kind: 'composer' } }) as any

test('a fresh chat in a project with one client run gets that run\'s card', async ($, on) => {
  const said: { context?: readonly string[] } = {}
  engine(on, { '/repo/docs/clients/acme/run.md': RUN }, '/repo', said)
  await $.prompt.submit(typed('where are we?'))
  expect(said.context?.join('\n')).toContain('docs/clients/acme/run.md')
})

test('with two client runs, the one the session sits in wins; at the root, both are named', async ($, on) => {
  const said: { context?: readonly string[] } = {}
  const files = { '/repo/docs/clients/acme/run.md': RUN, '/repo/docs/clients/bolt/run.md': PLAY }
  engine(on, files, '/repo/docs/clients/bolt/src', said)
  await $.prompt.submit(typed('carry on'))
  expect(said.context?.join('\n')).toContain('docs/clients/bolt/run.md')
  expect(said.context?.join('\n')).not.toContain('acme')
})
