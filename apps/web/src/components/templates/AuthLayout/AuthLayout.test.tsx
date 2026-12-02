import { render, screen } from '@testing-library/react'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders the banner, the headings and its children', () => {
    render(
      <AuthLayout
        bannerSrc="/banner-login.png"
        bannerAlt="Banner"
        title="Login"
        subtitle="Boas-vindas!"
      >
        <p>conteúdo</p>
      </AuthLayout>,
    )
    expect(screen.getByRole('img', { name: 'Banner' })).toHaveAttribute(
      'src',
      '/banner-login.png',
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Boas-vindas!' })).toBeInTheDocument()
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })
})
