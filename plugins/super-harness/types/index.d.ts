export type HygieneModule = {
  module: string
  checks: string
  status: 'queued' | 'running' | 'done'
  found: string
  fixed: string
  open: string
}

export type HygieneProgress = {
  status: 'idle' | 'running' | 'done'
  started?: string
  updated?: string
  modules: HygieneModule[]
  decisions: string[]
}

declare module 'claude-code' {
  interface PluginState {
    'super-harness': { progress: Shaped<HygieneProgress> }
  }
}
