import { screen } from '@testing-library/react'
import { renderWithRouter } from '../../../test/renderWithRouter'
import { AuthFooter } from './AuthFooter'

describe('AuthFooter', () => {
  it('renders the text and the call-to-action link, stacked by default', () => {
    const { container } = renderWithRouter(
      <AuthFooter text="Ainda não tem conta?" linkLabel="Crie seu cadastro!" href="/cadastro" />,
    )
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
    expect(container.querySelector('[data-layout]')).toHaveAttribute('data-layout', 'stacked')
    expect(container.querySelector('svg')).toHaveAttribute('data-icon', 'clipboard')
  })

  it('supports the inline layout with a custom icon', () => {
    const { container } = renderWithRouter(
      <AuthFooter
        text="Já tem conta?"
        linkLabel="Faça seu login!"
        href="/login"
        icon="login"
        layout="inline"
      />,
    )
    expect(container.querySelector('[data-layout]')).toHaveAttribute('data-layout', 'inline')
    expect(container.querySelector('svg')).toHaveAttribute('data-icon', 'login')
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login')
  })
})
