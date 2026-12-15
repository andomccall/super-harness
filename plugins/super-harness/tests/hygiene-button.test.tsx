import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'super-harness',
  component: 'AbovePrompt',
  props: { hasSurvey: false },
} as const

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

const RUN = JSON.stringify({
  status: 'done',
  started: '2026-12-15T10:00:00-06:00',
  updated: '2026-12-15T10:20:00-06:00',
  modules: [
    { module: 'space', checks: 'disk hogs', status: 'done', found: '4', fixed: '3.4G', open: '1' },
  ],
  decisions: ['1. Erase the used simulators (10G)'],
})

test('the button runs the hygiene skill and opens the panel, on every surface', async ($, on) => {
  const opened: string[] = []
  const sent: string[] = []
  on('command.register', () => ({ value: { command: 'hygiene-panel' } }))
  on('env.get', () => ({ value: '/home/op' }))
  on('fs.read', () => {
    throw new Error('ENOENT')
  })
  on('ui.open', (_, e) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  on('prompt.submit', (_, e) => {
    sent.push(e.text)
    return { text: e.text }
  })
  on('clock.every', () => ({ value: { cancel: () => {} } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    await ui.press({ key: 'hygiene' })
    await ui.unmount()
  }
  expect(opened).toEqual(['hygiene', 'hygiene'])
  expect(sent[0]).toContain('super-harness:hygiene')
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
