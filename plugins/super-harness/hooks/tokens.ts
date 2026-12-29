// Fewer tokens re-read (rule 52). Pure functions: register.tsx wires them to the engine.
//   - CARRY: what a compaction keeps, so compacting early loses nothing that matters.
//   - card(): a short resume card from run.md, added to the first prompt of a fresh chat, so
//     `/clear` at a STOP costs nothing and the new chat doesn't re-read the play to find its place.
//   - trim(): long command output keeps its start and end.

/** Where a run's log can sit, from the project root (uh-scan.mjs looks in the same places). */
export const RUN_LOGS = ['run/run.md', 'run.md', 'docs/sh/runs/own/run.md']
/** The firm's client runs: docs/clients/<slug>/run.md. */
export const CLIENT_RUNS = 'docs/clients'

export const CARRY = [
  'This chat runs the Super Harness. Keep, word for word where you can:',
  'the run folder and its run.md path; the step in progress and who writes and checks it;',
  'every open question with its number and default, and every answer given (numbers, LO, DQ);',
  'gates waiting on the person and what each needs; branches, PR numbers and the stage each reached (N/4);',
  'files written this chat and their paths; the harness lock state and mode.',
  'Drop: play text already read (the step file, rules, registry), tool output, agent reports already',
  'logged in run.md, and progress chatter. A fact that is in run.md needs only its pointer.',
].join(' ')

/** Most characters a card may take: about 400 tokens. */
const CARD_MAX = 1600

/** The rows of a markdown table under a heading, header and rule rows left out. */
function rowsUnder(text: string, heading: RegExp): string[] {
  const lines = text.split('\n')
  const at = lines.findIndex(l => /^#{1,4}\s/.test(l) && heading.test(l))
  if (at < 0) return []
  const out: string[] = []
  for (const l of lines.slice(at + 1)) {
    if (/^#{1,4}\s/.test(l)) break
    if (/^\|/.test(l) && !/^\|[\s|:-]+\|\s*$/.test(l)) out.push(l.trim())
  }

  return out.slice(1)
}

const short = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)

/**
 * The resume card for a fresh chat, from one run.md, or undefined when it holds nothing to resume.
 * `path` is how the card names the file.
 */
export function card(path: string, text: string): string | undefined {
  const steps = rowsUnder(text, /step log/i)
  const now = text.split('\n').filter(l => /current step/i.test(l) && !/^#/.test(l)).map(l => short(l.trim(), 200))
  const open = rowsUnder(text, /open questions/i).filter(r => /\|\s*(open|LO)\s*\|/i.test(r))
  if (steps.length === 0 && now.length === 0 && open.length === 0) return undefined
  const parts = [
    `Super Harness resume card (rule 52). The run log is ${path}: resume from it.`,
    'Read its current step and § Open questions, then only the step file you need. Don\'t re-read the play or repeat what the log already says.',
    ...now.slice(0, 3),
    ...(steps.length ? [`Last Step log row: ${short(steps[steps.length - 1], 400)}`] : []),
    `Open questions: ${open.length}${open.length ? ` (${open.slice(0, 5).map(r => short(r.split('|')[1]?.trim() ?? '', 12)).join(', ')})` : ''}.`,
  ]

  return short(parts.join('\n'), CARD_MAX)
}

/** Output over this many characters keeps its start and end. */
export const TRIM_AT = 20_000
const HEAD = 6_000
const TAIL = 10_000

/** Long command output cut to its start and end, with a line saying how to read the middle. */
export function trim(out: string): string {
  if (out.length <= TRIM_AT) return out
  const cut = out.length - HEAD - TAIL

  return `${out.slice(0, HEAD)}\n\n[Super Harness: ${cut.toLocaleString('en-US')} characters cut from the middle to save tokens (rule 52). To read them, run the command again into a file and read the part you need.]\n\n${out.slice(-TAIL)}`
}
