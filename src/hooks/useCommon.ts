import { useState, useEffect, useCallback } from 'react'

/**
 * Hook for debouncing values
 */
export const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}

/**
 * Hook for managing local storage
 */
export const useLocalStorage = <T,>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      console.error(`Error reading from localStorage: ${key}`)
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStore)
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch {
        console.error(`Error writing to localStorage: ${key}`)
      }
    },
    [key, storedValue]
  )

  return [storedValue, setValue]
}

/**
 * Hook for managing media queries
 */
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    if (media.matches !== matches) {
      setMatches(media.matches)
    }

    const listener = () => setMatches(media.matches)
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [matches, query])

  return matches
}

/**
 * Hook for detecting mobile devices
 */
export const useIsMobile = (): boolean => {
  return useMediaQuery('(max-width: 768px)')
}

/**
 * Hook for detecting tablet devices
 */
export const useIsTablet = (): boolean => {
  return useMediaQuery('(min-width: 769px) and (max-width: 1024px)')
}

/**
 * Hook for detecting desktop devices
 */
export const useIsDesktop = (): boolean => {
  return useMediaQuery('(min-width: 1025px)')
}

/**
 * Hook for keyboard events
 */
export const useKeyPress = (targetKey: string, callback: () => void): void => {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === targetKey) {
        callback()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [targetKey, callback])
}

/**
 * Hook for keyboard shortcuts (Ctrl+K, etc.)
 */
export const useKeyboardShortcut = (
  combination: string[],
  callback: () => void,
  enabled = true
): void => {
  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (event: KeyboardEvent) => {
      const { ctrlKey, metaKey, shiftKey, altKey, key } = event
      const isCtrl = ctrlKey || metaKey
      const isShift = shiftKey
      const isAlt = altKey

      let matches = true

      for (const mod of combination) {
        if (mod === 'ctrl' && !isCtrl) matches = false
        if (mod === 'shift' && !isShift) matches = false
        if (mod === 'alt' && !isAlt) matches = false
        if (mod.length === 1 && key.toLowerCase() !== mod.toLowerCase()) matches = false
      }

      if (matches) {
        event.preventDefault()
        callback()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [combination, callback, enabled])
}

/**
 * Hook for managing mouse position
 */
export const useMousePosition = (): { x: number; y: number } => {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return position
}

/**
 * Hook for detecting if element is in viewport
 */
export const useInView = (ref: React.RefObject<HTMLElement>): boolean => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])

  return isVisible
}

/**
 * Hook for previous value
 */
export const usePrevious = <T,>(value: T): T | undefined => {
  const [prev, setPrev] = useState<T | undefined>()

  useEffect(() => {
    setPrev(value)
  }, [value])

  return prev
}

/**
 * Hook for async operations
 */
export const useAsync = <T,>(
  asyncFunction: () => Promise<T>,
  immediate = true
): { status: 'idle' | 'pending' | 'success' | 'error'; value: T | null; error: Error | null } => {
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  const [value, setValue] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)

  const execute = useCallback(async () => {
    setStatus('pending')
    setValue(null)
    setError(null)

    try {
      const response = await asyncFunction()
      setValue(response)
      setStatus('success')
      return response
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'))
      setStatus('error')
    }
  }, [asyncFunction])

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [execute, immediate])

  return { status, value, error }
}

/**
 * Hook for managing toggle state
 */
export const useToggle = (initial = false): [boolean, () => void] => {
  const [state, setState] = useState(initial)
  const toggle = useCallback(() => setState(prev => !prev), [])
  return [state, toggle]
}

/**
 * Hook for managing array state
 */
export const useArray = <T,>(
  initial: T[]
): {
  array: T[]
  push: (item: T) => void
  remove: (item: T) => void
  filter: (predicate: (item: T) => boolean) => void
  update: (index: number, item: T) => void
  clear: () => void
} => {
  const [array, setArray] = useState<T[]>(initial)

  return {
    array,
    push: useCallback(
      (item: T) => setArray(a => [...a, item]),
      []
    ),
    remove: useCallback(
      (item: T) => setArray(a => a.filter(current => current !== item)),
      []
    ),
    filter: useCallback(
      (predicate: (item: T) => boolean) => setArray(a => a.filter(predicate)),
      []
    ),
    update: useCallback(
      (index: number, item: T) => setArray(a => [...a.slice(0, index), item, ...a.slice(index + 1)]),
      []
    ),
    clear: useCallback(() => setArray([]), []),
  }
}
