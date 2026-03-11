import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import GameCanvas from './GameCanvas.jsx'

// Mock requestAnimationFrame so the loop doesn't actually run
beforeEach(() => {
  vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(() => 1)
  vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

  // Mock canvas getContext
  HTMLCanvasElement.prototype.getContext = () => ({
    fillRect: vi.fn(),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 0,
    font: '',
    textAlign: '',
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    arc: vi.fn(),
    ellipse: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    roundRect: vi.fn(),
    fillText: vi.fn(),
    createLinearGradient: () => ({ addColorStop: vi.fn() }),
    closePath: vi.fn(),
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('GameCanvas', () => {
  it('renders a canvas element', () => {
    render(<GameCanvas onProgressChange={vi.fn()} onWaypointReach={vi.fn()} />)
    expect(screen.getByTestId('game-canvas')).toBeInTheDocument()
  })

  it('canvas has correct aria-label', () => {
    render(<GameCanvas onProgressChange={vi.fn()} onWaypointReach={vi.fn()} />)
    expect(screen.getByLabelText('Portfolio game canvas')).toBeInTheDocument()
  })

  it('renders without crashing with no props', () => {
    expect(() => render(<GameCanvas />)).not.toThrow()
  })

  it('registers resize listener', () => {
    const addSpy = vi.spyOn(window, 'addEventListener')
    render(<GameCanvas onProgressChange={vi.fn()} onWaypointReach={vi.fn()} />)
    expect(addSpy).toHaveBeenCalledWith('resize', expect.any(Function))
    addSpy.mockRestore()
  })

  it('removes resize listener on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<GameCanvas onProgressChange={vi.fn()} onWaypointReach={vi.fn()} />)
    unmount()
    expect(removeSpy).toHaveBeenCalledWith('resize', expect.any(Function))
    removeSpy.mockRestore()
  })
})
