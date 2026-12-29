import { expect, test } from 'claude-code/testing'

import { card, CARRY, trim, TRIM_AT } from '../hooks/tokens'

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
  expect(c).toContain('Open questions: 2 (1, 3)')
  expect(c.length).toBeLessThanOrEqual(1600)
})

test('a run.md with nothing in it gives no card', () => {
  expect(card('run.md', '# Run\n\nNotes only.\n')).toBeUndefined()
})

test('short output is left alone, long output keeps its start and end', () => {
  expect(trim('ok\n')).toBe('ok\n')
  const long = `START${'x'.repeat(TRIM_AT * 2)}END`
  const out = trim(long)
  expect(out.startsWith('START')).toBe(true)
  expect(out.endsWith('END')).toBe(true)
  expect(out.length).toBeLessThan(17_000)
  expect(out).toContain('characters cut from the middle')
})

test('compaction keeps the run state and drops the play text', () => {
  expect(CARRY).toContain('open question')
  expect(CARRY).toContain('run.md')
  expect(CARRY).toContain('Drop: play text')
})
