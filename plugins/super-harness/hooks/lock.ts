// The harness lock, the part with no engine in it: what turns it on, whose writes count, and
// which files the lead may still write. register.tsx wires it to the session. Rule 51.

/** The play's own agents. A project's `.claude/agents/<name>.md` of the same name counts (rule 38). */
export const ROSTER = [
  'scout', 'design', 'marketer', 'operator', 'goals', 'build', 'db', 'review', 'critic',
  'ledger', 'compliance', 'observer', 'sweep',
]
const CHECKERS = ['review', 'critic', 'ledger', 'compliance']
const RUN_SKILLS = ['uh', 'sh1', 'sh2', 'sh3', 'sh4', 'trueup']

/** The play agent a type names, or undefined for any other (general-purpose, a fork, ...). */
export function rosterName(type: string | undefined): string | undefined {
  if (!type) return undefined
  const parts = type.split(':')
  const name = parts[parts.length - 1] ?? ''
  if (parts.length > 1 && parts[0] !== 'super-harness') return undefined
  return ROSTER.includes(name) ? name : undefined
}
export const isChecker = (name: string): boolean => CHECKERS.includes(name)

export function runSkill(skill: string): string | undefined {
  const name = skill.replace(/^super-harness:/, '')
  return RUN_SKILLS.includes(name) ? name : undefined
}

