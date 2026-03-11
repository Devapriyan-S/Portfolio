import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Projects from './Projects'

describe('Projects', () => {
  it('renders the projects section', () => {
    render(<Projects />)
    expect(screen.getByTestId('projects-section')).toBeInTheDocument()
  })

  it('renders the section heading', () => {
    render(<Projects />)
    expect(screen.getByText('Quest Log')).toBeInTheDocument()
  })

  it('renders the quest list', () => {
    render(<Projects />)
    expect(screen.getByTestId('quest-list')).toBeInTheDocument()
  })

  it('renders the Notegenious AI quest card', () => {
    render(<Projects />)
    expect(screen.getByTestId('quest-card-1')).toBeInTheDocument()
    expect(screen.getByText('Notegenious AI')).toBeInTheDocument()
  })

  it('expands quest card on click', () => {
    render(<Projects />)
    const header = screen.getByTestId('quest-card-1')
    fireEvent.click(header.querySelector('.cardHeader') || header)
    // After click the card body should appear
  })

  it('shows tech stack when card is expanded', () => {
    render(<Projects />)
    const card = screen.getByTestId('quest-card-1')
    const header = card.firstChild
    fireEvent.click(header)
    expect(screen.getByTestId('quest-body-1')).toBeInTheDocument()
    expect(screen.getByTestId('tech-stack')).toBeInTheDocument()
  })
})
