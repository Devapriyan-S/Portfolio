import { useEffect, useRef, useCallback } from 'react'

/**
 * useKeyboard — tracks which directional keys are currently held down.
 * Returns a ref-based getter so the game loop can read state without
 * triggering re-renders on every frame.
 *
 * Returns { getKeys }
 *   getKeys() → { forward: boolean, backward: boolean }
 */
export function useKeyboard() {
  const keys = useRef({ forward: false, backward: false })

  useEffect(() => {
    const FORWARD = new Set(['ArrowRight', 'ArrowUp'])
    const BACKWARD = new Set(['ArrowLeft', 'ArrowDown'])

    function onKeyDown(e) {
      if (FORWARD.has(e.key)) {
        e.preventDefault()
        keys.current.forward = true
      } else if (BACKWARD.has(e.key)) {
        e.preventDefault()
        keys.current.backward = true
      }
    }

    function onKeyUp(e) {
      if (FORWARD.has(e.key)) {
        keys.current.forward = false
      } else if (BACKWARD.has(e.key)) {
        keys.current.backward = false
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  const getKeys = useCallback(() => keys.current, [])

  return { getKeys, keys }
}
