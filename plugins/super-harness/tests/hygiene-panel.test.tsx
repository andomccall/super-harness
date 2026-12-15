import { expect, mock, test } from 'claude-code/testing'

const PANE = {
  plugin: 'super-harness',
  component: 'Pane',
  requestId: 'hygiene',
  props: {
    title: 'Hygiene',
    isFocused: false,
    bodyColumns: 100,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 30 },
    view: {},
  },
} as const

const RUN_PANEL = {
  command: 'hygiene-panel',
  args: '',
  origin: { kind: 'composer' },
  presentation: { isFullscreen: false, columns: 100 },
} as const

const RUN = JSON.stringify({
  status: 'done',
  started: '2026-12-15T10:00:00-06:00',
  updated: '2026-12-15T10:20:00-06:00',
  modules: [
    { module: 'space', checks: 'disk hogs', status: 'done', found: '4', fixed: '3.4G', open: '1' },
  ],
  decisions: ['1. Erase the used simulators (10G)'],
})

test('/hygiene-panel opens the panel and there is no band above the prompt', async ($, on) => {
  const opened: string[] = []
  on('command.register', () => ({ value: { command: 'hygiene-panel' } }))
  on('env.get', () => ({ value: '/home/op' }))
  on('fs.read', () => {
    throw new Error('ENOENT')
  })
  on('ui.open', (_, e) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  mock.clock(on)
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const r = await $.command.run(RUN_PANEL)
  expect(opened).toEqual(['hygiene'])
  expect(r.text).toContain('Hygiene panel')
})

test('the panel shows each module and the decisions', async ($, on) => {
  on('command.register', () => ({ value: { command: 'hygiene-panel' } }))
  on('env.get', () => ({ value: '/home/op' }))
  on('fs.read', () => ({ value: RUN }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    expect((await ui.find({ type: 'Text', text: /3\.4G/ }))?.text).toBe('3.4G')
    expect((await ui.find({ type: 'Text', text: /simulators/ }))?.text).toContain('10G')
    await ui.unmount()
  }
})

test('an open panel picks up a run started after it opened', async ($, on) => {
  let file = RUN
  const clock = mock.clock(on)
  on('command.register', () => ({ value: { command: 'hygiene-panel' } }))
  on('env.get', () => ({ value: '/home/op' }))
  on('fs.read', () => ({ value: file }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.command.run(RUN_PANEL)
  await clock.advance(2000) // the old run still reads done: the panel keeps watching

  file = RUN.replaceAll('"status":"done"', '"status":"running"').replace('2026-12-15T10:00:00-06:00', '2026-12-16T09:00:00-06:00')
  await clock.advance(2000)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect((await ui.find({ type: 'Text', text: /running/ }))?.text).toContain('running')
  await ui.unmount()
})
