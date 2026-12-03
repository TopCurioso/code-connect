import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('renders the provider icon and label', () => {
    const { container } = render(<SocialButton iconSrc="/github.svg" label="Github" />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(container.querySelector('img')).toHaveAttribute('src', '/github.svg')
  })

  it('renders the icon with its intrinsic size when given', () => {
    const { container } = render(
      <SocialButton iconSrc="/github.svg" iconSize={{ width: 33, height: 32 }} label="Github" />,
    )
    const img = container.querySelector('img')
    expect(img).toHaveAttribute('width', '33')
    expect(img).toHaveAttribute('height', '32')
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<SocialButton iconSrc="/google.svg" label="Gmail" onClick={onClick} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
