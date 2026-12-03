export type DividerProps = {
  label?: string
  className?: string
}

export function Divider({ label, className = '' }: DividerProps) {
  return (
    <div role="separator" className={`flex items-center gap-4 ${className}`}>
      <span className="h-px flex-1 bg-offwhite" />
      {label && <span className="text-small text-offwhite">{label}</span>}
      <span className="h-px flex-1 bg-offwhite" />
    </div>
  )
}
