import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'

describe('Divider', () => {
  it('renders a separator with its label', () => {
    render(<Divider label="ou entre com outras contas" />)
    expect(screen.getByRole('separator')).toHaveTextContent('ou entre com outras contas')
  })

  it('renders without a label', () => {
    render(<Divider />)
    expect(screen.getByRole('separator')).toHaveTextContent(/^$/)
  })
})
