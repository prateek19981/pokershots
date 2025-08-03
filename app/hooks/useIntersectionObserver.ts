import React, { useEffect, useRef, useCallback, useState } from 'react'

// Type definitions for Intersection Observer
declare global {
  interface Window {
    IntersectionObserver: any
  }
}

type IntersectionObserverEntry = any

interface UseIntersectionObserverOptions {
  root?: any
  rootMargin?: string
  threshold?: number | number[]
  enabled?: boolean
}

interface UseIntersectionObserverReturn {
  ref: React.RefObject<any>
  isIntersecting: boolean
  entry: IntersectionObserverEntry | null
}

export const useIntersectionObserver = (
  callback?: (entry: IntersectionObserverEntry) => void,
  options: UseIntersectionObserverOptions = {}
): UseIntersectionObserverReturn => {
  const { root, rootMargin = '0px', threshold = 0, enabled = true } = options
  const ref = useRef<any>(null)
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null)

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries
    setIsIntersecting(entry.isIntersecting)
    setEntry(entry)

    if (callback && entry.isIntersecting) {
      callback(entry)
    }
  }, [callback])

  useEffect(() => {
    if (!enabled || typeof (globalThis as any).window === 'undefined') return

    const IntersectionObserver = ((globalThis as any).window as any).IntersectionObserver
    if (!IntersectionObserver || !ref.current) return

    const observer = new IntersectionObserver(handleIntersection, {
      root,
      rootMargin,
      threshold
    })

    observer.observe(ref.current)

    return () => {
      observer.disconnect()
    }
  }, [enabled, root, rootMargin, threshold, handleIntersection])

  return { ref, isIntersecting, entry }
}

// Specialized hook for scroll end detection
export const useScrollEndDetection = (
  onEndReached: () => void,
  options: {
    root?: any
    rootMargin?: string
    threshold?: number
    enabled?: boolean
    delay?: number
  } = {}
) => {
  const { root, rootMargin = '100px', threshold = 0.1, enabled = true, delay = 1000 } = options
  const isEndReachedTriggered = useRef(false)

  const handleIntersection = useCallback((entry: IntersectionObserverEntry) => {
    if (entry.isIntersecting && !isEndReachedTriggered.current) {
      isEndReachedTriggered.current = true
      onEndReached()

      // Reset the flag after a delay to allow for new data to load
      setTimeout(() => {
        isEndReachedTriggered.current = false
      }, delay)
    }
  }, [onEndReached, delay])

  return useIntersectionObserver(handleIntersection, {
    root,
    rootMargin,
    threshold,
    enabled
  })
}