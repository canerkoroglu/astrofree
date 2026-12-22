// Answers being written. Each belongs to the chart and conversation it was asked in, not to the
// chat panel on screen: opening another chart or closing the panel neither moves nor loses it.
import { useEffect, useReducer, useRef } from 'react'
import type { AiEvent, AiMessage, ChartChats, ChatSession, ProviderId } from '@shared/types'

export interface ChatRun {
  id: string
  /** Chart the conversation belongs to. */
  key: string
  session: Pick<ChatSession, 'id' | 'createdAt' | 'title'>
  provider: ProviderId
  messages: AiMessage[]
  status: string
  started: number
  /** The request has gone out (before that, candidate dates are computed). */
  sent?: boolean
}

/** How often a streaming answer is redrawn (ms): the whole answer is laid out again each time. */
const STREAM_MS = 60

const runs = new Map<string, ChatRun>() // by chart
const errors = new Map<string, string>() // last failure, by chart
const pending = new Map<string, { text: string; timer: number }>() // by run id
const ending = new Set<string>()
const redraws = new Set<() => void>()
const endings = new Set<(run: ChatRun, chats: ChartChats | null) => void>()
let listening = false

const redraw = () => redraws.forEach((f) => f())
const byId = (id: string) => [...runs.values()].find((r) => r.id === id)

/** Change a run; ignored once it is over. */
export function updateRun(id: string, change: Partial<ChatRun>): void {
  const run = byId(id)
  if (!run) return
  runs.set(run.key, { ...run, ...change })
  redraw()
}

/** An answer for this chart is being written or stored. */
export const isBusy = (key: string) => runs.has(key)
export const isRunning = (id: string) => !!byId(id) && !ending.has(id)

function flush(id: string): void {
  const p = pending.get(id)
  if (!p) return
  window.clearTimeout(p.timer)
  pending.delete(id)
  const run = byId(id)
  if (!run) return
  const last = run.messages[run.messages.length - 1]
  const messages: AiMessage[] =
    last?.role === 'assistant' ? [...run.messages.slice(0, -1), { ...last, content: last.content + p.text }] : [...run.messages, { role: 'assistant', content: p.text }]
  updateRun(id, { messages, status: '' })
}

function onEvent(e: AiEvent): void {
  if (!isRunning(e.id)) return
  if (e.type === 'delta') {
    const p = pending.get(e.id)
    if (p) p.text += e.text
    else pending.set(e.id, { text: e.text, timer: window.setTimeout(() => flush(e.id), STREAM_MS) })
    return
  }
  flush(e.id)
  if (e.type === 'status') updateRun(e.id, { status: e.text })
  else if (e.type === 'usage') {
    const m = byId(e.id)!.messages
    const last = m[m.length - 1]
    if (last?.role === 'assistant') updateRun(e.id, { messages: [...m.slice(0, -1), { ...last, usage: e.usage }] })
  } else void endRun(e.id, e.type === 'error' ? e.message : '')
}

export function startRun(run: ChatRun): void {
  if (!listening) {
    listening = true
    window.astro.ai.onEvent(onEvent)
  }
  errors.delete(run.key)
  runs.set(run.key, run)
  redraw()
}

/** Over (answered, failed or stopped): store the conversation, then hand it back to the panel. */
export async function endRun(id: string, error = ''): Promise<void> {
  if (!isRunning(id)) return
  ending.add(id)
  const run = byId(id)!
  if (error) errors.set(run.key, error)
  const chats = await window.astro.chats
    .save(run.key, { ...run.session, updatedAt: Date.now(), provider: run.provider, messages: run.messages })
    .catch(() => null)
  ending.delete(id)
  if (!byId(id)) return // its chart was deleted meanwhile
  runs.delete(run.key)
  endings.forEach((f) => f(run, chats))
  redraw()
}

/** These charts are being deleted: stop their answers and store nothing. */
export function dropRuns(keys: string[]): void {
  for (const key of keys) {
    errors.delete(key)
    const run = runs.get(key)
    if (!run) continue
    window.astro.ai.cancel(run.id)
    window.clearTimeout(pending.get(run.id)?.timer)
    pending.delete(run.id)
    runs.delete(key)
  }
  redraw()
}

export function clearError(key: string): void {
  if (errors.delete(key)) redraw()
}

/** The answer being written for a chart, and why its last one failed. */
export function useChatRun(key: string, onEnd: (run: ChatRun, chats: ChartChats | null) => void): { run: ChatRun | undefined; error: string } {
  const [, force] = useReducer((n: number) => n + 1, 0)
  const end = useRef(onEnd)
  end.current = onEnd
  useEffect(() => {
    const f = (run: ChatRun, chats: ChartChats | null) => end.current(run, chats)
    redraws.add(force)
    endings.add(f)
    return () => {
      redraws.delete(force)
      endings.delete(f)
    }
  }, [])
  return { run: runs.get(key), error: errors.get(key) ?? '' }
}

let lastInject = 0
/** True once per prompt sent from elsewhere in the app: reopening the panel must not ask it again. */
export function claimInject(id: number): boolean {
  if (id === lastInject) return false
  lastInject = id
  return true
}
