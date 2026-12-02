import { useId } from 'react'
import { Input, type InputProps } from '../../atoms/Input'
import { Label } from '../../atoms/Label'

export type FormFieldProps = InputProps & {
  label: string
}

export function FormField({ label, id, className = '', ...inputProps }: FormFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <Label htmlFor={inputId}>{label}</Label>
      <Input id={inputId} {...inputProps} />
    </div>
  )
}
