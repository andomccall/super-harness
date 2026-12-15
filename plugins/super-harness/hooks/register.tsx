import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { HygieneProgress } from '../types'

// The Hygiene button: a purple button in the band above the prompt. A press runs the
// hygiene skill on this machine and opens a panel fed by the progress.json it writes
// (skills/hygiene/scripts/progress.py).
const PANE = 'hygiene'
const PURPLE = '#6B21A8' // white label on it: 8.7 to 1 (4.5 needed)
const GLOW = '#A855F7'
const RUN_PROMPT =
  'Run the hygiene harness on this machine: the super-harness:hygiene skill, all eight modules, writing progress.json as each module starts and ends.'
const IDLE: HygieneProgress = { status: 'idle', modules: [], decisions: [] }
const progress = atom({ plugin: 'super-harness', key: 'progress' } as const, IDLE, {
  shape: 'hygiene-progress-1',
})
const COLS = { module: 10, checks: 44, status: 9, found: 7, fixed: 9, open: 6 }

type Timer = { cancel: () => void }
// `since`: the `started` stamp of the run on screen when the button was pressed. The poll
// stops only on a `done` from a newer run, so a finished run's file never ends it early.
const live: { file: string; lastText: string; poll: Timer | undefined; since: string | undefined } = {
  file: '',
  lastText: '',
  poll: undefined,
  since: undefined,
}

async function refresh($: EngineInterface): Promise<HygieneProgress['status']> {
  if (!live.file) {
    live.file = `${(await $.env.get('HOME')) ?? ''}/.claude/hygiene-log/progress.json`
  }
  let text = ''
  try {
    text = await $.fs.read(live.file)
  } catch {
    return 'idle'
  }
  if (text !== live.lastText) {
    live.lastText = text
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
  if (live.poll) return
  live.poll = $.clock.every(2000, async () => {
    const status = await refresh($)
    const started = (await read($, progress)).started
    const isNewRun = live.since === undefined || started !== live.since
    if (status === 'done' && isNewRun && live.poll) {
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

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const p = await read($, progress)
    const done = p.modules.filter(m => m.status === 'done').length
    const note =
      p.status === 'running'
        ? `running, ${done} of ${p.modules.length} modules done`
        : p.status === 'done'
          ? `last run ${(p.updated ?? '').slice(0, 10)}: ${p.decisions.length} decisions`
          : ''

    return (
      <Box flexDirection="row" gap={1} alignItems="center">
        <Box backgroundColor={PURPLE} borderStyle="round" borderColor={GLOW} paddingX={1}>
          <Button
            key="hygiene"
            label="Hygiene"
            onPress={async () => {
              await $.ui.open({ id: PANE, title: 'Hygiene' })
              if (p.status !== 'running') {
                live.since = p.started ?? ''
                void $.prompt.submit({ text: RUN_PROMPT }).catch(() => $.ui.toast("Hygiene: could not start the run"))
              }
              watch($)
            }}
          >
            <Text color="#FFFFFF" bold>
              Hygiene
            </Text>
          </Button>
        </Box>
        {note !== '' && <Text dimColor>{note}</Text>}
      </Box>
    )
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
      return <Text>No hygiene run on this machine yet. Press Hygiene to start one.</Text>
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
