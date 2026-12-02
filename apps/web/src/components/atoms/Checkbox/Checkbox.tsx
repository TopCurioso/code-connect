import type { ComponentProps } from 'react'
import { Icon } from '../Icon'

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string
}

export function Checkbox({ label, className = '', ...props }: CheckboxProps) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-2 text-sm text-muted ${className}`}
    >
      <span className="relative inline-flex size-5 items-center justify-center">
        <input
          type="checkbox"
          className="peer absolute inset-0 cursor-pointer appearance-none rounded border-2 border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          {...props}
        />
        <Icon
          name="check"
          size={14}
          className="pointer-events-none hidden text-primary peer-checked:block"
        />
      </span>
      {label}
    </label>
  )
}
