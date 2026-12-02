import type { ComponentProps } from 'react'

export type TextProps = ComponentProps<'p'>

export function Text({ className = '', ...props }: TextProps) {
  return <p className={`text-offwhite ${className}`} {...props} />
}
