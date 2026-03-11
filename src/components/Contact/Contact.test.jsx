import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Contact from './Contact'

// Mock clipboard API
Object.assign(navigator, {
  clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
})

describe('Contact', () => {
  it('renders the contact section', () => {
    render(<Contact />)
    expect(screen.getByTestId('contact-section')).toBeInTheDocument()
  })

  it('renders the section heading', () => {
    render(<Contact />)
    expect(screen.getByText('The Tavern')).toBeInTheDocument()
  })

  it('renders the innkeeper speech bubble', () => {
    render(<Contact />)
    expect(screen.getByTestId('speech-bubble')).toBeInTheDocument()
  })

  it('renders the email card', () => {
    render(<Contact />)
    expect(screen.getByTestId('email-card')).toBeInTheDocument()
    expect(screen.getByText('devapriyan1723@gmail.com')).toBeInTheDocument()
  })

  it('renders the GitHub card', () => {
    render(<Contact />)
    expect(screen.getByTestId('github-card')).toBeInTheDocument()
    expect(screen.getByTestId('github-contact-link')).toHaveAttribute(
      'href',
      'https://github.com/DevaPriyan17',
    )
  })

  it('copy email button calls clipboard.writeText', async () => {
    render(<Contact />)
    const btn = screen.getByTestId('copy-email-btn')
    fireEvent.click(btn)
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      'devapriyan1723@gmail.com',
    )
  })

  it('renders LinkedIn placeholder', () => {
    render(<Contact />)
    expect(screen.getByTestId('linkedin-placeholder')).toBeInTheDocument()
  })

  it('renders the footer', () => {
    render(<Contact />)
    expect(screen.getByTestId('footer')).toBeInTheDocument()
  })
})
