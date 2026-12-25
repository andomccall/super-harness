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

/** The harness lock: on from a harness command until the person types /harness-off. */
export type HarnessLock = {
  on: boolean
  /** The command that turned it on, as typed. */
  by: string
  /** Play agents started since, by name. */
  agents: Record<string, number>
  /** Writes refused since. */
  blocked: number
}

declare module 'claude-code' {
  interface PluginState {
    'super-harness': { progress: Shaped<HygieneProgress>; lock: Shaped<HarnessLock> }
  }
}
