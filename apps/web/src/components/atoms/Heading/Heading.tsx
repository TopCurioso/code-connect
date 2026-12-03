import type { ComponentProps } from 'react'

const sizes = {
  1: 'text-title font-semibold',
  2: 'text-subtitle font-normal',
} as const

export type HeadingProps = ComponentProps<'h1'> & {
  level?: keyof typeof sizes
}

export function Heading({ level = 1, className = '', ...props }: HeadingProps) {
  const Tag = level === 1 ? 'h1' : 'h2'
  return <Tag className={`text-offwhite ${sizes[level]} ${className}`} {...props} />
}
