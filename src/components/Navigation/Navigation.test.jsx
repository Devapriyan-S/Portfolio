import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navigation from './Navigation'

describe('Navigation', () => {
  it('renders the nav element', () => {
    render(<Navigation />)
    expect(screen.getByTestId('navigation')).toBeInTheDocument()
  })

  it('renders the brand logo text', () => {
    render(<Navigation />)
    expect(screen.getByText('DEVAPRIYAN')).toBeInTheDocument()
  })

  it('renders all five nav links', () => {
    render(<Navigation />)
    const labels = ['Hero', 'Skills', 'Journey', 'Quests', 'Contact']
    labels.forEach(label => {
      expect(screen.getByText(label)).toBeInTheDocument()
    })
  })

  it('toggles mobile menu on button click', async () => {
    const user = userEvent.setup()
    render(<Navigation />)
    const btn = screen.getByRole('button', { name: /toggle menu/i })
    await user.click(btn)
    expect(screen.getByText('✕')).toBeInTheDocument()
  })
})
