import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

// Mock canvas for StarsBg
HTMLCanvasElement.prototype.getContext = () => null

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
  })

  it('renders the hero section', () => {
    render(<App />)
    expect(screen.getByTestId('hero-section')).toBeInTheDocument()
  })

  it('renders the skills section', () => {
    render(<App />)
    expect(screen.getByTestId('skills-section')).toBeInTheDocument()
  })

  it('renders the experience section', () => {
    render(<App />)
    expect(screen.getByTestId('experience-section')).toBeInTheDocument()
  })

  it('renders the projects section', () => {
    render(<App />)
    expect(screen.getByTestId('projects-section')).toBeInTheDocument()
  })

  it('renders the contact section', () => {
    render(<App />)
    expect(screen.getByTestId('contact-section')).toBeInTheDocument()
  })
})
