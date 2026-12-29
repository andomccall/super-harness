// The harness lock, the part with no engine in it: what turns it on, whose writes count, and
// which files the lead may still write. register.tsx wires it to the session. Rule 51.

/** The play's own agents. A project's own writer of the same name counts; its own checker never does (rule 38). */
export const ROSTER = [
  'scout', 'design', 'marketer', 'operator', 'goals', 'build', 'db', 'review', 'critic',
  'ledger', 'compliance', 'observer', 'sweep',
]
const CHECKERS = ['review', 'critic', 'ledger', 'compliance']
const CODERS = ['build', 'db']
const RUN_SKILLS = ['uh', 'sh1', 'sh2', 'sh3', 'sh4', 'trueup']

/**
 * The play agent a type names, or undefined for any other (general-purpose, a fork, ...). A checker is only ever the
 * plugin's own: a project's `critic` would let the writer's side grade itself.
 */
export function rosterName(type: string | undefined): string | undefined {
  if (!type) return undefined
  const parts = type.split(':')
  const name = parts[parts.length - 1] ?? ''
  if (parts.length > 1 && parts[0] !== 'super-harness') return undefined
  if (parts.length === 1 && CHECKERS.includes(name)) return undefined
  return ROSTER.includes(name) ? name : undefined
}

/** Where a project names its own agents: extra writers, and the ones that take a role. Only the person edits it (rule 51). */
export const SETTINGS = '.claude/super-harness.json'
const SETTINGS_NAME = 'super-harness.json'
// Claude Code's own agents. One of these listed would let the lead hand every step to a helper.
const BUILT_IN = [
  'claude', 'claude-code-guide', 'explore', 'fork', 'general-purpose', 'output-style-setup', 'plan',
  'statusline-setup', 'teammate', 'web-fetch', 'worker',
]

/** The roles a project may give to its own agent: every one that isn't a checker. check-run.mjs keeps the same list. */
export const SWAPPABLE = ROSTER.filter(x => !CHECKERS.includes(x))

/** `swaps` is role to agent: `{ design: 'her-agent' }`. `open` is there only when the file asks for open mode. */
export type OwnAgents = { names: string[]; swaps: Record<string, string>; notes: string[]; open?: true }

/** The project's own agents from the settings file's text; anything wrong with it is a note, never a throw. */
export function ownAgents(text: string | undefined): OwnAgents {
  if (text === undefined) return { names: [], swaps: {}, notes: [] }
  const broken = (why: string): OwnAgents =>
    ({ names: [], swaps: {}, notes: [`${SETTINGS} ${why}, so there are no extra writers or swapped agents, and the mode is locked.`] })
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return broken("isn't valid JSON")
  }
  const { extraWriters, agents, mode } = (typeof data === 'object' && data !== null ? data : {}) as { extraWriters?: unknown; agents?: unknown; mode?: unknown }
  if (extraWriters === undefined && agents === undefined && mode === undefined) return broken('has no "mode", "agents" or "extraWriters" in it')
  const names: string[] = []
  const notes: string[] = []
  if (mode !== undefined && mode !== 'open' && mode !== 'locked') notes.push(`"mode" in ${SETTINGS} is neither "locked" nor "open", so the mode is locked.`)
  const swaps = readSwaps(agents, notes)
  let list: string[] = []
  if (Array.isArray(extraWriters) && extraWriters.every((x): x is string => typeof x === 'string')) list = extraWriters
  else if (extraWriters !== undefined) notes.push(`"extraWriters" in ${SETTINGS} isn't a list of agent names, so there are no extra writers.`)
  for (const name of new Set(list.map(x => x.trim()).filter(x => x !== ''))) {
    const parts = name.toLowerCase().split(':')
    const last = parts[parts.length - 1]!.trim()
    const own = parts.length === 1 || parts[0] === 'super-harness'
    if (CHECKERS.includes(last) || (own && ROSTER.includes(last))) notes.push(`"${name}" in ${SETTINGS} is ignored: it's a play agent's or a checker's name.`)
    else if (BUILT_IN.includes(name.toLowerCase())) notes.push(`"${name}" in ${SETTINGS} is ignored: Claude's own agents can't be extra writers.`)
    else if (!Object.values(swaps).includes(name)) names.push(name)
  }
  return { names, swaps, notes, ...(mode === 'open' ? { open: true as const } : {}) }
}

/**
 * Who a project file says the work is for, from its "Work is for" lines: 'own', what it says instead, or undefined when it
 * doesn't say. Only the exact words "own business", on a line that names no client, count as own; anything else is a
 * client. check-run.mjs reads it the same way.
 */
