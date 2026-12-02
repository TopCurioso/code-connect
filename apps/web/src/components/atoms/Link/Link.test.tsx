import { render, screen } from '@testing-library/react'
import { Link } from './Link'

describe('Link', () => {
  it('renders an anchor with href', () => {
    render(<Link href="/recuperar-senha">Esqueci a senha</Link>)
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
  })

  it('applies the highlight variant', () => {
    render(
      <Link href="/cadastro" variant="highlight">
        Cadastro
      </Link>,
    )
    expect(screen.getByRole('link')).toHaveClass('text-primary')
  })
})
