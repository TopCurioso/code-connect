import { Divider } from '../../molecules/Divider'
import { SocialButton } from '../../molecules/SocialButton'

export type SocialProvider = 'github' | 'google'

// Icon sizes match the SVGs' intrinsic dimensions (rounded).
const providers: {
  id: SocialProvider
  label: string
  iconSrc: string
  iconSize: { width: number; height: number }
}[] = [
  { id: 'github', label: 'Github', iconSrc: '/github.svg', iconSize: { width: 33, height: 32 } },
  { id: 'google', label: 'Gmail', iconSrc: '/google.svg', iconSize: { width: 28, height: 28 } },
]

export type SocialLoginProps = {
  onSelect: (provider: SocialProvider) => void
  label?: string
}

export function SocialLogin({ onSelect, label = 'ou entre com outras contas' }: SocialLoginProps) {
  return (
    <div className="flex flex-col gap-2">
      <Divider label={label} />
      <div className="flex justify-center gap-6">
        {providers.map((provider) => (
          <SocialButton
            key={provider.id}
            label={provider.label}
            iconSrc={provider.iconSrc}
            iconSize={provider.iconSize}
            onClick={() => onSelect(provider.id)}
          />
        ))}
      </div>
    </div>
  )
}
