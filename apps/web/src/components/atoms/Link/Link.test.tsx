import { render, screen } from '@testing-library/react'
import { renderWithRouter } from '../../../test/renderWithRouter'
import { Link } from './Link'

describe('Link', () => {
  it('renders internal paths as router links', () => {
    renderWithRouter(<Link href="/recuperar-senha">Esqueci a senha</Link>)
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
  })

  it('renders external URLs as plain anchors (no router needed)', () => {
    render(<Link href="https://github.com">Github</Link>)
    expect(screen.getByRole('link', { name: 'Github' })).toHaveAttribute(
      'href',
      'https://github.com',
    )
  })

  it('applies the highlight variant', () => {
    renderWithRouter(
      <Link href="/cadastro" variant="highlight">
        Cadastro
      </Link>,
    )
    expect(screen.getByRole('link')).toHaveClass('text-primary')
  })
})
