import { useCallback, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const storageKey = `nexora:${key}`

  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  const update = useCallback(
    (next) => {
      setValue(next)
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next))
      } catch {
        // Storage can be unavailable in private mode; the app still works without it.
      }
    },
    [storageKey],
  )

  return [value, update]
}
