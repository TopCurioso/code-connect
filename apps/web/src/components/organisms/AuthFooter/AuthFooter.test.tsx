import { render, screen } from '@testing-library/react'
import { AuthFooter } from './AuthFooter'

describe('AuthFooter', () => {
  it('renders the text and the call-to-action link', () => {
    render(
      <AuthFooter text="Ainda não tem conta?" linkLabel="Crie seu cadastro!" href="/cadastro" />,
    )
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })
})
