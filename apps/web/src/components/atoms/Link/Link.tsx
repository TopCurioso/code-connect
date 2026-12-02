import type { ComponentProps } from 'react'

const variants = {
  default: 'text-sm text-offwhite underline underline-offset-2 hover:text-primary',
  highlight: 'text-lg text-primary hover:brightness-110',
} as const

export type LinkProps = ComponentProps<'a'> & {
  variant?: keyof typeof variants
}

export function Link({ variant = 'default', className = '', ...props }: LinkProps) {
  return (
    <a
      className={`inline-flex items-center gap-2 transition ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
