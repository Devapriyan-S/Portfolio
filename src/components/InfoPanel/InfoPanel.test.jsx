import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import InfoPanel from './InfoPanel.jsx'

// framer-motion animations may need mocking in jsdom
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion')
  return {
    ...actual,
    AnimatePresence: ({ children }) => children,
    motion: {
      ...actual.motion,
      div: ({ children, ...props }) => {
        // filter out framer-motion-only props
        const { initial, animate, exit, transition, whileHover, whileTap, ...rest } = props
        return <div {...rest}>{children}</div>
      },
    },
  }
})

describe('InfoPanel', () => {
  it('renders nothing when waypointId is null', () => {
    const { container } = render(<InfoPanel waypointId={null} onClose={vi.fn()} />)
    expect(container.firstChild).toBeNull()
  })

  it('renders panel with correct title for school waypoint', () => {
    render(<InfoPanel waypointId="school" onClose={vi.fn()} />)
    expect(screen.getByText('KRP Matriculation HSS')).toBeInTheDocument()
  })

  it('renders panel for college waypoint', () => {
    render(<InfoPanel waypointId="college" onClose={vi.fn()} />)
    expect(screen.getByText(/Sri Shakthi/)).toBeInTheDocument()
  })

  it('renders panel for job waypoint', () => {
    render(<InfoPanel waypointId="job" onClose={vi.fn()} />)
    expect(screen.getByText(/Counton AI/)).toBeInTheDocument()
  })

  it('renders panel for contact waypoint', () => {
    render(<InfoPanel waypointId="contact" onClose={vi.fn()} />)
    expect(screen.getByText(/Quest Complete/)).toBeInTheDocument()
  })

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn()
    render(<InfoPanel waypointId="school" onClose={onClose} />)
    fireEvent.click(screen.getByLabelText('Close info panel'))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('has data-testid info-panel', () => {
    render(<InfoPanel waypointId="school" onClose={vi.fn()} />)
    expect(screen.getByTestId('info-panel')).toBeInTheDocument()
  })

  it('auto-closes after timeout for non-contact waypoints', async () => {
    vi.useFakeTimers()
    const onClose = vi.fn()
    render(<InfoPanel waypointId="school" onClose={onClose} />)
    await act(async () => {
      vi.advanceTimersByTime(6100)
    })
    expect(onClose).toHaveBeenCalled()
    vi.useRealTimers()
  })

  it('does not auto-close for contact waypoint', async () => {
    vi.useFakeTimers()
    const onClose = vi.fn()
    render(<InfoPanel waypointId="contact" onClose={onClose} />)
    await act(async () => {
      vi.advanceTimersByTime(10000)
    })
    expect(onClose).not.toHaveBeenCalled()
    vi.useRealTimers()
  })
})
