// A calculation thread: runs one engine function per message and posts its result back.
import { parentPort } from 'node:worker_threads'
import { runEngine, type EngineFn } from './engineApi'

parentPort!.on('message', ({ id, fn, args }: { id: number; fn: EngineFn; args: unknown[] }) => {
  runEngine(fn, args).then(
    (value) => parentPort!.postMessage({ id, value }),
    (e) => parentPort!.postMessage({ id, error: String((e as Error)?.message ?? e) })
  )
})
