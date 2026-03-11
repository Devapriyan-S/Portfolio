import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import StarsBg from './StarsBg'

describe('StarsBg', () => {
  it('renders a canvas element', () => {
    const { getByTestId } = render(<StarsBg />)
    expect(getByTestId('stars-canvas')).toBeInTheDocument()
  })
})
