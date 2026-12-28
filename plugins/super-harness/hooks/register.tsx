import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { HarnessLock, HygieneProgress } from '../types'
import type { OwnAgents } from './lock'
import {
  commandIn, handoffCommand, isChecker, isCoder, isOwn, isSettings, isShippingMerge, leadMayWrite, markedOpen, ownAgents, partOf, runSkill,
  savedScriptTouchesSettings, savedScriptWrites, SETTINGS, shellTouchesSettings, shellWrites, within, workIsFor,
} from './lock'

// The Hygiene panel: `/hygiene-panel` opens a pane fed by the progress.json a hygiene run
// writes (skills/hygiene/scripts/progress.py). The run itself starts from the Super Harness
// Book's purple Hygiene button, which copies the prompt; nothing sits above the prompt.
const PANE = 'hygiene'
const IDLE: HygieneProgress = { status: 'idle', modules: [], decisions: [] }
const progress = atom({ plugin: 'super-harness', key: 'progress' } as const, IDLE, {
  shape: 'hygiene-progress-1',
})
// The harness lock (rule 51). A harness command turns it on; from then on only the play's own
// agents write files in this session, and the lead (the main session) routes and logs.
const OFF: HarnessLock = { on: false, by: '', agents: {}, checked: false, blocked: 0 }
const lock = atom({ plugin: 'super-harness', key: 'lock' } as const, OFF, { shape: 'harness-lock-1' })
const PERSON = ['composer', 'bridge', 'sdk']
const COLS = { module: 10, checks: 44, status: 9, found: 7, fixed: 9, open: 6 }

type Timer = { cancel: () => void }
// The run starts from a prompt pasted in (the Book's Hygiene button), so the panel can't
// know when one begins: once open it reads the small progress file every 2 seconds, and
// stops after 30 minutes with no change (`/hygiene-panel` starts it again).
const IDLE_TICKS = 900
const live: { file: string; lastText: string; poll: Timer | undefined; idle: number } = {
  file: '',
  lastText: '',
  poll: undefined,
  idle: 0,
}

async function refresh($: EngineInterface): Promise<HygieneProgress['status']> {
  if (!live.file) {
    live.file = `${(await $.env.get('HOME')) ?? ''}/.hygiene/progress.json`
  }
  let text = ''
  try {
    text = await $.fs.read(live.file)
  } catch {
    return 'idle'
  }
  if (text !== live.lastText) {
    live.lastText = text
    live.idle = 0
    try {
      const next = JSON.parse(text) as HygieneProgress
      await update($, progress, () => ({ ...IDLE, ...next }))
    } catch {
      // half-written file: the next tick reads it whole
    }
  }

  return (await read($, progress)).status
}

function watch($: EngineInterface): void {
  live.idle = 0
  if (live.poll) return
  live.poll = $.clock.every(2000, async () => {
    await refresh($)
    live.idle += 1
    if (live.idle >= IDLE_TICKS && live.poll) {
      live.poll.cancel()
      live.poll = undefined
    }
  })
}

/** Every write of the lock: kept with the conversation, so a resume or a compaction keeps it. */
async function save($: EngineInterface, next: (l: HarnessLock) => HarnessLock): Promise<void> {
  await update($, lock, next, { lasts: 'transcript' })
}

type Prompt = { text: string; isMeta?: true; origin: { kind: string } }
/**
 * The harness command a prompt starts a run with: typed by the person, or named in a handoff from
 * the session that ran the phase before (rule 49). Another session's chatter starts nothing.
 */
function startedBy(e: Prompt): string | undefined {
  if (PERSON.includes(e.origin.kind)) return e.isMeta ? undefined : commandIn(e.text) ?? handoffCommand(e.text)

  return e.origin.kind === 'task-notification' ? undefined : handoffCommand(e.text)
}

const there = async ($: EngineInterface, path: string): Promise<boolean> =>
  (await $.fs.exists(path).catch(() => false)) || (await $.fs.stat(path).then(() => true, () => false))

