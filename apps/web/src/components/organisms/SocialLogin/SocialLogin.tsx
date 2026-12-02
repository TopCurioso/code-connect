import { Divider } from '../../molecules/Divider'
import { SocialButton } from '../../molecules/SocialButton'

export type SocialProvider = 'github' | 'google'

const providers: { id: SocialProvider; label: string; iconSrc: string }[] = [
  { id: 'github', label: 'Github', iconSrc: '/Github.png' },
  { id: 'google', label: 'Gmail', iconSrc: '/Google.png' },
]

export type SocialLoginProps = {
  onSelect: (provider: SocialProvider) => void
  label?: string
}

export function SocialLogin({ onSelect, label = 'ou entre com outras contas' }: SocialLoginProps) {
  return (
    <div className="flex flex-col gap-4">
      <Divider label={label} />
      <div className="flex justify-center gap-8">
        {providers.map((provider) => (
          <SocialButton
            key={provider.id}
            label={provider.label}
            iconSrc={provider.iconSrc}
            onClick={() => onSelect(provider.id)}
          />
        ))}
      </div>
    </div>
  )
}
