import type { ComponentProps } from 'react'
import { Icon } from '../Icon'

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string
}

export function Checkbox({ label, className = '', ...props }: CheckboxProps) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-2 text-small text-field ${className}`}
    >
      <span className="relative inline-flex size-7 items-center justify-center">
        <input
          type="checkbox"
          className="peer absolute inset-0 cursor-pointer appearance-none rounded border-2 border-field focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          {...props}
        />
        <Icon
          name="check"
          size={16}
          className="pointer-events-none hidden text-primary peer-checked:block"
        />
      </span>
      {label}
    </label>
  )
}
