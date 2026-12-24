const tones = {
  light: { frame: 'border-line divide-line bg-white', label: 'text-muted', value: 'text-indigo' },
  night: { frame: 'border-white/25 divide-white/25', label: 'text-mist', value: 'text-white' },
}

// The plot number plate on the building's gate, as a component.
export function AddressPlate({ address, tone = 'light', className = '' }) {
  const { frame, label, value } = tones[tone]
  const cells = [
    ['Sector', address.sector],
    ['Block', address.block],
    ['Road', address.road],
    ['Plot', address.plot],
  ].filter(([, text]) => text) // older sectors have no blocks
  return (
    <dl className={`inline-grid auto-cols-fr grid-flow-col divide-x rounded-sm border ${frame} ${className}`}>
      {cells.map(([name, text]) => (
        <div key={name} className="flex min-w-13 flex-col items-center px-2.5 pt-2 pb-1">
          <dt className={`text-xs leading-none font-medium font-stretch-75% ${label}`}>{name}</dt>
          <dd className={`mt-1 text-2xl leading-none font-bold font-stretch-75% ${value}`}>{text}</dd>
        </div>
      ))}
    </dl>
  )
}
