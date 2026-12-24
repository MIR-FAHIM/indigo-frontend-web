import { Icon } from '../components/icon.jsx'
import { flatStatuses } from '../config/project-status.js'

export function StatusLabel({ status, onIndigo = false }) {
  const { label, swatch } = flatStatuses[status]
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <span className={`-mt-1 size-3.5 ${swatch} ${onIndigo ? 'ring-1 ring-white' : ''}`} aria-hidden="true" />
      {label}
    </span>
  )
}

export function UndoButton({ onClick, disabled, children = 'Undo' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm px-2 font-semibold text-indigo underline-offset-4 hover:underline disabled:opacity-50"
    >
      <Icon name="undo" className="-mt-0.5 size-5" />
      {children}
    </button>
  )
}