export function workIsFor(text: string): string | undefined {
  let own: string | undefined
  for (const raw of text.split('\n')) {
    const line = raw.replace(/[*_`]/g, '')
    // With a ":" or "|" after it anywhere in a line; with neither, only where it opens the line.
    const m = line.match(/\bwork is for\s*[:|][\s:|]*([^·|]*)(.*)/i) ?? line.match(/^[\s|>#-]*work is for\s+([^·|]*)(.*)/i)
    const who = m?.[1]!.trim() ?? ''
    if (!m || who === '' || who.includes('{{')) continue
    // Prose with no colon: a name opens with a capital.
    if (!/\bwork is for\s*[:|]/i.test(line) && !/^(?:[A-Z0-9]|(?:my |our |your )?own business)/.test(who)) continue
    if (!/^(?:(?:my|our|your) )?own business[.!]?$/i.test(who)) return who
    if (line.split(/[·|]/).some(x => /^\s*(?:the )?client\b/i.test(x))) return line.trim()
    own = 'own'
  }
  return own
}

/** The mark an open run carries in its run.md for good, on a line of its own above § Step log: "Lock: open from 2027-01-04". */
export const markedOpen = (text: string): boolean =>
  /^\s*(?:[-*]\s+)?lock:\s*open\b/im.test(text.split(/^## Step log/m)[0]!.replace(/[*_`]/g, ''))

/** Whether a full path is a folder or sits in it. */
export const within = (folder: string, path: string): boolean => `${path}/`.startsWith(`${folder.replace(/\/+$/, '')}/`)

/** The "agents" part: a role to the project's own agent for it. */
function readSwaps(agents: unknown, notes: string[]): Record<string, string> {
  const swaps: Record<string, string> = {}
  if (agents === undefined) return swaps
  if (typeof agents !== 'object' || agents === null || Array.isArray(agents)) {
    notes.push(`"agents" in ${SETTINGS} isn't a list of roles and agent names, so nothing is swapped.`)
    return swaps
  }
  for (const [key, value] of Object.entries(agents)) {
    const role = key.trim().toLowerCase()
    const name = typeof value === 'string' ? value.trim() : ''
    const ignored = (why: string): void => { notes.push(`"${key}" in ${SETTINGS} isn't swapped: ${why}`) }
    const parts = name.toLowerCase().split(':')
    const last = parts[parts.length - 1]!.trim()
    const own = parts.length === 1 || parts[0] === 'super-harness'
    if (CHECKERS.includes(role)) ignored("the play's checkers stay its own.")
    else if (!SWAPPABLE.includes(role)) ignored(`it's no role. The roles are ${SWAPPABLE.join(', ')}.`)
    else if (!/^[\w.-]+(?::[\w.-]+)*$/.test(name)) ignored('it needs one agent name, as Claude Code lists it.')
    else if (CHECKERS.includes(last)) ignored(`"${name}" is a checker's name, and a writer never checks.`)
    // `"design": "design"` is the project's own design.md, in place of the plugin's.
    else if (own && ROSTER.includes(last) && name !== role) ignored(`"${name}" is a play agent's name.`)
    else if (BUILT_IN.includes(name.toLowerCase())) ignored(`"${name}" is one of Claude's own agents.`)
    else if (swaps[role] !== undefined && swaps[role] !== name) ignored('it is listed twice; the first one counts.')
    else swaps[role] = name
  }
  return swaps
}

/**
 * What an agent type is in this project: a play agent, one the project swapped in for a role, an extra writer, or a play
 * agent whose role was swapped away. Undefined for any other. `name` is what the count of agents goes by.
 */
export type Part = { kind: 'play' | 'swap' | 'extra' | 'replaced'; name: string }
export function partOf(type: string | undefined, extra: readonly string[] = [], swaps: Readonly<Record<string, string>> = {}): Part | undefined {
  if (!type) return undefined
  if (Object.values(swaps).includes(type)) return { kind: 'swap', name: type }
  const play = rosterName(type)
  if (play) return { kind: swaps[play] === undefined ? 'play' : 'replaced', name: play }
  return extra.includes(type) ? { kind: 'extra', name: type } : undefined
}

/** Whether what this agent writes needs a new check: the project's own, its same-named `design.md` included (no plugin prefix). */
export const isOwn = (type: string | undefined, part: Part | undefined): boolean =>
  part !== undefined && (part.kind === 'swap' || part.kind === 'extra' || (part.kind === 'play' && !type?.includes(':')))

/** The settings file, by any path: no other file has its name. */
export const isSettings = (path: string): boolean => {
  const parts = path.replace(/^['"]|['"]$/g, '').split('/').filter(x => x !== '' && x !== '.')
  return parts[parts.length - 1]?.toLowerCase() === SETTINGS_NAME
}
const names = (text: string): boolean => text.toLowerCase().includes(SETTINGS_NAME)

export const isChecker = (name: string): boolean => CHECKERS.includes(name)
export const isCoder = (name: string): boolean => CODERS.includes(name)

export function runSkill(skill: string): string | undefined {
  const name = skill.replace(/^super-harness:/, '')
  return RUN_SKILLS.includes(name) ? name : undefined
}

const SLASH = /(?:^|[\s(,`"'])\/(?:super-harness:)?(uh|sh[1-4]|trueup)(?![\w/-]|\.\w+\/)/i
const NAME = '(uh(?:0(?:\\.\\d)?)?|sh[1-4]|(?:super|ultra)[ -]?harness|true-?up)'
// After the name, an instruction ends or says where: "SH1 to mh2", not "the super harness readme".
const AFTER =
  '(?=\\s*(?:$|[.,;!?()\\[`"\']|:(?!\\w)|(?:to|on|through|for|from|in|here|now|go|again|with|and|then|please|pls|plugin|mh[1-4]|d[1-4])\\b))'
const SPOKEN = [
  new RegExp(`\\b(?:run|re-?run|push|take|start|continue|resume|use|do|apply)\\s+(?:(?:the|this|it|them|these|all|all of it|everything)\\s+)?(?:(?:through|with|in|using)\\s+)?(?:(?:the|my|our)\\s+)?${NAME}${AFTER}`, 'i'),
  new RegExp(`\\b(?:run|push|take|pull|put|build|ship|do)\\b.{0,60}?\\b(?:through|with|using|use)\\s+(?:(?:the|my|our)\\s+)?${NAME}${AFTER}`, 'i'),
  /^\s*(sh[1-4])(?:\s+(?:go|mh[1-4](?:[.-]\S*)?|d[1-4]))?\s*$/i,
  /^\s*(uhgo|shgo|sh[1-4]\.mh[1-4](?:\.\d)?)\b/i,
  /(?<!\bthe )\b(uhgo|shgo|sh[1-4]\.mh[1-4](?:\.\d)?)\s*[.!]?\s*$/i,
]
const NOT = /\b(?:don'?t|do not|never|not|no need|without|instead of|stop|skip|rather than|if|when|i'?ll|command to|commands?|called|type|typed|types)\b/i
// A command that ends the message is one, unless the words right before it are about it: "don't use
// /sh1", "when I type /sh1", but not "the menu should not scroll when the keyboard opens /sh1".
const TRAILING = /(?:^|\s)`?\/(?:super-harness:)?(uh|sh[1-4]|trueup)(?:\s+mh[1-4][\w.-]*)?[\s`.!]*$/i
const GOVERNED = new RegExp(
  `${NOT.source}(?:\\s+(?:to|ever|just|even|yet|we|you|i|they|he|she|it|this|that|them|the|a|run|running|use|using|start|starting|say|says|type|typing|call|do|should|need|want|have|be|is|are|with|through|on|in|via))*\\s*$`, 'i',
)
const ASKS = /^\s*(?:so |ok |and |but )*(?:what|whats|what's|how|why|when|where|which|who|does|do (?:i|we|you)|did|is|are|was|should|explain)\b/i

/** The harness command in a prompt, or undefined. Any case: `/SH1` failed once and cost a run. */
export function commandIn(text: string): string | undefined {
  const own = text
    .replace(/<(pasted_content|system-reminder|task-notification)\b[\s\S]*?<\/\1[^>]*>/gi, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
  // A command that opens the message is the command, whatever follows it.
  const first = own.match(/^\s*`?\/(?:super-harness:)?(uh|sh[1-4]|trueup)(?![\w/-])/i)
  if (first) return `/${first[1]!.toLowerCase()}`
  const end = own.match(TRAILING)
  const lead = end && own.slice(0, end.index).split(/(?<=[.?!])\s+|\n/).pop()!
  if (end && !ASKS.test(lead!) && !GOVERNED.test(lead!)) return `/${end[1]!.toLowerCase()}`
  for (const sentence of own.split(/(?<=[.?!])\s+|\n/)) {
    if (ASKS.test(sentence)) continue
    // "can you run SH1?" asks for it; any other question is about it.
    if (/\?\s*$/.test(sentence) && !/^\s*(?:can|could|will|would) (?:you|we)\b|^\s*please\b/i.test(sentence)) continue
    for (const clause of sentence.split(/[,;]\s*/)) {
      const slash = clause.match(SLASH)
      if (slash && !NOT.test(clause.slice(0, slash.index))) return `/${slash[1]!.toLowerCase()}`
      for (const form of SPOKEN) {
        const m = clause.match(form)
        if (m && !NOT.test(clause.slice(0, m.index))) return m[1]!.toLowerCase()
      }
    }
  }
  return undefined
}

const NOT_RUN = /\b(?:don'?t|do not|never|not|no need|without|instead of|skip)\b/i

/**
 * A subagent's own report delivered into the session: `[Subagent hand-back]` opens it, after any
 * whitespace or an `<agent-message ...>` tag. It names commands it saw, but it never starts a run.
 */
export const isSubagentReport = (text: string): boolean => /^\s*(?:<agent-message\b[^>]*>\s*)?\[Subagent hand-back\]/i.test(text)

/** The command a handoff from another session carries on with (rule 49). A subagent's report is never one. */
export function handoffCommand(text: string): string | undefined {
  if (isSubagentReport(text)) return undefined
  if (!/^\s*(?:#+\s*|\*\*)?hand(?:ed)?[ -]?off\b|\bcommand typed\b/im.test(text)) return undefined
  for (const line of text.split(/\n|(?<=[.?!])\s+/)) {
    const m = line.match(SLASH) ?? line.match(/\b(uhgo|shgo|sh[1-4]|uh)\b/i)
    if (m && !NOT_RUN.test(line.slice(0, m.index))) return `${m[0].includes('/') ? '/' : ''}${m[1]!.toLowerCase()}`
  }
  return undefined
}

/**
 * A file the lead writes itself: the run's log and claims, a STOP packet, a handoff, memory,
 * scratch, and the files of the steps whose own Agent line names the session (UH0.1 and the
 * company mod, the client mini's settings, and the agent scores a script prints, SH4 mh4.2).
 */
export function leadMayWrite(path: string): boolean {
  const p = path.replace(/^['"]|['"]$/g, '')
  if (/^\/dev\/(null|stdout|stderr|tty|fd\/\d+)$/.test(p)) return true
  if (p.split('/').includes('..')) return false
  if (/^(\/private)?\/(tmp|var\/folders)(\/|$)/.test(p)) return true
  if (/(^|\/)scratchpad\//.test(p)) return true
  if (/(^|\/)(node_modules|supabase\/\.temp)(\/|$)/.test(p)) return true
  if (/\/\.claude\/(projects\/[^/]+\/memory|plans|spares)(\/|$)/.test(p)) return true
  if (/(^|\/)docs\/sh\/(scores\/)?[\w.-]+\.md$/.test(p)) return true
  const base = p.slice(p.lastIndexOf('/') + 1)
  return (
    /^(run|STATUS|crm|overrides)\.md$/.test(base) ||
    /^(client\.env|client-names\.txt)$/.test(base) ||
    /^logo[\w.-]*\.(svg|png|jpe?g|webp|pdf|ai|eps)$/i.test(base) ||
    /^(stop-|handoff)[\w.-]*\.(md|txt|m4a|mp3|html|json)$/i.test(base) ||
    /\.log$/.test(base)
  )
}

/** The run's own log and packets: writing one after a check needs no new check. Any other project file does, in open mode. */
export const isRecord = (path: string): boolean =>
  /(^|\/)(node_modules|supabase\/\.temp)\//.test(path) || /^(?:(?:run|STATUS|crm|overrides)\.md|(?:stop-|handoff).*|.*\.log)$/.test(path.slice(path.lastIndexOf('/') + 1))

const UNNAMED = 'a file the script names itself'
const FORMATTED = 'files, through a formatter'
const PATCHED = 'files, from a patch'
const FOUND = 'the files it finds'
const GIVEN = 'the files it is given'
/** A mode string that writes: w, a, x in any spelling, or r with a "+". */
const MODE = `['"](?:[wax][bt+]{0,2}|r[bt]?\\+[bt]?)['"]`
const INLINE_WRITE = new RegExp(
  `\\bopen\\([^)\\n]*(?:,\\s*|mode\\s*=\\s*)${MODE}|\\.open\\(\\s*${MODE}\\s*[,)]|\\.write_(?:text|bytes)\\(|\\bshutil\\.(?:copy\\w*|move)\\(|\\b(?:write|append|copy)File(?:Sync)?\\(`,
)
const RUNNER = /(?:^|[\s;&|(])(?:\S*\/)?(?:python3?|node|bun|deno|tsx|ts-node|ruby|uv)\b/

// The string a `.replace(old, new)` or `re.sub(pattern, ...)` looks for. Not an f-string or a `${}` template, which run code.
const SOUGHT =
  /((?:\b([A-Za-z_]\w*))?\.replace(?:All)?\(\s*|\bre\.subn?\(\s*)(?:[rRbBuU]{0,2})("{3}(?:(?!"{3})[\s\S])*"{3}|'{3}(?:(?!'{3})[\s\S])*'{3}|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|(?!\$\{)[^`\\\n])*`)(?=\s*,)/g

/** The arguments of the call whose "(" ends just before `from`, split at its own commas. Nothing when it never closes. */
function argsAt(script: string, from: number): string[] | undefined {
  const out: string[] = []
  const token = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|[([{]|[)\]}]|,/g
  token.lastIndex = from
  let depth = 0
  let start = from
  for (let m = token.exec(script); m; m = token.exec(script)) {
    if ('([{'.includes(m[0])) depth += 1
    else if (depth > 0) depth -= ')]}'.includes(m[0]) ? 1 : 0
    else if (m[0] === ',' || m[0] === ')') {
      out.push(script.slice(start, m.index))
      if (m[0] === ')') return out
      start = m.index + 1
    }
  }
  return undefined
}

/**
 * A script with the look-alikes taken out: text it only searches for (to remove or swap) saves nothing,
 * and `MONEY.open('pay', 100, 'x')` opens no file. A named object's `.open(` still counts with a write mode
 * first or second, or in `mode=`, so no import or alias needs following.
 * `os.replace(from, to)` and one-argument `replace` move files, so they stay.
 */
function code(script: string): string {
  const mode = new RegExp(`^\\s*[rRbBuU]?${MODE}`)
  const keyword = new RegExp(`\\bmode\\s*=\\s*${MODE}`)
  const text = script.replace(SOUGHT, (all, call: string, on: string | undefined) => (on === 'os' ? all : `${call}''`))

  return text.replace(/(?<=\b[A-Za-z_]\w*)\.open\(/g, (all, at: number) => {
    const args = argsAt(text, at + all.length)
    return !args || args.some((x, i) => (i < 2 && mode.test(x)) || keyword.test(x) || /^\s*(?:\*|\.\.\.)/.test(x)) ? all : '.opened('
  })
}

/** The paths a Python or Node script writes: a literal, a name set to one, or UNNAMED. */
export function scriptWrites(source: string): string[] {
  const script = code(source)
  if (!INLINE_WRITE.test(script)) return []
  const set = new Map<string, string>()
  for (const m of script.matchAll(/\b([A-Za-z_]\w*)\s*=\s*([^\n;]*)/g)) {
    const text = m[2]!.match(/["']([^"'\n]+)["']/g)
    if (text?.length === 1) set.set(m[1]!, text[0].slice(1, -1))
  }
  const named = (at: string): string => {
    const text = at.match(/["']([^"'\n]+)["']/g)
    if (text?.length === 1) return text[0].slice(1, -1)
    const id = at.match(/^\(?\s*(?:(?:pathlib\.)?Path\(\s*)?([A-Za-z_]\w*)\s*\)*$/)
    return (id && set.get(id[1]!)) || UNNAMED
  }
  return [
    // `open(*('a.txt', 'w'))`: the path is the first string of what's unpacked.
    ...script.matchAll(new RegExp(`\\bopen\\(\\s*(?:\\*|\\.\\.\\.)\\s*[([]\\s*(['"][^'"\\n]+['"])\\s*,[^\\n]*?${MODE}`, 'g')),
    // A keyword that isn't the file is no path: `p.open(encoding='utf8', mode='w')` writes `p`, read below.
    ...script.matchAll(new RegExp(`\\bopen\\(\\s*(?!(?:mode|encoding|errors|newline|buffering)\\s*=)((?:[^,()\\n]|\\([^()\\n]*\\))+?)\\s*,[^)\\n]*?${MODE}`, 'g')),
    ...script.matchAll(/(\((?:[^()\n]|\([^()\n]*\))*\)|(?:pathlib\.)?Path\([^)\n]*\)|\b[A-Za-z_]\w*)\.write_(?:text|bytes)\(/g),
    ...script.matchAll(new RegExp(`(\\((?:[^()\\n]|\\([^()\\n]*\\))*\\)|(?:pathlib\\.)?Path\\([^)\\n]*\\)|\\b[A-Za-z_]\\w*)\\.open\\(\\s*(?:${MODE}\\s*[,)]|(?=(?:mode|encoding|errors|newline|buffering)\\s*=)[^)\\n]*?\\bmode\\s*=\\s*${MODE})`, 'g')),
    ...script.matchAll(/\bshutil\.(?:copy\w*|move)\([^,\n]+,\s*([^)\n]+)\)/g),
    ...script.matchAll(/\bcopyFile(?:Sync)?\([^,\n]+,\s*([^,)\n]+)/g),
    ...script.matchAll(/(?:write|append)File(?:Sync)?\(\s*((?:[^,()\n]|\([^()\n]*\))+?)\s*,/g),
  ].map(m => named(m[1]!.trim()))
}

type Step = { words: string[]; raw: string; base: string }

/** A command cut into simple commands, each with the folder it runs in, quotes undone. */
function steps(command: string): Step[] {
  const vars = new Map<string, string>([['TMPDIR', '/tmp/t']])
  for (const m of command.matchAll(/(?:^|[\s;&(])([A-Za-z_]\w*)=(\$\(\s*mktemp[^)]*\)|"[^"\n]*"|'[^'\n]*'|[^\s;&|]+)/g)) {
    vars.set(m[1]!, /^\$\(\s*mktemp/.test(m[2]!) ? '/tmp/t' : m[2]!.replace(/^['"]|['"]$/g, ''))
  }
  const plain = (word: string): string => {
    let out = word.replace(/["']/g, '')
    for (let i = 0; i < 4; i += 1) {
      out = out.replace(/\$\{?([A-Za-z_]\w*)\}?/g, (all, name: string) => vars.get(name) ?? all)
    }
    return out
  }
  // A comment is no command. Heredoc bodies are data, and a ">" inside [[ ]] or (( )) compares.
  const shell = command
    .replace(/(<<-?\s*(['"]?)(\w+)\2[^\n]*\n)[\s\S]*?\n[ \t]*\3(?=\n|$)/g, '$1')
    .replace(/<<-?\s*(['"]?)\w+\1/g, ' ')
  const kept: string[] = []
  const masked = shell
    .replace(/"(?:\\.|[^"\\])*"|'[^']*'/g, q => `\u0001${kept.push(q) - 1}\u0002`)
    .replace(/\[\[[\s\S]*?\]\]|\(\([\s\S]*?\)\)/g, ' ')
    .replace(/(^|\s)#[^\n]*/g, '$1')
    .replace(/>\|/g, '>')
    .replace(/&>>?/g, '>')
  const back = (w: string): string =>
    plain(w.replace(/\u0001(\d+)\u0002/g, (_, i: string) => kept[Number(i)]!))
  const out: Step[] = []
  const outer: string[] = []
  let base = ''
  for (const part of masked.split(/(\n|;|&&|\|\|?|\(|\))/)) {
    if (part === '(') outer.push(base)
    if (part === ')') base = outer.pop() ?? base
    if (/^(\n|;|&&|\|\|?|\(|\)|\s*)$/.test(part)) continue
    const words = part.replace(/(\d?>>?)\s*(?!&)/g, ' $1 ').trim().split(/\s+/).filter(Boolean)
    while (words.length > 0 && (/^\w+=/.test(words[0]!) || ['sudo', 'then', 'do', 'else', '{', 'env', 'time', 'command'].includes(words[0]!))) words.shift()
    if (words.length === 0) continue
    const plainWords = words.map(back)
    out.push({ words: plainWords, raw: part.replace(/\u0001(\d+)\u0002/g, (_, i: string) => kept[Number(i)]!), base })
    const to = plainWords[1]
    if (plainWords[0] === 'popd') base = '$OLDPWD'
    if (plainWords[0] === 'cd' || plainWords[0] === 'pushd') base = !to ? '~' : to === '-' ? '$OLDPWD' : /^[/~$]/.test(to) || !base ? to : `${base}/${to}`
  }
  return out
}

const SHELLS = ['bash', 'sh', 'zsh', 'eval', 'ssh']

/**
 * Files a shell command writes, as far as its text shows. It reads the plain ways an agent
 * writes a file (a redirect, tee, sed -i, cp, rsync, an inline script); it is no sandbox.
 */
export function shellWrites(command: string): string[] {
  const out: string[] = []
  for (const { words, raw, base } of steps(command)) {
    const put = (path: string): void => {
      if (path) out.push(base && !/^[/~$]/.test(path) ? `${base}/${path.replace(/^\.\//, '')}` : path)
    }
    const args: string[] = []
    for (let i = 1; i < words.length; i += 1) {
      if (/^\d?>>?$/.test(words[i]!)) {
        const to = words[i + 1]
        if (to && !to.startsWith('&')) put(to)
        i += 1
      } else if (!/^\d?>>?&/.test(words[i]!) && !/^</.test(words[i]!)) args.push(words[i]!)
    }
    if (/^\d?>>?$/.test(words[0]!) && words[1]) put(words[1])
    const name = words[0]!.slice(words[0]!.lastIndexOf('/') + 1)
    const files = args.filter(x => x !== '' && !x.startsWith('-'))
    const last = files[files.length - 1]
    const after = (flag: RegExp): string | undefined => args[args.findIndex(x => flag.test(x)) + 1]
    if (name === 'tee' || name === 'touch' || name === 'truncate') files.forEach(put)
    if (['cp', 'mv', 'rsync', 'install', 'ln'].includes(name) && files.length > 1 && !/^[\w.@-]+:/.test(last!)) {
      const from = files.slice(0, -1)
      if (last!.endsWith('/')) from.forEach(f => put(`${last}${f.endsWith('/') ? '' : f.slice(f.lastIndexOf('/') + 1)}`))
      else put(last!)
      if (name === 'mv' && !/\/\.claude\/spares(\/|$)/.test(last!)) from.forEach(put)
    }
    if ((name === 'sed' || name === 'perl') && args.some(x => /^-[a-zA-Z]*i|^--in-place/.test(x))) {
      const scripted = args.some(x => /^-\w*e$/.test(x))
      const named = args.filter((x, n) => x !== '' && !x.startsWith('-') && !/^-\w*e$/.test(args[n - 1] ?? ''))
      named.slice(scripted || named.length < 2 ? 0 : 1).forEach(put)
    }
    if (name === 'find' && /-exec\s+(?:\S*\/)?(?:sed\s+(?:-\w*i|--in-place)|tee|cp|mv)\b/.test(raw)) out.push(FOUND)
    if (name === 'curl' && args.some(x => /^-[a-zA-Z]*o$|^--output$/.test(x))) put(after(/^-[a-zA-Z]*o$|^--output$/) ?? '')
    if (name === 'wget' && args.some(x => /^-O$/.test(x))) put(after(/^-O$/) ?? '')
    if (args.some(x => x === '--write' || x === '-w' || x === '--fix') && /\b(prettier|eslint|biome|ruff|stylelint)\b/.test(raw)) out.push(FORMATTED)
    if (name === 'xargs' && /\bsed\s+(?:-\w*i|--in-place)|\btee\b/.test(raw)) out.push(GIVEN)
    if (name === 'patch' && !args.includes('--dry-run')) out.push(PATCHED)
    if (name === 'git') {
      const g = gitArgs(words)
      if (g[0] === 'apply' && !g.some(x => /^--(check|stat|numstat|summary)$/.test(x))) out.push(PATCHED)
      if (g[0] === 'restore' && !g.includes('--staged')) g.slice(1).filter((x, n) => !x.startsWith('-') && !/^(-s|--source)$/.test(g[n] ?? '')).forEach(put)
      if (g[0] === 'checkout' && g.includes('--') && g.indexOf('--') > 1) g.slice(g.indexOf('--') + 1).forEach(put)
    }
    // A shell inside a shell: its quoted text is a command of its own.
    if (SHELLS.includes(name)) {
      const text = name === 'ssh' ? sshCommand(args) : name === 'eval' ? args.join(' ') : args.some(x => /^-\w*c$/.test(x)) ? after(/^-\w*c$/) : undefined
      if (text) shellWrites(text).forEach(name === 'ssh' ? p => out.push(p) : put)
    }
  }
  // A heredoc fed to a shell, here or over ssh, is commands too.
  for (const m of command.matchAll(/([^\n;&|]*)<<-?\s*(['"]?)(\w+)\2[^\n]*\n([\s\S]*?)\n[ \t]*\3(?=\n|$)/g)) {
    if (/(?:^|\s|\/)(?:bash|sh|zsh|ssh)\s/.test(`${m[1]} `) && !/\s-c\s/.test(m[1]!)) out.push(...shellWrites(m[4]!))
  }
  if (RUNNER.test(command)) {
    const at = steps(command).find(({ raw }) => RUNNER.test(raw))?.base ?? ''
    out.push(...scriptWrites(command).map(p => (at && p !== UNNAMED && !/^[/~$]/.test(p) ? `${at}/${p}` : p)))
  }
  return out
}

/** A write whose files the command's text doesn't name. */
export const isLoose = (path: string): boolean => [UNNAMED, FORMATTED, PATCHED, FOUND, GIVEN].some(x => path.endsWith(x))
/** A path with a variable or a command left in it: it could be anywhere. */
export const isUnknown = (path: string): boolean => /\$[\w({]|`/.test(path)
export const usesSsh = (command: string): boolean => steps(command).some(({ words }) => /(?:^|\/)ssh$/.test(words[0]!))

/**
 * Where a loose write could land. `sure` is each folder the command goes to; `maybe` is every word or string in it that
 * could be a path, which counts only if it's there on disk: "/api/v1" in a script is no place.
 */
export function placesIn(command: string): { sure: string[]; maybe: string[] } {
  const sure: string[] = []
  const maybe: string[] = []
  for (const { words, base } of steps(command)) {
    const from = (x: string): string => (base && !/^[/~$]/.test(x) ? `${base}/${x}` : x)
    sure.push(base)
    words.forEach((x, i) => {
      if (words[i - 1] === '-C') sure.push(from(x))
      else if (i > 0) maybe.push(from(x.replace(/^-[^=]*=?/, '').split(/[*?[{]/)[0]!))
    })
  }
  for (const m of command.matchAll(/(?:^|[\s"'=(:])((?:~|\.\.)?\/[^\s"'`;|&)<>,]*|\.\.(?=[\s"';|&)]|$))/g)) maybe.push(m[1]!)
  const real = (all: string[]): string[] => [...new Set(all)].filter(x => x !== '' && !/^\/(?:usr|bin|sbin|opt|dev|Applications)(?:\/|$)/.test(x))

  return { sure: real(sure), maybe: real(maybe) }
}

/** What a command deletes or moves away: a file, a folder or a pattern. */
export function removals(command: string): string[] {
  return steps(command).flatMap(({ words, base }) => {
    const name = words[0]!.slice(words[0]!.lastIndexOf('/') + 1)
    const g = name === 'git' ? gitArgs(words) : words.map((x, i) => (i === 0 ? name : x))
    const files = g.slice(1).filter(x => !x.startsWith('-') && !/^\d?>/.test(x))
    const gone = ['rm', 'rmdir'].includes(g[0] ?? '') ? files : g[0] === 'mv' ? files.slice(0, -1) : []

    return gone.map(x => (base && !/^[/~$]/.test(x) ? `${base}/${x}` : x))
  })
}

/** Whether removing `gone` (a full path, "*" and "?" allowed) takes `path` with it. */
export const takesAway = (gone: string, path: string): boolean =>
  new RegExp(`^${gone.replace(/\/+$/, '').replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '\u0001').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]').replace(/\u0001/g, '.*')}(?:/|$)`).test(path)

/** Whether a command removes, moves or brings in files without writing one by name: rm, git rm, revert, cherry-pick, am. */
export const changesFiles = (command: string): boolean =>
  steps(command).some(({ words }) => {
    const args = words.slice(1).filter(x => !x.startsWith('-'))
    if (/(?:^|\/)rm$/.test(words[0]!)) return args.some(x => !leadMayWrite(x))
    return words[0] === 'git' && ['rm', 'mv', 'revert', 'cherry-pick', 'am'].includes(gitArgs(words)[0] ?? '')
  })

/** What an ssh call runs on the other machine: the words after its host. */
function sshCommand(args: readonly string[]): string {
  let i = 0
  while (i < args.length && args[i]!.startsWith('-')) i += /^-[bcDEeFIiJLlmOopQRSWw]$/.test(args[i]!) ? 2 : 1
  return args.slice(i + 1).join(' ')
}

/** A git call's words from its subcommand on, past `-C dir` and `-c key=value`. */
function gitArgs(words: readonly string[]): string[] {
  let i = 1
  while (i < words.length && words[i]!.startsWith('-')) i += words[i] === '-C' || words[i] === '-c' ? 2 : 1
  return words.slice(i)
}

const READERS = [
  'cat', 'head', 'tail', 'less', 'ls', 'jq', 'grep', 'rg', 'wc', 'stat', 'file', 'diff', 'echo', 'printf', 'test', '[', 'gh',
  'find', 'sort', 'shasum', 'md5', 'open', 'cd', 'done',
]
const GIT_READERS = [
  'add', 'commit', 'diff', 'log', 'show', 'status', 'blame', 'ls-files', 'check-ignore', 'grep', 'rev-parse', 'cat-file', 'tag',
]
// The flags that make a reader write or run something.
const WRITING = /^(?:-O|--output(?:=|$)|-exec|-ok|-delete|-fprint|-fls)/

/** Whether one simple command only reads, stages or commits what it names. */
function onlyReads(words: readonly string[]): boolean {
  const own = words.slice(words.findIndex(x => !['if', 'elif', 'while', 'until', '!'].includes(x)))
  const name = own[0]!.slice(own[0]!.lastIndexOf('/') + 1)
  if (own.some(x => WRITING.test(x)) || (['sort', 'less'].includes(name) && own.some(x => /^-\w*o/.test(x)))) return false
  if (name !== 'git') return READERS.includes(name)
  const g = gitArgs(own)

  return GIT_READERS.includes(g[0] ?? '') || (g[0] === 'restore' && g.includes('--staged') && !g.some(x => x === '--worktree' || /^-\w*W/.test(x)))
}

/** The commands inside $( ) and backticks, which a shell runs even in double quotes. */
function nested(raw: string): string[] {
  const live = (raw.match(/"(?:\\.|[^"\\])*"|'[^']*'|[^'"]+/g) ?? []).filter(x => !x.startsWith("'")).join(' ')

  return [...live.matchAll(/\$\(([\s\S]*)\)|(?<!\\)`([^`]*)`/g)].map(m => m[1] ?? m[2] ?? '')
}

const CLAUDE_FOLDER = /(?:^|\/)\.claude\/?$/
/** A command that replaces the folder the settings file is in, or the whole checkout with it. */
const coversSettings = (command: string): boolean =>
  shellWrites(command).some(p => CLAUDE_FOLDER.test(p)) ||
  steps(command).some(({ words }) => {
    const name = words[0]!.slice(words[0]!.lastIndexOf('/') + 1)
    const files = words.slice(1).filter(x => !x.startsWith('-'))
    if (['cp', 'rsync', 'ditto', 'ln'].includes(name)) return files.slice(0, -1).some(x => CLAUDE_FOLDER.test(x)) && !leadMayWrite(`${files.at(-1)}/x`)
    if (name !== 'git') return false
    const g = gitArgs(words)

    return (g[0] === 'checkout' || (g[0] === 'restore' && !g.includes('--staged'))) && g.slice(1).some(x => /^(?:\.\/?|:\/|\*)$/.test(x))
  })

/** A command that names the settings file and does more than read, stage or commit it. */
export function shellTouchesSettings(command: string): boolean {
  if (coversSettings(command)) return true
  if (!command.includes('$') && !names(command.replace(/["'\\]/g, ''))) return false
  if (shellWrites(command).some(isSettings)) return true
  const all = steps(command)
  const named = all.filter(({ words, base }) => words.some(names) || names(base))
  if (named.some(({ words }) => !onlyReads(words))) return true
  if (all.some(({ raw }) => nested(raw).some(x => names(x) && shellTouchesSettings(x)))) return true
  // Text piped into a shell is commands, and a name piped into xargs or a read loop is a file to act on.
  if (named.length > 0 && /\|\s*(?:(?:sudo|env)\s+)?(?:(?:\S*\/)?(?:bash|sh|zsh|xargs)(?=\s|$)|while\s+(?:IFS=\S*\s+)?read\b)/.test(command)) return true
  if (command.includes('<<')) for (const m of command.matchAll(/([^\n]*)<<-?\s*(['"]?)(\w+)\2([^\n]*)\n([\s\S]*?)\n[ \t]*\3(?=\n|\)|$)/g)) {
    if (/(?:^|[\s/|;&(])(?:bash|sh|zsh|ssh)(?=\s|$)/.test(`${m[1]} ${m[4]}`) && shellTouchesSettings(m[5]!)) return true
  }

  return RUNNER.test(command) && scriptTouchesSettings(command)
}

/** A script that names the settings file and writes to it, or to a file whose path it builds itself. */
function scriptTouchesSettings(script: string): boolean {
  const text = code(script)
  if (!names(text) || !INLINE_WRITE.test(text)) return false
  const paths = scriptWrites(script)

  return paths.length === 0 || paths.some(p => p === UNNAMED || isSettings(p))
}

/** A script saved to scratch still counts: what it would write when run. */
export function savedScriptWrites(path: string, content: string): string[] {
  if (/\.(sh|bash|zsh)$/.test(path)) return shellWrites(content)
  return /\.(py|m?js|cjs|m?ts|rb)$/.test(path) ? scriptWrites(content) : []
}

/** A saved script that would write the settings file when run. */
export function savedScriptTouchesSettings(path: string, content: string): boolean {
  if (/\.(sh|bash|zsh)$/.test(path)) return shellTouchesSettings(content)
  return /\.(py|m?js|cjs|m?ts|rb)$/.test(path) && scriptTouchesSettings(content)
}

const MAIN = /^(?:(?:origin|upstream)\/)?(?:main|master)$/

/** A merge that ships work to main, not one that brings main into a branch. */
export function isShippingMerge(command: string): boolean {
  const all = steps(command)
  // A claim row or a log line goes straight to main: the lead's own files, added by name.
  const added = all.flatMap(({ words }) => {
    const g = words[0] === 'git' ? gitArgs(words) : []
    return g[0] === 'add' ? g.slice(1) : []
  })
  const onlyLog = added.length > 0 && added.every(leadMayWrite)
  return all.some(({ words, raw }) => {
    const name = words[0]!.slice(words[0]!.lastIndexOf('/') + 1)
    if (name === 'gh') {
      return /\bgh\s+pr\s+merge\b/.test(raw) || (words[1] === 'api' && /\/pulls\/\d+\/merge\b/.test(raw))
    }
    if (name !== 'git') return false
    const [sub, ...rest] = gitArgs(words)
    if (sub === 'push') return !onlyLog && rest.some(x => /^[^:]+:(?:refs\/heads\/)?(?:main|master)$/.test(x))
    if (sub !== 'merge' || rest.some(x => /^--(abort|continue|quit)$/.test(x))) return false
    const refs = rest.filter((x, i) => !x.startsWith('-') && !/[<>]/.test(x) && !/^-[mFsX]$/.test(rest[i - 1] ?? ''))
    return refs.length > 0 && !refs.every(x => MAIN.test(x))
  })
}