/** The harness command in a prompt, or undefined. Any case: `/SH1` failed once and cost a run. */
export function commandIn(text: string): string | undefined {
  const own = text
    .replace(/<pasted_content[\s\S]*?<\/pasted_content[^>]*>/gi, ' ')
    .replace(/<system-reminder>[\s\S]*?<\/system-reminder>/gi, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
  const slash = own.match(/(?:^|[\s(,])\/(?:super-harness:)?(uh|sh[1-4]|trueup)(?![\w/-])/i)
  if (slash) return `/${slash[1]!.toLowerCase()}`
  const word = own.match(/\b(uhgo|shgo|sh[1-4]\.mh[1-4](?:\.\d)?)\b/i)
  if (word) return word[1]!.toLowerCase()
  const said = own.match(
    /\b(?:run|push|take|start|continue|resume|use)\b[^.?!\n]{0,40}?\b(uh|sh[1-4]|(?:super|ultra) ?harness)\b/i,
  )
  return said ? said[1]!.toLowerCase() : undefined
}

/** A file the lead writes itself: the run's log and claims, a STOP packet, a handoff, memory, scratch. */
export function leadMayWrite(path: string): boolean {
  const p = path.replace(/^['"]|['"]$/g, '')
  if (/^\/dev\/(null|stdout|stderr|tty)$/.test(p)) return true
  if (p.split('/').includes('..')) return false
  if (/^(\/private)?\/(tmp|var\/folders)\//.test(p)) return true
  if (/\/\.claude\/(projects\/[^/]+\/memory|plans)\//.test(p)) return true
  const base = p.slice(p.lastIndexOf('/') + 1)
  return /^(run|STATUS|crm|overrides)\.md$/.test(base) || /^(stop-|handoff)[\w.-]*$/i.test(base)
}

const INLINE_WRITE =
  /\bopen\([^)\n]*,\s*(?:mode\s*=\s*)?['"][wax]b?\+?['"]|\.write_(?:text|bytes)\(|\b(?:write|append)File(?:Sync)?\(/

/**
 * Files a shell command writes, as far as its text shows. It reads the plain ways an agent
 * writes a file (a redirect, tee, sed -i, cp, mv, an inline script); it is no sandbox.
 */
export function shellWrites(command: string): string[] {
  const vars = new Map<string, string>()
  for (const m of command.matchAll(/(?:^|[\s;&])([A-Za-z_]\w*)=("[^"\n]*"|'[^'\n]*'|[^\s;&|]+)/g)) {
    vars.set(m[1]!, m[2]!.replace(/^['"]|['"]$/g, ''))
  }
  const plain = (word: string): string => {
    let out = word.replace(/["']/g, '')
    for (let i = 0; i < 4; i += 1) {
      out = out.replace(/\$\{?([A-Za-z_]\w*)\}?/g, (all, name: string) => vars.get(name) ?? all)
    }
    return out
  }
  const out: string[] = []
  // A relative path is read from the folder the command last changed to.
  let base = ''
  const put = (path: string): void => {
    out.push(base && !/^[/~$]/.test(path) ? `${base}/${path.replace(/^\.\//, '')}` : path)
  }
  // Heredoc bodies are data: a ">" in one is no redirect.
  const shell = command.replace(/(<<-?\s*(['"]?)(\w+)\2[^\n]*\n)[\s\S]*?\n[ \t]*\3(?=\n|$)/g, '$1').replace(/>\|/g, '>')
  // Hide what a quoted string holds, but keep a quoted path: "a b/c.md" stays one word.
  const words: string[] = []
  const masked = shell.replace(/"(?:\\.|[^"\\])*"|'[^']*'/g, q => `\u0001${words.push(q) - 1}\u0002`)
  const back = (w: string): string => plain(w.replace(/\u0001(\d+)\u0002/g, (_, i: string) => words[Number(i)]!))
  for (const part of masked.split(/\n|;|&&|\|\|?|\(|\)/)) {
    for (const m of part.matchAll(/(?:^|[^-=<>])(?:&|\d)?>>?\s*(?!&)([^\s;&|<>()]+)/g)) put(back(m[1]!))
    const w = part.trim().split(/\s+/).filter(Boolean)
    while (w.length > 0 && (/^\w+=/.test(w[0]!) || ['sudo', 'then', 'do', '{'].includes(w[0]!))) w.shift()
    const cut = w.findIndex(x => /[<>]/.test(x))
    const args = (cut === -1 ? w : w.slice(0, cut)).slice(1)
    const files = args.filter(x => !x.startsWith('-')).map(back)
    const last = files[files.length - 1]
    if (w[0] === 'cd' && files[0]) base = /^[/~$]/.test(files[0]) || !base ? files[0] : `${base}/${files[0]}`
    if (w[0] === 'tee') files.forEach(put)
    if ((w[0] === 'cp' || w[0] === 'mv') && files.length > 1) put(last!)
    const inPlace = args.some(x => /^-[a-zA-Z]*i/.test(x))
    if ((w[0] === 'sed' || w[0] === 'perl') && inPlace && last) put(last)
    if (w[0] === 'patch' || (w[0] === 'git' && w[1] === 'apply')) out.push('files, from a patch')
  }
  if (INLINE_WRITE.test(command)) scriptWrites(command).forEach(put)
  return out
}

/** The paths an inline Python or Node script writes: a literal, or a name set to one. */
function scriptWrites(script: string): string[] {
  const set = new Map<string, string>()
  for (const m of script.matchAll(/\b([A-Za-z_]\w*)\s*=\s*(?:(?:pathlib\.)?Path\(\s*)?["']([^"'\n]+)["']/g)) set.set(m[1]!, m[2]!)
  const calls = [
    ...script.matchAll(/\bopen\(\s*([^,\n]+?)\s*,\s*(?:mode\s*=\s*)?['"][wax]/g),
    ...script.matchAll(/((?:pathlib\.)?Path\([^)\n]*\)|\b[A-Za-z_]\w*)\.write_(?:text|bytes)\(/g),
    ...script.matchAll(/(?:write|append)File(?:Sync)?\(\s*([^,\n]+?)\s*,/g),
  ]
  return calls.map(m => {
    const at = m[1]!.replace(/^(?:pathlib\.)?Path\(\s*(.*?)\s*\)?$/, '$1')
    const literal = at.match(/^["']([^"']+)["']$/)
    return (literal ? literal[1] : set.get(at)) ?? 'a file the script names itself'
  })
}

/** A merge that ships work, not one that brings main into a branch. */
export function isShippingMerge(command: string): boolean {
  if (/\bgh\s+pr\s+merge\b/.test(command)) return true
  const m = command.match(/\bgit\b[^\n;&|]*?\smerge\s+([^\n;&|]+)/)
  return m !== null && !/--(abort|continue|quit)\b/.test(m[1]!) && !/\borigin\/(main|master)\b/.test(m[1]!)
}
