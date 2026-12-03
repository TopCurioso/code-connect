import { render } from '@testing-library/react'
import { Icon } from './Icon'

describe('Icon', () => {
  it('renders the requested icon hidden from assistive tech', () => {
    const { container } = render(<Icon name="arrow-right" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'arrow-right')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('applies the given size', () => {
    const { container } = render(<Icon name="clipboard" size={32} />)
    expect(container.querySelector('svg')).toHaveAttribute('width', '32')
  })

  it('renders the login icon', () => {
    const { container } = render(<Icon name="login" />)
    expect(container.querySelector('svg')).toHaveAttribute('data-icon', 'login')
  })
})
