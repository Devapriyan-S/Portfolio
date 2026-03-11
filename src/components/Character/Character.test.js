import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  drawCycle,
  drawScooter,
  drawMotorbike,
  drawRider,
  vehicleForProgress,
  scaleForProgress,
} from './Character.js'

// Minimal canvas mock
function makeCtx() {
  return {
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    roundRect: vi.fn(),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 0,
    font: '',
    textAlign: '',
    fillText: vi.fn(),
  }
}

describe('Character drawing functions', () => {
  it('drawCycle runs without throwing', () => {
    const ctx = makeCtx()
    expect(() => drawCycle(ctx, 100, 200, 1, 0)).not.toThrow()
  })

  it('drawCycle calls ctx.save and ctx.restore', () => {
    const ctx = makeCtx()
    drawCycle(ctx, 100, 200, 1, 0)
    expect(ctx.save).toHaveBeenCalled()
    expect(ctx.restore).toHaveBeenCalled()
  })

  it('drawScooter runs without throwing', () => {
    const ctx = makeCtx()
    expect(() => drawScooter(ctx, 100, 200, 1, 0)).not.toThrow()
  })

  it('drawMotorbike runs without throwing', () => {
    const ctx = makeCtx()
    expect(() => drawMotorbike(ctx, 100, 200, 1, 0)).not.toThrow()
  })

  it('drawRider runs without throwing for cycle', () => {
    const ctx = makeCtx()
    expect(() => drawRider(ctx, 100, 200, 1, 0, 'cycle')).not.toThrow()
  })

  it('drawRider runs without throwing for scooter', () => {
    const ctx = makeCtx()
    expect(() => drawRider(ctx, 100, 200, 1, 0, 'scooter')).not.toThrow()
  })

  it('drawRider runs without throwing for motorbike', () => {
    const ctx = makeCtx()
    expect(() => drawRider(ctx, 100, 200, 1, 0, 'motorbike')).not.toThrow()
  })
})

describe('vehicleForProgress', () => {
  it('returns cycle at start', () => {
    expect(vehicleForProgress(0)).toBe('cycle')
  })

  it('returns cycle in school zone', () => {
    expect(vehicleForProgress(0.25)).toBe('cycle')
  })

  it('returns scooter in college zone', () => {
    expect(vehicleForProgress(0.45)).toBe('scooter')
  })

  it('returns motorbike in job zone', () => {
    expect(vehicleForProgress(0.65)).toBe('motorbike')
  })

  it('returns motorbike near end', () => {
    expect(vehicleForProgress(0.99)).toBe('motorbike')
  })
})

describe('scaleForProgress', () => {
  it('returns 0.7 at start', () => {
    expect(scaleForProgress(0)).toBeCloseTo(0.7)
  })

  it('returns 1.0 at end', () => {
    expect(scaleForProgress(1)).toBeCloseTo(1.0)
  })

  it('scales linearly', () => {
    expect(scaleForProgress(0.5)).toBeCloseTo(0.85)
  })
})
