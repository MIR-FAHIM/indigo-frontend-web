const tagColours = {
  light: 'border-brick text-brick',
  night: 'border-mist text-mist',
  indigo: 'border-white text-white',
  leaf: 'border-night text-night',
}

// Marks content that is invented for layout until real data arrives.
export function SampleTag({ children = 'Sample data', tone = 'light', className = '' }) {
  return (
    <span
      className={`inline-block rounded-sm border border-dashed px-2 pt-1 pb-0.5 text-sm leading-none font-medium ${tagColours[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
