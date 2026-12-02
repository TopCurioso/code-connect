import { render, screen } from '@testing-library/react'
import { Label } from './Label'

describe('Label', () => {
  it('renders text bound to a control', () => {
    render(
      <>
        <Label htmlFor="x">Senha</Label>
        <input id="x" />
      </>,
    )
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  })
})
