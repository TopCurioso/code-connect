import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormField } from './FormField'

describe('FormField', () => {
  it('links the label to the input', () => {
    render(<FormField label="Email ou usuário" placeholder="usuario123" />)
    expect(screen.getByLabelText('Email ou usuário')).toHaveAttribute(
      'placeholder',
      'usuario123',
    )
  })

  it('uses the provided id', () => {
    render(<FormField label="Senha" id="password" />)
    expect(screen.getByLabelText('Senha')).toHaveAttribute('id', 'password')
  })

  it('forwards change events', async () => {
    const onChange = vi.fn()
    render(<FormField label="Senha" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('Senha'), 'x')
    expect(onChange).toHaveBeenCalled()
  })
})
