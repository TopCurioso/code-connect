import { render, screen } from '@testing-library/react'
import { Logo } from './Logo'

describe('Logo', () => {
  it('renders an accessible logo made of the symbol and the wordmark', () => {
    const { container } = render(<Logo className="mx-auto" />)
    expect(screen.getByRole('img', { name: 'Code Connect' })).toHaveClass('mx-auto')
    expect(container.querySelectorAll('img')).toHaveLength(3)
  })
})
