import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('renders the provider icon and label', () => {
    const { container } = render(<SocialButton iconSrc="/Github.png" label="Github" />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(container.querySelector('img')).toHaveAttribute('src', '/Github.png')
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<SocialButton iconSrc="/Google.png" label="Gmail" onClick={onClick} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
