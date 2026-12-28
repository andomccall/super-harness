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
  /** A checker has started since the last agent that writes code. */
  checked: boolean
  /** Writes and merges refused since. */
  blocked: number
  /** The project's own writer agents, as listed when the person last typed a harness command. */
  extra?: string[]
  /** Roles the project gave to its own agents, role to agent, taken in at the same moments. */
  swaps?: Record<string, string>
  /** Open mode: any agent may write in this project. Off when absent. Client work never gets it. */
  open?: boolean
  /** A project file was written in open mode, so the run keeps its open mark. */
  wasOpen?: boolean
  /** What was wrong with any of these, in plain words. */
  extraNotes?: string[]
}

declare module 'claude-code' {
  interface PluginState {
    'super-harness': { progress: Shaped<HygieneProgress>; lock: Shaped<HarnessLock> }
  }
}
