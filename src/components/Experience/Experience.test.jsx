import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Experience from './Experience'

describe('Experience', () => {
  it('renders the experience section', () => {
    render(<Experience />)
    expect(screen.getByTestId('experience-section')).toBeInTheDocument()
  })

  it('renders the section heading', () => {
    render(<Experience />)
    expect(screen.getByText('Journey')).toBeInTheDocument()
  })

  it('renders the timeline', () => {
    render(<Experience />)
    expect(screen.getByTestId('timeline')).toBeInTheDocument()
  })

  it('renders the work experience card', () => {
    render(<Experience />)
    expect(screen.getByTestId('journey-card-1')).toBeInTheDocument()
    expect(screen.getByText('Counton AI PVT')).toBeInTheDocument()
  })

  it('renders the education card', () => {
    render(<Experience />)
    expect(screen.getByTestId('journey-card-2')).toBeInTheDocument()
    expect(screen.getByText(/Sri Shakthi/)).toBeInTheDocument()
  })

  it('renders timeline dots', () => {
    render(<Experience />)
    const dots = screen.getAllByTestId('timeline-dot')
    expect(dots.length).toBeGreaterThan(0)
  })

  it('renders badges for each journey item', () => {
    render(<Experience />)
    expect(screen.getByTestId('badge-1')).toBeInTheDocument()
    expect(screen.getByTestId('badge-2')).toBeInTheDocument()
  })
})
