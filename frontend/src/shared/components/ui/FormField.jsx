import { useId } from 'react'

// Label + control + inline error. `children` receives the props that link them together.
export default function FormField({ label, hint, required, error, className = '', children }) {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {required && ' *'}
        {hint && <span className="field-hint"> {hint}</span>}
      </label>
      {children({
        id,
        'aria-required': required || undefined,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  )
}