/** Why open mode can't apply here, or undefined when the project is on record as the person's own business. */
async function whyLocked($: EngineInterface): Promise<string | undefined> {
  const root = await $.session.root()
  const folders = [root]
  // The session may have been opened in a folder inside the repo: look as far up as the repo's top.
  for (let at = root; !(await there($, `${at}/.git`)); ) {
    at = at.slice(0, at.lastIndexOf('/'))
    if (at === '') {
      folders.length = 1
      break
    }
    folders.push(at)
  }
  let own = false
  for (const folder of folders) {
    if (await there($, `${folder}/docs/clients`)) return 'this project holds client runs (docs/clients/), and client work is always locked.'
    for (const name of ['AGENTS.md', 'business.md', 'run/business.md']) {
      if (!(await there($, `${folder}/${name}`))) continue
      // One that is there and can't be read throws, and the caller stays locked.
      const who = workIsFor(await $.fs.read(`${folder}/${name}`))
      if (who !== undefined && who !== 'own') return `${name} says the work is for ${who}, and client work is always locked.`
      own ||= who === 'own'
    }
  }

  return own ? undefined : 'nothing says who the work is for. If it\'s your own business, put "Work is for: own business" in AGENTS.md.'
}

const cantOpen = (why: string): string => `Open mode doesn't apply: ${why}`

/** The project's own agents and mode as its settings file says now. Open mode only where the work is the person's own. */
async function readOwn($: EngineInterface): Promise<OwnAgents> {
  let own: OwnAgents
  try {
    const at = `${await $.session.root()}/${SETTINGS}`
    own = ownAgents((await $.fs.exists(at)) ? await $.fs.read(at) : undefined)
  } catch {
    return { names: [], swaps: {}, notes: [`${SETTINGS} couldn't be read, so there are no extra writers or swapped agents, and the mode is locked.`] }
  }
  if (!own.open) return own
  const why = await whyLocked($).catch(() => "the files that say who the work is for couldn't be read.")

  return why === undefined ? own : { names: own.names, swaps: own.swaps, notes: [...own.notes, cantOpen(why)] }
}

/**
 * Takes the list into the lock. It's read only when the lock turns on or the person asks, so an
 * edit an agent slipped past the lock names nobody. A new name needs a new check before a merge.
 */
const withOwn = (l: HarnessLock, { names, swaps, notes, open }: OwnAgents): HarnessLock => ({
  ...l, extra: names, swaps, extraNotes: notes, open: open === true,
  checked: l.checked && names.every(x => l.extra?.includes(x)) && Object.entries(swaps).every(([role, x]) => l.swaps?.[role] === x),
})

/** "design is `her-agent`", for the person and the lead. */
const swapList = (swaps: Readonly<Record<string, string>>): string =>
  Object.entries(swaps).map(([role, name]) => `${role} is ${name}`).join(', ')

async function turnOn($: EngineInterface, by: string, typed: boolean): Promise<OwnAgents> {
  const was = await current($)
  // Once on, only the person's own command takes in an edited list: a handoff keeps the one it has.
  if (was.on && !typed) {
    await save($, l => ({ ...l, by }))

    return { names: was.extra ?? [], swaps: was.swaps ?? {}, notes: [], ...(was.open ? { open: true as const } : {}) }
  }
  let own = await readOwn($)
  // Open mode waits for the person's own command: a skill call or a handoff starts locked.
  if (own.open && !typed) own = { names: own.names, swaps: own.swaps, notes: [...own.notes, cantOpen('the person has to type a harness command or /harness-status first.')] }
  await save($, l => withOwn(l.on ? { ...l, by } : { ...OFF, on: true, by }, own))
  const swapped = swapList(own.swaps)
  const said = [
    ...(own.open ? ['open mode: any agent may write in this project.'] : []),
    ...(swapped ? [`swapped agents: ${swapped}.`] : []), ...(own.names.length > 0 ? [`extra writers: ${own.names.join(', ')}.`] : []), ...own.notes,
  ]
  if (said.length > 0) $.ui.toast(`Super Harness ${said.join(' ')}`)

  return own
}

const OPEN_BRIEF =
  " The mode here is open, set by the person for their own business: any agent, and you, may write files in this project, and only in it. " +
  "Everything else holds: the steps in order, the skills, the STOPs, the gates, and the plugin's checkers, never the agent that wrote. Use the step's " +
  "named writer unless there's a reason not to. Mark the run: put the line `Lock: open from <today, YYYY-MM-DD>` near the top of run/run.md before the " +
  'first write, and never take it out. Every step run in open mode ends its Writer cell with (open): `build` (open), or main session (open). ' +
  'A file written after a check needs a new check before a merge. Only the person changes the mode.'

