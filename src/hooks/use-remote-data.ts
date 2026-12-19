import { useEffect, useState } from 'react'

export function useRemoteData<T>(load: (signal: AbortSignal) => Promise<T>, initial: T) {
  const [data, setData] = useState(initial)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 12000)
    let active = true
    load(controller.signal)
      .then((value) => {
        if (!active) return
        setData(value)
        setStatus('ready')
      })
      .catch(() => {
        if (active) setStatus('error')
      })
      .finally(() => clearTimeout(timer))
    return () => {
      active = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [load, attempt])

  function retry() {
    setStatus('loading')
    setAttempt((n) => n + 1)
  }
  return { data, status, retry }
}
