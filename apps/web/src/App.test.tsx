import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { renderWithRouter } from './test/renderWithRouter'

describe('App', () => {
  it('redirects the root to the login page', () => {
    renderWithRouter(<App />, { route: '/' })
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
  })

  it('navigates between login and sign-up through the footer links', async () => {
    const user = userEvent.setup()
    renderWithRouter(<App />, { route: '/login' })

    await user.click(screen.getByRole('link', { name: 'Crie seu cadastro!' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Faça seu login!' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
  })
})
