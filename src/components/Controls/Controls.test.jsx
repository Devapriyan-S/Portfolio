import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Controls from './Controls.jsx'

describe('Controls', () => {
  it('renders without crashing', () => {
    render(<Controls onForward={vi.fn()} onBackward={vi.fn()} />)
    expect(screen.getByTestId('controls')).toBeInTheDocument()
  })

  it('renders forward button', () => {
    render(<Controls onForward={vi.fn()} onBackward={vi.fn()} />)
    expect(screen.getByLabelText('Move forward')).toBeInTheDocument()
  })

  it('renders backward button', () => {
    render(<Controls onForward={vi.fn()} onBackward={vi.fn()} />)
    expect(screen.getByLabelText('Move backward')).toBeInTheDocument()
  })

  it('calls onForward(true) on forward button pointer down', () => {
    const onForward = vi.fn()
    render(<Controls onForward={onForward} onBackward={vi.fn()} />)
    fireEvent.pointerDown(screen.getByLabelText('Move forward'))
    expect(onForward).toHaveBeenCalledWith(true)
  })

  it('calls onForward(false) on forward button pointer up', () => {
    const onForward = vi.fn()
    render(<Controls onForward={onForward} onBackward={vi.fn()} />)
    fireEvent.pointerUp(screen.getByLabelText('Move forward'))
    expect(onForward).toHaveBeenCalledWith(false)
  })

  it('calls onForward(false) on forward button pointer leave', () => {
    const onForward = vi.fn()
    render(<Controls onForward={onForward} onBackward={vi.fn()} />)
    fireEvent.pointerLeave(screen.getByLabelText('Move forward'))
    expect(onForward).toHaveBeenCalledWith(false)
  })

  it('calls onBackward(true) on backward button pointer down', () => {
    const onBackward = vi.fn()
    render(<Controls onForward={vi.fn()} onBackward={onBackward} />)
    fireEvent.pointerDown(screen.getByLabelText('Move backward'))
    expect(onBackward).toHaveBeenCalledWith(true)
  })

  it('calls onBackward(false) on backward button pointer up', () => {
    const onBackward = vi.fn()
    render(<Controls onForward={vi.fn()} onBackward={onBackward} />)
    fireEvent.pointerUp(screen.getByLabelText('Move backward'))
    expect(onBackward).toHaveBeenCalledWith(false)
  })
})
