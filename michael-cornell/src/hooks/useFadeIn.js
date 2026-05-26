import { useEffect, useRef } from 'react'

/**
 * useFadeIn — IntersectionObserver-based scroll fade hook.
 * Adds `visibleClass` to the element once it enters the viewport,
 * then disconnects. Respects `prefers-reduced-motion: reduce` by
 * applying the visible state immediately (no transition).
 *
 * @param visibleClass — CSS module class to apply when intersecting
 * @param threshold     — IntersectionObserver threshold (default 0.08)
 */
export function useFadeIn(visibleClass, threshold = 0.08) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !visibleClass) return

    // Respect reduced motion: skip animation, show immediately.
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      el.classList.add(visibleClass)
      return
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(visibleClass)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [visibleClass, threshold])

  return ref
}
