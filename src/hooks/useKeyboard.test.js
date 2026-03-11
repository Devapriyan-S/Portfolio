import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useKeyboard } from './useKeyboard.js'

describe('useKeyboard', () => {
  it('returns getKeys function', () => {
    const { result } = renderHook(() => useKeyboard())
    expect(typeof result.current.getKeys).toBe('function')
  })

  it('initial state has forward and backward as false', () => {
    const { result } = renderHook(() => useKeyboard())
    const keys = result.current.getKeys()
    expect(keys.forward).toBe(false)
    expect(keys.backward).toBe(false)
  })

  it('sets forward true on ArrowRight keydown', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    })
    expect(result.current.getKeys().forward).toBe(true)
  })

  it('sets forward true on ArrowUp keydown', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))
    })
    expect(result.current.getKeys().forward).toBe(true)
  })

  it('sets backward true on ArrowLeft keydown', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
    })
    expect(result.current.getKeys().backward).toBe(true)
  })

  it('sets backward true on ArrowDown keydown', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }))
    })
    expect(result.current.getKeys().backward).toBe(true)
  })

  it('sets forward false on ArrowRight keyup', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      window.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight' }))
    })
    expect(result.current.getKeys().forward).toBe(false)
  })

  it('sets backward false on ArrowDown keyup', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }))
      window.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowDown' }))
    })
    expect(result.current.getKeys().backward).toBe(false)
  })

  it('ignores unrelated keys', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Space' }))
    })
    expect(result.current.getKeys().forward).toBe(false)
    expect(result.current.getKeys().backward).toBe(false)
  })

  it('removes listeners on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useKeyboard())
    unmount()
    expect(removeSpy).toHaveBeenCalledWith('keydown', expect.any(Function))
    expect(removeSpy).toHaveBeenCalledWith('keyup', expect.any(Function))
    removeSpy.mockRestore()
  })
})
