import type { ButtonHTMLAttributes } from 'react'

export type SocialButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  iconSrc: string
  label: string
}

export function SocialButton({ iconSrc, label, className = '', ...props }: SocialButtonProps) {
  return (
    <button
      type="button"
      className={`flex cursor-pointer flex-col items-center gap-1 text-label text-offwhite transition hover:text-primary ${className}`}
      {...props}
    >
      <img src={iconSrc} alt="" />
      {label}
    </button>
  )
}
