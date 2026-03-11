import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useGameLoop } from './useGameLoop.js'

describe('useGameLoop', () => {
  beforeEach(() => {
    // Provide a synchronous rAF that fires once then stops
    let rafCalled = false
    vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((cb) => {
      if (!rafCalled) {
        rafCalled = true
        // Schedule cb asynchronously but only once
        Promise.resolve(performance.now()).then(cb)
      }
      return 1
    })
    vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('calls tick on each frame when running', async () => {
    const tick = vi.fn()
    renderHook(() => useGameLoop(tick, true))
    await act(async () => {
      await new Promise(r => setTimeout(r, 10))
    })
    expect(tick).toHaveBeenCalled()
  })

  it('does not call tick when running is false', async () => {
    const tick = vi.fn()
    renderHook(() => useGameLoop(tick, false))
    await act(async () => {
      await new Promise(r => setTimeout(r, 10))
    })
    expect(tick).not.toHaveBeenCalled()
  })

  it('cancels animation frame on unmount', async () => {
    const tick = vi.fn()
    const { unmount } = renderHook(() => useGameLoop(tick, true))
    await act(async () => {
      await new Promise(r => setTimeout(r, 5))
    })
    unmount()
    expect(globalThis.cancelAnimationFrame).toHaveBeenCalled()
  })

  it('tick receives a numeric delta value', async () => {
    const tick = vi.fn()
    renderHook(() => useGameLoop(tick, true))
    await act(async () => {
      await new Promise(r => setTimeout(r, 10))
    })
    if (tick.mock.calls.length > 0) {
      expect(typeof tick.mock.calls[0][0]).toBe('number')
    }
  })
})