const BRIEF = (by: string, root: string, { names: extra, swaps, notes, open }: OwnAgents): string =>
  `The harness lock is on for this session (${by}, rule 51). You are the lead: you route and log, ` +
  "you don't do the step. For each step, read its row in " +
  `${root}/play/step-registry.md, spawn ` +
  'the writer agent that row names with the Agent tool, then each checker it names, and call its ' +
  'skills with the Skill tool. Reading the step files is not running them. ' +
  (open ? '' : 'Your own file writes are refused, except the run\'s records (run.md, STATUS.md, crm.md, overrides.md, stop-* and handoff*), memory, ' +
    'scratch, and the files of a step whose Agent line names the main session (rule 51 lists them). ') +
  "Don't work around a refusal: spawn the named agent. If a step can't run, say which and why. The checkers are always the " +
  "plugin's own: super-harness:critic, review, ledger and compliance." +
  (Object.keys(swaps).length === 0 ? '' : ` This project swapped agents: ${swapList(swaps)}. Where a step names one of those roles, ` +
    "spawn the project's agent, never the play's. It hasn't read the play: give it the step file's path and ask for the Exit check " +
    'block at the end. Its Writer cell reads `<agent>` as `<role>`. If it is not in your agent list, stop and say so.') +
  (extra.length === 0 ? '' : ` This project's own agents ${extra.join(', ')} may write files too. They never stand in for a ` +
    "step's named writer or a checker.") +
  (open ? OPEN_BRIEF : notes.filter(x => x.startsWith(cantOpen(''))).map(x => ` ${x} Tell the person that once.`).join(''))

const REFUSED = (what: string, who: string, root: string, swaps: Readonly<Record<string, string>>): string =>
  `Super Harness lock: ${who} can't write ${what}. The step's named writer does. Read the step's row in ` +
  `${root}/play/step-registry.md and spawn that agent (super-harness:scout, design, marketer, operator, goals, ` +
  'build or db) with what you have as input. ' +
  (Object.keys(swaps).length === 0 ? '' : `This project swapped agents: ${swapList(swaps)}. Spawn those instead. `) +
  'Do not write it another way, in the shell or in scratch ' +
  'to copy over. For your own log (run.md, STATUS.md) use the Edit tool; put probe scripts in scratch. ' +
  `To let one of the project's own agents write, the person adds it to "agents" (it takes a role) or "extraWriters" (it helps) in ${SETTINGS} and types ` +
  '/harness-status. Only the person can lift the lock, by typing /harness-off.'

const OUTSIDE = (what: string, who: string): string =>
  `Super Harness lock: ${who} can't write ${what}. Open mode covers this project's own folder and nothing outside it. ` +
  "Do not write it another way. Work in another project runs in a session opened there. Only the person can lift the lock, by typing /harness-off."

const UNMARKED =
  'Super Harness lock: this run is in open mode, and run/run.md does not say so yet. First add this line near its top with the Edit tool: ' +
  '`Lock: open from <today, YYYY-MM-DD>`. Then write the file again. The line stays for good, whatever the mode is later.'

const MARK_STAYS =
  'Super Harness lock: the "Lock: open" line in run.md stays for good, so a run with open steps never reads as a locked one. Keep the line in your edit.'

const SETTINGS_REFUSED =
  `Super Harness lock: nobody but the person edits ${SETTINGS} while the lock is on, in either mode, by tool or by shell. ` +
  "To read it, use cat or the Read tool. It says the mode, and which of the project's own agents take a role or may write. Tell the person what to change; they edit it themselves."

const NOT_CHECKED =
  "Super Harness lock: nothing merges before one of the plugin's own checkers has run on it (rule 22), and none has run since the " +
  "last build, db or agent of the project's own, since the list of those changed, or in open mode since a project file was last written. Spawn super-harness:review on the PR first."

const FAILED = 'Super Harness lock: its check failed, so this was refused. Try once more.'

/** True inside the harness's own repo, where the main session maintains the play. */
async function inHarnessRepo($: EngineInterface, dir: string): Promise<boolean> {
  const parts = dir.split('/')
  for (let n = parts.length; n > 1; n -= 1) {
    try {
      const at = `${parts.slice(0, n).join('/')}/plugins/super-harness/.claude-plugin/plugin.json`
      if ((await $.fs.read(at)).length > 0) return true
    } catch {
      // not here: look one folder up
    }
  }

  return false
}

/** Whether the lock was on when last read: what a failed check goes by. */
const seen = { on: false }
async function current($: EngineInterface): Promise<HarnessLock> {
  const l = await read($, lock)
  seen.on = l.on

  return l
}

