import { describe, it, expect, vi } from 'vitest'
import {
  drawSky,
  drawGround,
  drawRoad,
  drawBackground,
  drawWaypointMarker,
  WORLD_WIDTH,
  GROUND_Y_FRAC,
} from './Scene.js'

function makeCtx() {
  return {
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    arc: vi.fn(),
    ellipse: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    roundRect: vi.fn(),
    fillText: vi.fn(),
    createLinearGradient: vi.fn(() => ({
      addColorStop: vi.fn(),
    })),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 0,
    font: '',
    textAlign: '',
    closePath: vi.fn(),
  }
}

describe('Scene constants', () => {
  it('WORLD_WIDTH is a positive number', () => {
    expect(WORLD_WIDTH).toBeGreaterThan(0)
  })

  it('GROUND_Y_FRAC is between 0 and 1', () => {
    expect(GROUND_Y_FRAC).toBeGreaterThan(0)
    expect(GROUND_Y_FRAC).toBeLessThan(1)
  })
})

describe('drawSky', () => {
  it('runs without throwing at progress 0', () => {
    const ctx = makeCtx()
    expect(() => drawSky(ctx, 800, 600, 0)).not.toThrow()
  })

  it('runs without throwing at progress 0.5', () => {
    const ctx = makeCtx()
    expect(() => drawSky(ctx, 800, 600, 0.5)).not.toThrow()
  })

  it('runs without throwing at progress 0.99', () => {
    const ctx = makeCtx()
    expect(() => drawSky(ctx, 800, 600, 0.99)).not.toThrow()
  })

  it('calls createLinearGradient', () => {
    const ctx = makeCtx()
    drawSky(ctx, 800, 600, 0)
    expect(ctx.createLinearGradient).toHaveBeenCalled()
  })
})

describe('drawGround', () => {
  it('runs without throwing', () => {
    const ctx = makeCtx()
    expect(() => drawGround(ctx, 800, 600, 0)).not.toThrow()
  })

  it('calls fillRect', () => {
    const ctx = makeCtx()
    drawGround(ctx, 800, 600, 0)
    expect(ctx.fillRect).toHaveBeenCalled()
  })
})

describe('drawRoad', () => {
  it('runs without throwing', () => {
    const ctx = makeCtx()
    expect(() => drawRoad(ctx, 800, 600, 0)).not.toThrow()
  })
})

describe('drawBackground', () => {
  it('runs for village zone', () => {
    const ctx = makeCtx()
    expect(() => drawBackground(ctx, 800, 600, 0, 0.05)).not.toThrow()
  })

  it('runs for college zone', () => {
    const ctx = makeCtx()
    expect(() => drawBackground(ctx, 800, 600, 2000, 0.45)).not.toThrow()
  })

  it('runs for job zone', () => {
    const ctx = makeCtx()
    expect(() => drawBackground(ctx, 800, 600, 4000, 0.65)).not.toThrow()
  })

  it('runs for skills zone', () => {
    const ctx = makeCtx()
    expect(() => drawBackground(ctx, 800, 600, 6000, 0.85)).not.toThrow()
  })

  it('runs for finish zone', () => {
    const ctx = makeCtx()
    expect(() => drawBackground(ctx, 800, 600, 8000, 0.95)).not.toThrow()
  })
})

describe('drawWaypointMarker', () => {
  it('runs without throwing', () => {
    const ctx = makeCtx()
    expect(() => drawWaypointMarker(ctx, 100, 600, 0, '#06D6A0', 'Test')).not.toThrow()
  })
})
