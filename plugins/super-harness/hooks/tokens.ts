// Fewer tokens re-read (rule 52). Pure functions: register.tsx wires them to the engine.
//   - CARRY: what a compaction keeps, so compacting early loses nothing that matters.
//   - card(): a short resume card from run.md, added to the first prompt of a fresh chat, so
//     `/clear` after a STOP's answers costs nothing and the new chat doesn't re-read the play.
// Long command output is the engine's: past about 30KB it saves the output to a file and shows a
// 2KB preview, which beats any cut a hook could make.

/** Where a run's log can sit, from the project root (uh-scan.mjs looks in the same places). */
export const RUN_LOGS = ['run/run.md', 'run.md', 'docs/sh/runs/own/run.md']
/** The firm's client runs: docs/clients/<slug>/run.md. */
export const CLIENT_RUNS = 'docs/clients'

export const CARRY = [
  'This chat runs the Super Harness. Keep, word for word where you can:',
  'the run folder and its run.md path; the step in progress and who writes and checks it;',
  'every open question with its number and default, and every answer given (numbers, LO, DQ);',
  'gates waiting on the person and what each needs; branches, PR numbers and the stage each reached (N/4);',
  'files written this chat and their paths; the harness lock state and mode; any Ngo the person typed.',
  'Drop: play text already read (the step file, rules, registry), tool output, agent reports already',
  'logged in run.md, and progress chatter. A fact that is in run.md needs only its pointer.',
].join(' ')

/** Most characters a card may take: about 500 tokens. */
const CARD_MAX = 2000

type Table = { head: string[]; rows: string[][] }

/** A table row's cells; an escaped pipe (`\|`) stays inside its cell. */
const cellsOf = (l: string): string[] =>
  l.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/).map(c => c.trim())
const isRule = (l: string) => /^\|[\s|:-]+\|\s*$/.test(l)
const level = (l: string) => /^(#{1,6})\s/.exec(l)?.[1]?.length ?? 0

/** Every table in the text, or only those under the first heading matching `heading` (its sub-headings included). */
function tables(text: string, heading?: RegExp): Table[] {
  let lines = text.split('\n')
  if (heading) {
    const at = lines.findIndex(l => level(l) > 0 && heading.test(l))
    if (at < 0) return []
    const top = level(lines[at] ?? '')
    const end = lines.findIndex((l, i) => i > at && level(l) > 0 && level(l) <= top)
    lines = lines.slice(at + 1, end < 0 ? undefined : end)
  }
  const out: Table[] = []
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i] ?? ''
    if (!l.startsWith('|') || !isRule(lines[i + 1] ?? '')) continue
    const t: Table = { head: cellsOf(l), rows: [] }
    for (i += 2; i < lines.length && (lines[i] ?? '').startsWith('|'); i++) t.rows.push(cellsOf(lines[i] ?? ''))
    out.push(t)
  }

  return out
}

const short = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)
const col = (t: Table, name: RegExp) => t.head.findIndex(h => name.test(h))

/** An open, late or left open question, as check-run.mjs reads the State cell. */
const stillOpen = (state: string) => /^(open|late|lo)\b/i.test(state) || /\blate\b/i.test(state)

/**
 * The resume card for a fresh chat, from one run.md, or undefined when it holds nothing to resume.
 * `path` is how the card names the file.
 */
export function card(path: string, text: string): string | undefined {
  const now: string[] = text
    .split('\n')
    .filter(l => /^current step\s*:/i.test(l.trim()))
    .map(l => short(l.trim(), 200))
  // The harness command the person typed and any Ngo with it (rule 52c): the fresh chat types it again.
  // run.md keeps one of each; should an old one linger, the last is the one in force, and a Go above
  // the last Command belongs to an earlier command, so it isn't shown.
  const lines = text.split('\n').map(l => l.trim())
  const lastAt = (r: RegExp) => lines.reduce((at, l, i) => (r.test(l) ? i : at), -1)
  const command = lastAt(/^command\s*:/i)
  const go = lastAt(/^go\s*:/i)
  const typed: string[] = [command, go > command ? go : -1].filter(i => i >= 0).map(i => short(lines[i] ?? '', 200))
  for (const t of tables(text)) {
    const c = col(t, /current step/i)
    if (c < 0) continue
    for (const r of t.rows) now.push(short(`Current step: ${r.length > 1 && c > 0 ? `${r[0]}: ` : ''}${r[c] ?? ''}`, 200))
  }
  const log = tables(text, /step log/i).flatMap(t => t.rows)
  const last = log[log.length - 1]
  const open: string[] = []
  for (const t of tables(text, /open questions/i)) {
    const s = col(t, /^state$/i)
    const q = col(t, /question/i)
    const d = col(t, /default/i)
    if (s < 0) continue
    for (const r of t.rows) {
      if (!stillOpen(r[s] ?? '')) continue
      open.push(short(`${r[0]}: ${q < 0 ? '' : r[q]}${d < 0 ? '' : ` (default: ${r[d]})`} [${r[s]}]`, 180))
    }
  }
  if (!last && now.length === 0 && open.length === 0 && typed.length === 0) return undefined
  const parts = [
    `Super Harness resume card (rule 52). The run log is ${path}: resume from it.`,
    "Read its current step and § Open questions there, then only the step file you need. Don't re-read the play or repeat what the log already says.",
    ...now.slice(0, 4),
    ...typed,
    ...(last ? [`Last Step log row: ${short(last.join(' | '), 400)}`] : []),
    `Open questions: ${open.length}.`,
    ...open.slice(0, 5),
    ...(open.length > 5 ? [`(${open.length - 5} more in run.md)`] : []),
  ]

  return short(parts.join('\n'), CARD_MAX)
}

/** Several client runs and nothing to choose by: name them, so the lead asks which or reads the one it's on. */
export function pick(paths: readonly string[]): string {
  return `Super Harness (rule 52): this project holds ${paths.length} runs: ${paths.join(', ')}. Open only the run.md of the run you're on; ask which if the prompt doesn't say.`
}