/** Undefined for an agent that may write here, else what to call the writer. */
function outsider(agentId: string | undefined, type: string | undefined, l: HarnessLock): string | undefined {
  if (agentId === undefined) return 'the main session'
  const part = partOf(type, l.extra, l.swaps)
  if (part?.kind === 'replaced') return `the play's ${part.name} agent (this project's ${part.name} is ${l.swaps?.[part.name]})`

  return part ? undefined : `a ${type ?? 'helper'} agent`
}

/** Refuses any call that would change the settings file, whoever makes it. */
async function settingsRefusal($: EngineInterface, touches: boolean): Promise<string | undefined> {
  if (!touches) return undefined
  await save($, l => ({ ...l, blocked: l.blocked + 1 }))

  return SETTINGS_REFUSED
}

/** Whether a path is the settings file, by name or through a link. */
async function landsOnSettings($: EngineInterface, path: string): Promise<boolean> {
  if (isSettings(path)) return true
  const real = (await $.fs.stat(path, { resolve: true }).catch(() => undefined))?.realPath

  return real !== undefined && isSettings(real)
}

/** Whether a file tool's call would change the settings file, now or as a script run later. */
async function fileTouchesSettings($: EngineInterface, path: string, content: string): Promise<boolean> {
  if (await landsOnSettings($, path)) return true

  return savedScriptTouchesSettings(path, content) && !(await inHarnessRepo($, path.slice(0, path.lastIndexOf('/'))))
}

/** Refuses an edit that takes the open mark out of a run.md. `next` is the file's text after the edit, given its text now. */
async function markRefusal($: EngineInterface, path: string, next: (now: string) => string): Promise<string | undefined> {
  if (!/(^|\/)run\.md$/.test(path)) return undefined
  const now = await $.fs.read(path).catch(() => '')
  if (!markedOpen(now) || markedOpen(next(now))) return undefined
  await save($, l => ({ ...l, blocked: l.blocked + 1 }))

  return MARK_STAYS
}

/** Open mode ends the moment a sign of a client shows up. True while it still holds. */
async function stillOpen($: EngineInterface): Promise<boolean> {
  const why = await whyLocked($).catch(() => "the files that say who the work is for couldn't be read.")
  if (why === undefined) return true
  await save($, l => ({ ...l, open: false, extraNotes: [...(l.extraNotes ?? []), cantOpen(why)] }))
  $.ui.toast(`Super Harness: ${cantOpen(why)}`)

  return false
}

