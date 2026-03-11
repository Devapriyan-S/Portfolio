import { useEffect, useRef } from 'react'

/**
 * useGameLoop — drives a requestAnimationFrame loop.
 *
 * @param {(delta: number) => void} tick  Called every frame with delta time in seconds.
 * @param {boolean} running               Whether the loop should be active.
 */
export function useGameLoop(tick, running = true) {
  const tickRef = useRef(tick)
  const rafRef = useRef(null)
  const lastTimeRef = useRef(null)

  // Keep tickRef current without restarting the loop
  useEffect(() => {
    tickRef.current = tick
  })

  useEffect(() => {
    if (!running) return

    function frame(timestamp) {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp
      }
      const rawDelta = (timestamp - lastTimeRef.current) / 1000
      // Clamp delta to avoid huge jumps after tab switch
      const delta = Math.min(rawDelta, 0.1)
      lastTimeRef.current = timestamp

      tickRef.current(delta)

      rafRef.current = requestAnimationFrame(frame)
    }

    rafRef.current = requestAnimationFrame(frame)

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
        lastTimeRef.current = null
      }
    }
  }, [running])
}
