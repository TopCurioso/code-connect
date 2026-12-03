import { render, screen } from '@testing-library/react'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders the banner, the logo, the headings, its children and footer', () => {
    render(
      <AuthLayout
        bannerSrc="/banner-login.png"
        bannerAlt="Banner"
        bannerPosition="60% center"
        title="Login"
        subtitle="Boas-vindas!"
        footer={<p>rodapé</p>}
      >
        <p>conteúdo</p>
      </AuthLayout>,
    )
    const banner = screen.getByRole('img', { name: 'Banner' })
    expect(banner).toHaveAttribute('src', '/banner-login.png')
    expect(banner.getAttribute('style')).toContain('object-position: 60% center')
    expect(screen.getByRole('img', { name: 'Code Connect' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Boas-vindas!' })).toBeInTheDocument()
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
    expect(screen.getByText('rodapé')).toBeInTheDocument()
  })

  it('draws the decorative background symbols hidden from assistive tech', () => {
    render(
      <AuthLayout bannerSrc="/b.png" bannerAlt="b" title="t" subtitle="s">
        <p>c</p>
      </AuthLayout>,
    )
    const symbols = screen.getAllByTestId('background-symbol')
    expect(symbols).toHaveLength(2)
    symbols.forEach((symbol) => expect(symbol).toHaveAttribute('aria-hidden', 'true'))
  })
})
