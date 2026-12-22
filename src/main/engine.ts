// Runs calculations and the city search off the main process, which also handles the window,
// menus and input and must never be kept busy. Two threads: quick calls (the chart on screen,
// place search) never wait behind a long search.
import type { Worker } from 'node:worker_threads'
import createWorker from './engine.worker?nodeWorker'
import type { EngineApi, EngineFn } from './engineApi'
import { logError } from './errorlog'

const QUICK = new Set<EngineFn>(['computeMany', 'findReturn', 'fixedStars', 'planetaryHours', 'searchCities', 'nearestCity', 'cityForZone'])

interface Job {
  fn: EngineFn
  args: unknown[]
  resolve: (v: unknown) => void
  reject: (e: Error) => void
}

class Lane {
  private worker: Worker | null = null
  private jobs = new Map<number, Job>()
  private nextId = 0
  /** The thread has answered at least once. */
  private works = false
  /** Threads cannot start here: calculate in the main process instead. */
  private broken = false

  run(fn: EngineFn, args: unknown[]): Promise<unknown> {
    return new Promise((resolve, reject) => {
      const job = { fn, args, resolve, reject }
      if (this.broken) return this.runHere(job)
      const id = this.nextId++
      this.jobs.set(id, job)
      try {
        this.worker ??= this.start()
        this.worker.postMessage({ id, fn, args })
      } catch (e) {
        this.stopped(e as Error)
      }
    })
  }

  private runHere({ fn, args, resolve, reject }: Job): void {
    import('./engineApi').then((m) => m.runEngine(fn, args)).then(resolve, reject)
  }

  private start(): Worker {
    const w = createWorker({})
    w.on('message', ({ id, value, error }: { id: number; value?: unknown; error?: string }) => {
      this.works = true
      const job = this.jobs.get(id)
      this.jobs.delete(id)
      if (error !== undefined) job?.reject(new Error(error))
      else job?.resolve(value)
    })
    w.on('error', (e) => w === this.worker && this.stopped(e as Error))
    w.on('exit', (code) => w === this.worker && this.stopped(new Error(`Calculation thread stopped (${code})`)))
    return w
  }

  /** The thread died: a new one starts with the next call, unless it never worked at all. */
  private stopped(e: Error): void {
    logError('engine', e)
    const old = this.worker
    this.worker = null
    void old?.terminate()
    const waiting = [...this.jobs.values()]
    this.jobs.clear()
    if (!this.works) this.broken = true
    for (const job of waiting) this.broken ? this.runHere(job) : job.reject(e)
  }
}

const quick = new Lane()
const long = new Lane()

type Engine = { [K in EngineFn]: (...args: Parameters<EngineApi[K]>) => Promise<Awaited<ReturnType<EngineApi[K]>>> }

/** The engine's functions, each run in a calculation thread. */
export const engine = new Proxy({} as Engine, {
  get: (_t, fn: EngineFn) => (...args: unknown[]) => (QUICK.has(fn) ? quick : long).run(fn, args)
})
