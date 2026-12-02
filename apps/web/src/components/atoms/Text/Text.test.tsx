import { render, screen } from '@testing-library/react'
import { Text } from './Text'

describe('Text', () => {
  it('renders a paragraph with its content', () => {
    render(<Text>Ainda não tem conta?</Text>)
    expect(screen.getByText('Ainda não tem conta?').tagName).toBe('P')
  })
})
