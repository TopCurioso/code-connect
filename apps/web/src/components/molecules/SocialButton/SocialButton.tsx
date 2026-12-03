import type { ButtonHTMLAttributes } from 'react'

export type SocialButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  iconSrc: string
  /** Intrinsic icon size, rendered as width/height so the browser reserves space (avoids layout shift). */
  iconSize?: { width: number; height: number }
  label: string
}

export function SocialButton({ iconSrc, iconSize, label, className = '', ...props }: SocialButtonProps) {
  return (
    <button
      type="button"
      className={`flex cursor-pointer flex-col items-center gap-1 text-xs text-offwhite transition hover:text-primary ${className}`}
      {...props}
    >
      <img src={iconSrc} alt="" width={iconSize?.width} height={iconSize?.height} />
      {label}
    </button>
  )
}
