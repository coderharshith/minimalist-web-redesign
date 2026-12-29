import { useMemo, useSyncExternalStore } from 'react'

export function useMedia(query) {
  const media = useMemo(() => window.matchMedia(query), [query])
  return useSyncExternalStore(
    (update) => {
      media.addEventListener('change', update)
      return () => media.removeEventListener('change', update)
    },
    () => media.matches,
  )
}
