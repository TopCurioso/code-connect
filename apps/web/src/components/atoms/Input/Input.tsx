import type { ComponentProps } from 'react'

export type InputProps = ComponentProps<'input'>

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded bg-field px-4 py-2 text-small text-surface placeholder:text-surface focus:outline-2 focus:outline-primary ${className}`}
      {...props}
    />
  )
}
