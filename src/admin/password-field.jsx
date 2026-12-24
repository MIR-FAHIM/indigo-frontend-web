import { useState } from 'react'
import { TextField } from '../forms/text-field.jsx'

// A password that can be shown while it is typed. Other props go to the text field.
export function PasswordField({ className = '', ...field }) {
  const [isShown, setIsShown] = useState(false)
  return (
    <div className={`relative ${className}`}>
      <TextField
        label="Password"
        name="password"
        type={isShown ? 'text' : 'password'}
        autoCapitalize="none"
        spellCheck={false}
        required
        {...field}
      />
      <button
        type="button"
        aria-pressed={isShown}
        onClick={() => setIsShown(!isShown)}
        className="absolute top-0 right-0 min-h-8 px-1 font-semibold text-indigo underline-offset-4 hover:underline"
      >
        {isShown ? 'Hide' : 'Show'}
        <span className="sr-only"> password</span>
      </button>
    </div>
  )
}
