import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProgressBar from './ProgressBar.jsx'

describe('ProgressBar', () => {
  it('renders without crashing', () => {
    render(<ProgressBar progress={0} />)
    expect(screen.getByTestId('progress-bar')).toBeInTheDocument()
  })

  it('shows 0% at start', () => {
    render(<ProgressBar progress={0} />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('shows 50% at mid progress', () => {
    render(<ProgressBar progress={0.5} />)
    expect(screen.getByText('50%')).toBeInTheDocument()
  })

  it('shows 100% at full progress', () => {
    render(<ProgressBar progress={1} />)
    expect(screen.getByText('100%')).toBeInTheDocument()
  })

  it('shows Village Home zone at start', () => {
    render(<ProgressBar progress={0.05} />)
    expect(screen.getByText('Village Home')).toBeInTheDocument()
  })

  it('shows School zone at 0.25', () => {
    render(<ProgressBar progress={0.25} />)
    expect(screen.getByText('School')).toBeInTheDocument()
  })

  it('shows College zone at 0.45', () => {
    render(<ProgressBar progress={0.45} />)
    expect(screen.getByText('College')).toBeInTheDocument()
  })

  it('shows First Job zone at 0.65', () => {
    render(<ProgressBar progress={0.65} />)
    expect(screen.getByText('First Job')).toBeInTheDocument()
  })

  it('has correct aria attributes on track', () => {
    render(<ProgressBar progress={0.42} />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '42')
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
  })

  it('shows keyboard hint', () => {
    render(<ProgressBar progress={0} />)
    expect(screen.getByText(/ride forward/)).toBeInTheDocument()
  })
})