/** Why this call may not write these files, or undefined when it may. Asked only with the lock on. */
async function refusal(
  $: EngineInterface, agentId: string | undefined, paths: readonly string[],
): Promise<string | undefined> {
  if (paths.length === 0) return undefined
  const l = await current($)
  const type = agentId === undefined ? undefined : (await $.agent.list()).find(a => a.id === agentId)?.type
  const who = outsider(agentId, type, l)
  // What one of the project's own agents writes after a check needs a new one, however it was started.
  if (isOwn(type, partOf(type, l.extra, l.swaps)) && l.checked && paths.some(p => !leadMayWrite(p))) await save($, x => ({ ...x, checked: false }))
  if (!who && !l.open) return undefined
  const cwd = await $.session.cwd()
  const home = (await $.env.get('HOME')) ?? '~'
  const fullOf = (p: string): string => {
    const at = p.replace(/^(~|\$HOME|\$\{HOME\})(?=\/|$)/, home)

    return at.startsWith('/') ? at : `${cwd}/${at}`
  }
  const root = await $.session.root()
  const inside = l.open ? paths.filter(p => !leadMayWrite(fullOf(p)) && within(root, fullOf(p))) : []
  const open = inside.length > 0 && (await stillOpen($))
  const held: string[] = []
  for (const p of who ? paths : []) {
    if (open && inside.includes(p)) continue
    const full = fullOf(p)
    if (!leadMayWrite(full) && !(await inHarnessRepo($, full.slice(0, full.lastIndexOf('/'))))) held.push(p)
  }
  const run = `${root}/run/run.md`
  const unmarked = held.length === 0 && open && (await there($, run)) && !markedOpen(await $.fs.read(run))
  if (held.length === 0 && !unmarked) {
    // In open mode anyone may have written it, so whatever lands after a check needs a new one.
    if (open && l.checked) await save($, x => ({ ...x, checked: false }))

    return undefined
  }
  await save($, l => ({ ...l, blocked: l.blocked + 1 }))
  if (unmarked) return UNMARKED
  const what = [...new Set(held)].join(', ')

  return l.open && (open || inside.length === 0) ? OUTSIDE(what, who!) : `${l.open ? 'Open mode has just ended: a file now names a client, or nothing says this is the person\'s own business. ' : ''}${REFUSED(what, who!, $.plugin.root, l.swaps ?? {})}`
}

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    const by = startedBy(e)
    if (!by) return next(e)
    const own = await turnOn($, by, PERSON.includes(e.origin.kind))

    return next({ ...e, context: [...(e.context ?? []), BRIEF(by, $.plugin.root, own)] })
  }).catch(($, e, next) =>
    next.called || !startedBy(e)
      ? next(e)
      : { drop: "The Super Harness lock couldn't turn on, so the command wasn't run. Restart the session and type it again." },
  )

  on('tool.call', { tool: 'Skill' }, async ($, e, next) => {
    const name = e.agentId === undefined ? runSkill(e.skill) : undefined
    if (name && !(await current($)).on) await turnOn($, `the ${name} skill`, false)

    return next(e)
  }).catch(($, e, next) =>
    next.called || e.agentId !== undefined || !runSkill(e.skill)
      ? next(e)
      : { deny: "The Super Harness lock couldn't turn on, so the harness doesn't start. Tell the person to restart the session." },
  )

  on('agent.spawn', async ($, e, next) => {
    const started = await next(e)
    const l = await current($)
    const part = partOf(e.subagentType, l.extra, l.swaps)
    if (part && started.deny === undefined && l.on) {
      const { kind, name } = part
      const ours = kind === 'play' || kind === 'replaced'
      await save($, l => ({
        ...l,
        agents: { ...l.agents, [name]: (l.agents[name] ?? 0) + 1 },
        // New code needs a new check: a checker opens a merge only for what came before it.
        // The project's own agents, swapped in or extra, count as new code and never as a checker.
        checked: ours && (isChecker(name) || (l.checked && !isCoder(name))),
      }))
    }

    return started
  }).catch(($, e, next) => next(e))

  on('tool.call', { tool: 'Write' }, async ($, e, next) => {
    if (!(await current($)).on) return next(e)
    const deny = (await settingsRefusal($, await fileTouchesSettings($, e.file_path, e.content))) ??
      (await markRefusal($, e.file_path, () => e.content)) ??
      (await refusal($, e.agentId, [e.file_path, ...savedScriptWrites(e.file_path, e.content)]))

    return deny ? { deny } : next(e)
  }).catch(($, e, next) => (next.called || !seen.on ? next(e) : { deny: FAILED }))

  on('tool.call', { tool: 'Edit' }, async ($, e, next) => {
    if (!(await current($)).on) return next(e)
    const deny = (await settingsRefusal($, await fileTouchesSettings($, e.file_path, e.new_string))) ??
      (await markRefusal($, e.file_path, now => (e.replace_all ? now.replaceAll(e.old_string, () => e.new_string) : now.replace(e.old_string, () => e.new_string)))) ??
      (await refusal($, e.agentId, [e.file_path, ...savedScriptWrites(e.file_path, e.new_string)]))

    return deny ? { deny } : next(e)
  }).catch(($, e, next) => (next.called || !seen.on ? next(e) : { deny: FAILED }))

  on('tool.call', { tool: 'NotebookEdit' }, async ($, e, next) => {
    if (!(await current($)).on) return next(e)
    const deny = (await settingsRefusal($, await landsOnSettings($, e.notebook_path))) ?? (await refusal($, e.agentId, [e.notebook_path]))

    return deny ? { deny } : next(e)
  }).catch(($, e, next) => (next.called || !seen.on ? next(e) : { deny: FAILED }))

  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    const l = await current($)
    if (!l.on) return next(e)
    const deny = (await settingsRefusal($, shellTouchesSettings(e.command))) ?? (await refusal($, e.agentId, shellWrites(e.command)))
    if (deny) return { deny }
    if (!l.checked && isShippingMerge(e.command) && !(await inHarnessRepo($, await $.session.cwd()))) {
      await save($, x => ({ ...x, blocked: x.blocked + 1 }))

      return { deny: NOT_CHECKED }
    }

    return next(e)
  }).catch(($, e, next) => (next.called || !seen.on ? next(e) : { deny: FAILED }))

  // The receipt: under every answer of a locked session, who did the work.
  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    if (e.agentId !== undefined || e.reason !== 'answer') return done
    const l = await read($, lock)
    if (!l.on) return done
    const ran = Object.entries(l.agents).map(([name, n]) => `${name} ${n}`).join(', ')
    $.ui.toast(`Super Harness ${l.by}${l.open ? ' (open mode)' : ''}: agents run: ${ran || 'NONE YET'}. Writes refused: ${l.blocked}.`)

    return done
  })

  on('command.run', { command: 'harness-off' }, async ($, e) => {
    if (!PERSON.includes(e.origin.kind)) return { text: 'Only the person at the prompt can lift the harness lock.' }
    await save($, () => OFF)

    return { text: 'Harness lock off. The next harness command turns it back on.' }
  })

  on('command.run', { command: 'harness-status' }, async ($, e) => {
    const before = await read($, lock)
    const now = await readOwn($)
    const how = `To use your own agent for a role, add it to "agents" in ${SETTINGS}. To let one only help, add its name to "extraWriters".`
    const list = ({ names, swaps, notes, open }: OwnAgents): string =>
      [open ? 'Mode: open, any agent may write in this project.' : 'Mode: locked.', `Swapped agents: ${swapList(swaps) || 'none'}.`, `Extra writers: ${names.join(', ') || 'none'}.`, ...notes, how].join(' ')
    if (!before.on) return { text: `Harness lock: off. ${list(now)}` }
    // Only the person's own look takes in an edited list.
    const mine = PERSON.includes(e.origin.kind)
    if (mine) await save($, l => withOwn(l, now))
    const l = await read($, lock)
    const all = (x: HarnessLock): string[] => [...(x.extra ?? []), ...Object.entries(x.swaps ?? {}).map(([role, name]) => `${name} as ${role}`)]
    const had = all(before)
    const has = all(l)
    const changed = [
      ...(Boolean(before.open) !== Boolean(l.open) ? [`mode ${before.open ? 'open' : 'locked'} to ${l.open ? 'open' : 'locked'}`] : []),
      ...has.filter(x => !had.includes(x)).map(x => `added ${x}`), ...had.filter(x => !has.includes(x)).map(x => `removed ${x}`),
    ]
    const ran = Object.entries(l.agents).map(([name, n]) => `${name} ${n}`).join(', ')

    return {
      text: `Harness lock: on${l.open ? ', open' : ''} (${l.by}). Agents run: ${ran || 'none yet'}. Writes refused: ${l.blocked}. ` +
        `${list({ names: l.extra ?? [], swaps: l.swaps ?? {}, notes: l.extraNotes ?? [], ...(l.open ? { open: true as const } : {}) })}${changed.length > 0 ? ` Changed just now: ${changed.join(', ')}.` : ''} /harness-off lifts the lock.`,
    }
  })

  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'hygiene-panel',
      description: 'Open the Hygiene panel: the last hygiene run, module by module',
    })
    await $.command.register({
      name: 'harness-off',
      description: 'Lift the harness lock, so this session may write files itself',
    })
    await $.command.register({
      name: 'harness-status',
      description: 'Is the harness lock on and in which mode, which agents have run, and which of your own agents take a role or may write',
    })
    if ((await refresh($)) === 'running') watch($)

    return next(e)
  })

  on('command.run', { command: 'hygiene-panel' }, async $ => {
    await refresh($)
    watch($)
    await $.ui.open({ id: PANE, title: 'Hygiene' })

    return { text: 'Hygiene panel opened.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const p = await read($, progress)
    const row = (cells: string[], key: string, bold = false) => (
      <Box key={key} flexDirection="row">
        {cells.map((c, i) => (
          <Box key={`${key}-${i}`} width={Object.values(COLS)[i]} flexShrink={0}>
            <Text bold={bold} wrap="truncate">{c}</Text>
          </Box>
        ))}
      </Box>
    )

    if (p.modules.length === 0) {
      return <Text>No hygiene run on this machine yet. Start one from the Book's Hygiene button.</Text>
    }

    return (
      <Box flexDirection="column" gap={1}>
        <Text>
          {p.status === 'running' ? 'Running' : 'Done'}, started {(p.started ?? '').replace('T', ' ').slice(0, 16)}
        </Text>
        <Box flexDirection="column">
          {row(['Module', 'What it checks', 'Status', 'Found', 'Fixed', 'Open'], 'head', true)}
          {p.modules.map(m =>
            row([m.module, m.checks, m.status, m.found, m.fixed, m.open], m.module),
          )}
        </Box>
        {p.status === 'done' && p.decisions.length > 0 && (
          <Box flexDirection="column">
            <Text bold>Decisions</Text>
            {p.decisions.map((d, i) => (
              <Text key={`d${i}`}>{d}</Text>
            ))}
          </Box>
        )}
      </Box>
    )
  })
}
