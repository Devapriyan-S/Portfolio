import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Skills from './Skills'

describe('Skills', () => {
  it('renders the skills section', () => {
    render(<Skills />)
    expect(screen.getByTestId('skills-section')).toBeInTheDocument()
  })

  it('renders the section heading', () => {
    render(<Skills />)
    expect(screen.getByText('Skill Tree')).toBeInTheDocument()
  })

  it('renders all skills by default (all tab active)', () => {
    render(<Skills />)
    expect(screen.getByTestId('skill-card-Python')).toBeInTheDocument()
    expect(screen.getByTestId('skill-card-React')).toBeInTheDocument()
    expect(screen.getByTestId('skill-card-Docker')).toBeInTheDocument()
  })

  it('renders category filter tabs', () => {
    render(<Skills />)
    expect(screen.getByTestId('skill-tabs')).toBeInTheDocument()
    expect(screen.getByTestId('tab-all')).toBeInTheDocument()
    expect(screen.getByTestId('tab-backend')).toBeInTheDocument()
    expect(screen.getByTestId('tab-ai')).toBeInTheDocument()
  })

  it('filters skills by category when tab is clicked', () => {
    render(<Skills />)
    fireEvent.click(screen.getByTestId('tab-ai'))
    expect(screen.getByTestId('skill-card-Claude AI')).toBeInTheDocument()
    expect(screen.queryByTestId('skill-card-Docker')).not.toBeInTheDocument()
  })

  it('shows all skills when "All Skills" tab is clicked', () => {
    render(<Skills />)
    fireEvent.click(screen.getByTestId('tab-backend'))
    fireEvent.click(screen.getByTestId('tab-all'))
    expect(screen.getByTestId('skill-card-Docker')).toBeInTheDocument()
    expect(screen.getByTestId('skill-card-Python')).toBeInTheDocument()
  })
})
