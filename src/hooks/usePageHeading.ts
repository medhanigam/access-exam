import { useEffect, useRef } from 'react'

export function usePageHeading<T extends HTMLElement>(title: string, dependency: unknown = title) {
  const ref = useRef<T>(null)

  useEffect(() => {
    document.title = `${title} — ACCESS EXAM`
  }, [title])

  useEffect(() => {
    ref.current?.focus()
  }, [dependency])

  return ref
}
