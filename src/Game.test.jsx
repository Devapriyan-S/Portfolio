import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import Game from './Game.jsx'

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

// framer-motion mock to avoid animation issues in jsdom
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

describe('Game', () => {
  it('renders without crashing', () => {
    render(<Game />)
  })

  it('renders game root element', () => {
    render(<Game />)
    expect(screen.getByTestId('game-root')).toBeInTheDocument()
  })

  it('renders canvas', () => {
    render(<Game />)
    expect(screen.getByTestId('game-canvas')).toBeInTheDocument()
  })

  it('renders progress bar', () => {
    render(<Game />)
    expect(screen.getByTestId('progress-bar')).toBeInTheDocument()
  })

  it('renders controls', () => {
    render(<Game />)
    expect(screen.getByTestId('controls')).toBeInTheDocument()
  })

  it('shows 0% progress initially', () => {
    render(<Game />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })
})
