import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import HeroSection from './HeroSection'

describe('HeroSection', () => {
  it('renders the hero section', () => {
    render(<HeroSection />)
    expect(screen.getByTestId('hero-section')).toBeInTheDocument()
  })

  it('displays the hero name', () => {
    render(<HeroSection />)
    expect(screen.getByText('Devapriyan S')).toBeInTheDocument()
  })

  it('renders the avatar frame', () => {
    render(<HeroSection />)
    expect(screen.getByTestId('avatar-frame')).toBeInTheDocument()
  })

  it('renders the XP bar', () => {
    render(<HeroSection />)
    expect(screen.getByTestId('xp-bar')).toBeInTheDocument()
  })

  it('renders HP stat bar', () => {
    render(<HeroSection />)
    expect(screen.getByTestId('stat-hp')).toBeInTheDocument()
  })

  it('renders guild info', () => {
    render(<HeroSection />)
    expect(screen.getByTestId('guild-info')).toBeInTheDocument()
    expect(screen.getByText('Counton AI PVT')).toBeInTheDocument()
  })

  it('renders GitHub link', () => {
    render(<HeroSection />)
    const link = screen.getByTestId('github-link')
    expect(link).toHaveAttribute('href', 'https://github.com/DevaPriyan17')
  })

  it('renders the scroll hint', () => {
    render(<HeroSection />)
    expect(screen.getByTestId('scroll-hint')).toBeInTheDocument()
  })
})
