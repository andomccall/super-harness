import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { HarnessLock, HygieneProgress } from '../types'
import {
  commandIn, isChecker, isShippingMerge, leadMayWrite, rosterName, runSkill, shellWrites,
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
const OFF: HarnessLock = { on: false, by: '', agents: {}, blocked: 0 }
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

async function turnOn($: EngineInterface, by: string): Promise<void> {
  await save($, l => (l.on ? { ...l, by } : { ...OFF, on: true, by }))
}

const BRIEF = (by: string, root: string): string =>
  `The harness lock is on for this session (${by}, rule 51). You are the lead: you route and log, ` +
  "you don't do the step. For each step, read its row in " +
  `${root}/play/step-registry.md, spawn ` +
  'the writer agent that row names with the Agent tool, then each checker it names, and call its ' +
  'skills with the Skill tool. Reading the step files is not running them. Your own file writes are ' +
  'refused, except run.md, STATUS.md, crm.md, overrides.md, stop-* and handoff* files, memory and ' +
  "scratch. Don't work around a refusal: spawn the named agent. If a step can't run, say which and why."

const REFUSED = (what: string, who: string, root: string): string =>
  `Super Harness lock: ${who} can't write ${what}. The step's named writer does. Read the step's row in ` +
  `${root}/play/step-registry.md and spawn that agent (super-harness:scout, design, marketer, operator, goals, ` +
  'build or db) with what you have as input. Do not write it another way, in the shell or in scratch ' +
  'to copy over. For your own log (run.md, STATUS.md) use the Edit tool; put probe scripts in scratch. ' +
  'Only the person can lift this, by typing /harness-off.'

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

/** Why this call may not write these files, or undefined when it may. */
async function refusal(
  $: EngineInterface, agentId: string | undefined, paths: readonly string[],
): Promise<string | undefined> {
  const held = paths.filter(p => !leadMayWrite(p))
  if (held.length === 0 || !(await read($, lock)).on) return undefined
  let who = 'the main session'
  if (agentId !== undefined) {
    const type = (await $.agent.list()).find(a => a.id === agentId)?.type
    if (rosterName(type)) return undefined
    who = `a ${type ?? 'helper'} agent`
  }
  const cwd = await $.session.cwd()
  const outside: string[] = []
  for (const p of held) {
    const dir = p.startsWith('/') ? p.slice(0, p.lastIndexOf('/')) : cwd
    if (!(await inHarnessRepo($, dir))) outside.push(p)
  }
  if (outside.length === 0) return undefined
  await save($, l => ({ ...l, blocked: l.blocked + 1 }))

  return REFUSED(outside.join(', '), who, $.plugin.root)
}

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    const isPerson = PERSON.includes(e.origin.kind) && e.isMeta !== true
    const by = isPerson ? commandIn(e.text) : undefined
    if (!by) return next(e)
    await turnOn($, by)

    return next({ ...e, context: [...(e.context ?? []), BRIEF(by, $.plugin.root)] })
  }).catch(($, e, next) =>
    next.called || !commandIn(e.text)
      ? next(e)
      : { drop: "The Super Harness lock couldn't turn on, so the command wasn't run. Restart the session and type it again." },
  )

  on('tool.call', { tool: 'Skill' }, async ($, e, next) => {
    const name = e.agentId === undefined ? runSkill(e.skill) : undefined
    if (name && !(await read($, lock)).on) await turnOn($, `the ${name} skill`)

    return next(e)
  })

  on('agent.spawn', async ($, e, next) => {
    const started = await next(e)
    const name = rosterName(e.subagentType)
    if (name && started.deny === undefined && (await read($, lock)).on) {
      await save($, l => ({ ...l, agents: { ...l.agents, [name]: (l.agents[name] ?? 0) + 1 } }))
    }

    return started
  })

  on('tool.call', { tool: 'Write' }, async ($, e, next) => {
    const deny = await refusal($, e.agentId, [e.file_path])

    return deny ? { deny } : next(e)
  }).catch(($, e, next) => (next.called ? next(e) : { deny: FAILED }))
  on('tool.call', { tool: 'Edit' }, async ($, e, next) => {
    const deny = await refusal($, e.agentId, [e.file_path])

    return deny ? { deny } : next(e)
  }).catch(($, e, next) => (next.called ? next(e) : { deny: FAILED }))
  on('tool.call', { tool: 'NotebookEdit' }, async ($, e, next) => {
    const deny = await refusal($, e.agentId, [e.notebook_path])

    return deny ? { deny } : next(e)
  }).catch(($, e, next) => (next.called ? next(e) : { deny: FAILED }))

  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    const deny = await refusal($, e.agentId, shellWrites(e.command))
    if (deny) return { deny }
    if (isShippingMerge(e.command)) {
      const l = await read($, lock)
      if (l.on && !Object.keys(l.agents).some(isChecker) && !(await inHarnessRepo($, await $.session.cwd()))) {
        await save($, x => ({ ...x, blocked: x.blocked + 1 }))

        return { deny: 'Super Harness lock: nothing merges before a checker agent has run in this session (rule 22). Spawn super-harness:review on the PR first.' }
      }
    }

    return next(e)
  }).catch(($, e, next) => (next.called ? next(e) : { deny: FAILED }))

  // The receipt: under every answer of a locked session, who did the work.
  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    if (e.agentId !== undefined || e.reason !== 'answer') return done
    const l = await read($, lock)
    if (!l.on) return done
    const ran = Object.entries(l.agents).map(([name, n]) => `${name} ${n}`).join(', ')
    $.ui.toast(`Super Harness ${l.by}: agents run: ${ran || 'NONE YET'}. Writes refused: ${l.blocked}.`)

    return done
  })

  on('command.run', { command: 'harness-off' }, async ($, e) => {
    if (!PERSON.includes(e.origin.kind)) return { text: 'Only the person at the prompt can lift the harness lock.' }
    await save($, () => OFF)

    return { text: 'Harness lock off. The next harness command turns it back on.' }
  })

  on('command.run', { command: 'harness-status' }, async $ => {
    const l = await read($, lock)
    if (!l.on) return { text: 'Harness lock: off.' }
    const ran = Object.entries(l.agents).map(([name, n]) => `${name} ${n}`).join(', ')

    return { text: `Harness lock: on (${l.by}). Agents run: ${ran || 'none yet'}. Writes refused: ${l.blocked}. /harness-off lifts it.` }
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
      description: 'Is the harness lock on, and which Super Harness agents have run',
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
