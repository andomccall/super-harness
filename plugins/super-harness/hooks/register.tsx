import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { HygieneProgress } from '../types'

// The Hygiene panel: `/hygiene-panel` opens a pane fed by the progress.json a hygiene run
// writes (skills/hygiene/scripts/progress.py). The run itself starts from the Super Harness
// Book's purple Hygiene button, which copies the prompt; nothing sits above the prompt.
const PANE = 'hygiene'
const IDLE: HygieneProgress = { status: 'idle', modules: [], decisions: [] }
const progress = atom({ plugin: 'super-harness', key: 'progress' } as const, IDLE, {
  shape: 'hygiene-progress-1',
})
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

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'hygiene-panel',
      description: 'Open the Hygiene panel: the last hygiene run, module by module',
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
