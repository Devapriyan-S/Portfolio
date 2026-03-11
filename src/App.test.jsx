import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

// Mock rAF so the game loop doesn't run
beforeEach(() => {
  vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(() => 1)
  vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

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

vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion')
  return {
    ...actual,
    AnimatePresence: ({ children }) => children,
    motion: {
      ...actual.motion,
      div: ({ children, initial, animate, exit, transition, ...rest }) => (
        <div {...rest}>{children}</div>
      ),
    },
  }
})

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
  })

  it('renders the game root', () => {
    render(<App />)
    expect(screen.getByTestId('game-root')).toBeInTheDocument()
  })

  it('renders the canvas', () => {
    render(<App />)
    expect(screen.getByTestId('game-canvas')).toBeInTheDocument()
  })

  it('renders the progress bar', () => {
    render(<App />)
    expect(screen.getByTestId('progress-bar')).toBeInTheDocument()
  })

  it('renders the controls', () => {
    render(<App />)
    expect(screen.getByTestId('controls')).toBeInTheDocument()
  })

  it('shows Village Home zone initially', () => {
    render(<App />)
    expect(screen.getByText('Village Home')).toBeInTheDocument()
  })
})
