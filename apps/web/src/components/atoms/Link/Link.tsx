import type { ComponentProps } from 'react'
import { Link as RouterLink } from 'react-router'

const variants = {
  default: 'text-small text-offwhite underline underline-offset-2 hover:text-primary',
  highlight: 'text-lg text-primary hover:brightness-110',
} as const

export type LinkProps = ComponentProps<'a'> & {
  variant?: keyof typeof variants
}

/** Internal paths (starting with `/`) navigate through the router; anything else is a plain anchor. */
export function Link({ variant = 'default', className = '', href = '', ...props }: LinkProps) {
  const classes = `inline-flex items-center gap-3 transition ${variants[variant]} ${className}`

  if (href.startsWith('/')) {
    return <RouterLink to={href} className={classes} {...props} />
  }
  return <a href={href} className={classes} {...props} />
}
