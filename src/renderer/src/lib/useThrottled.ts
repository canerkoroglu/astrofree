import { useEffect, useRef, useState } from 'react'

/**
 * The value, followed at most once every `ms`: a single change passes at once, a quick run of
 * them (playing time, holding an arrow key) is sampled, and the last one always arrives.
 * For work too heavy to repeat at every step.
 */
export function useThrottled<T extends string | number>(value: T, ms = 300): T {
  const [out, setOut] = useState(value)
  const last = useRef(0)
  useEffect(() => {
    if (value === out) return
    const apply = () => {
      last.current = Date.now()
      setOut(value)
    }
    const wait = last.current + ms - Date.now()
    if (wait <= 0) return apply()
    const id = window.setTimeout(apply, wait)
    return () => window.clearTimeout(id)
  }, [value, out, ms])
  return out
}
