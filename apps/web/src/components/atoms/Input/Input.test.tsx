import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('forwards native props', () => {
    render(<Input placeholder="usuario123" type="email" />)
    expect(screen.getByPlaceholderText('usuario123')).toHaveAttribute('type', 'email')
  })

  it('accepts typed text', async () => {
    render(<Input aria-label="campo" />)
    const input = screen.getByLabelText('campo')
    await userEvent.type(input, 'abc')
    expect(input).toHaveValue('abc')
  })
})
